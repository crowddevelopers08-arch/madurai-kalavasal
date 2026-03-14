// app/api/dashboard/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const range = searchParams.get('range') || 'today'

    // Calculate date ranges
    const now = new Date()
    let startDate = new Date()

    switch (range) {
      case 'today':
        startDate.setHours(0, 0, 0, 0)
        break
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      default:
        startDate.setHours(0, 0, 0, 0)
    }

    // Get all leads for the date range
    const leads = await prisma.lead.findMany({
      where: {
        createdAt: {
          gte: startDate
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Calculate stats directly from leads data
    const totalLeads = leads.length
    const newLeads = leads.filter(lead => lead.status === 'NEW').length
    const contactedLeads = leads.filter(lead => lead.status === 'CONTACTED').length
    const convertedLeads = leads.filter(lead => lead.status === 'CONVERTED').length
    const telecrmSyncedLeads = leads.filter(lead => lead.telecrmSynced).length

    // Get recent leads (last 10)
    const recentLeads = leads.slice(0, 10)

    return NextResponse.json({
      totalLeads,
      newLeads,
      contactedLeads,
      convertedLeads,
      telecrmSyncedLeads,
      recentLeads
    })

  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}