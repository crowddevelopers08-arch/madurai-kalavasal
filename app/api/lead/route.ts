// app/api/lead/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface LeadData {
  name: string
  phone: string
  email?: string
  concern?: string
  source?: string
}

/**
 * Send lead data to TeleCRM
 */
async function sendToTeleCRM(leadData: LeadData) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  const endpoint = process.env.TELECRM_API_URL

  if (!endpoint) {
    throw new Error('TELECRM_API_URL environment variable is not set')
  }

  try {
    const telecrmPayload = {
      fields: {
        Id: "",
        name: leadData.name,
        email: leadData.email || "",
        phone: leadData.phone.replace(/\D/g, ''),
        city_1: "",
        preferredtime: "",
        preferreddate: "",
        message: leadData.concern || "",
        select_the_procedure: leadData.concern || "",
        Country: "",
        LeadID: "",
        "CreatedOn": new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        "Lead Stage": "",
        "Lead Status": "new",
        "Lead Request Type": "consultation",
        "PageName": leadData.source || "website-hair-form",
        "State": "",
        "Age": ""
      },
      actions: [
        {
          "type": "SYSTEM_NOTE",
          "text": `Lead Source: ${leadData.source || 'website-hair-form'}`
        },
        {
          "type": "SYSTEM_NOTE",
          "text": `Concern: ${leadData.concern || 'Not specified'}`
        }
      ]
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.TELECRM_API_KEY}`,
        'X-Client-ID': 'nextjs-website-hair-form',
        'Accept': 'application/json',
      },
      body: JSON.stringify(telecrmPayload),
      signal: controller.signal,
    })

    if (response.status === 204) {
      clearTimeout(timeout)
      return { status: 'success', message: 'Lead created (204 No Content)' }
    }

    const responseText = await response.text()

    if (
      responseText.trim().startsWith('<!DOCTYPE') ||
      responseText.trim().startsWith('<html') ||
      responseText.includes('<!DOCTYPE html>')
    ) {
      console.warn(`HTML response from ${endpoint}`, {
        status: response.status,
        headers: Object.fromEntries(response.headers.entries()),
        bodyPreview: responseText.slice(0, 200),
      })
      throw new Error('TeleCRM returned HTML response instead of JSON')
    }

    try {
      const data = responseText ? JSON.parse(responseText) : {}
      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status} from ${endpoint}`)
      }
      clearTimeout(timeout)
      return data
    } catch {
      throw new Error(`Invalid JSON from ${endpoint}: ${responseText.slice(0, 100)}...`)
    }
  } catch (error) {
    clearTimeout(timeout)
    throw error instanceof Error ? error : new Error(String(error))
  }
}

/**
 * Save lead to database
 */
async function saveLeadToDatabase(leadData: LeadData) {
  console.log('Saving lead to database:', leadData);
  try {
    const lead = await prisma.lead.create({
      data: {
        name: leadData.name,
        phone: leadData.phone,
        email: leadData.email,
        concern: leadData.concern,
        source: leadData.source,
        formName: 'website-leads',
        status: 'NEW',
        telecrmSynced: false
      }
    });
    console.log('Lead saved successfully:', lead.id);
    return lead;
  } catch (error) {
    console.error('Error saving lead to database:', error);
    throw error;
  }
}

/**
 * Update lead after TeleCRM sync
 */
async function updateLeadAfterSync(leadId: string, telecrmId: string | null, error: string | null) {
  console.log('Updating lead sync status:', { leadId, telecrmId, error });
  try {
    const updatedLead = await prisma.lead.update({
      where: { id: leadId },
      data: {
        telecrmSynced: !error,
        telecrmId: telecrmId,
        syncedAt: !error ? new Date() : null,
        error: error,
        status: error ? 'ERROR' : 'NEW'
      }
    });
    console.log('Lead updated successfully');
    return updatedLead;
  } catch (error) {
    console.error('Error updating lead:', error);
    throw error;
  }
}

/**
 * Handle POST request
 */
export async function POST(request: Request) {
  console.log('Received lead submission request');
  
  try {
    const data = await request.json()
    console.log('Parsed request data:', data);

    // Validate required fields
    if (!data.name || !data.phone) {
      console.log('Missing required fields:', { name: data.name, phone: data.phone });
      return NextResponse.json(
        { error: 'Missing required fields: name, phone' },
        { status: 400 }
      )
    }

    // Save to database first
    const dbLead = await saveLeadToDatabase(data)
    console.log('Database lead created:', dbLead.id);

    let telecrmResponse = null
    let telecrmError = null

    // Attempt TeleCRM submission
    try {
      console.log('Attempting TeleCRM submission...');
      telecrmResponse = await sendToTeleCRM(data)
      console.log('TeleCRM response:', telecrmResponse);
      
      // Update lead with TeleCRM success
      await updateLeadAfterSync(
        dbLead.id, 
        telecrmResponse.id || `TC-${Date.now()}`, 
        null
      )

    } catch (error) {
      telecrmError = error instanceof Error ? error.message : 'Unknown TeleCRM error'
      console.error('TeleCRM submission failed:', telecrmError);
      
      // Update lead with TeleCRM error
      await updateLeadAfterSync(dbLead.id, null, telecrmError)
    }

    return NextResponse.json(
      {
        success: true,
        leadId: dbLead.id,
        telecrmResponse,
        telecrmError,
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Lead processing error:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process lead',
        details: error instanceof Error ? error.message : 'Unknown error',
        referenceId: `ERR-${Date.now()}`,
      },
      { status: 500 }
    )
  }
}

/**
 * GET method to fetch leads (for dashboard)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const page = parseInt(searchParams.get('page') || '1')
    const skip = (page - 1) * limit

    const leads = await prisma.lead.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        concern: true,
        source: true,
        status: true,
        telecrmSynced: true,
        telecrmId: true,
        syncedAt: true,
        createdAt: true
      }
    })

    const totalLeads = await prisma.lead.count()

    return NextResponse.json({
      leads,
      pagination: {
        page,
        limit,
        total: totalLeads,
        pages: Math.ceil(totalLeads / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}