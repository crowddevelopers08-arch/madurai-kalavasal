
import { NewHeader } from "@/components/newheader"
import NewHairClinicHero from "@/components/newhero"
import NewTrustHighlights from "@/components/newtrust"
import Newproblem from "@/components/newproblem"
import Newsolution from "@/components/newsolution"
import NewProcessTimeline from "@/components/newprocess"
import NewTestimonials from "@/components/newtestimonials"
import NewBeforeAfterGallery from "@/components/newbefaft"
import Newcta from "@/components/newcta"
import NewCombinedSection from "@/components/newcombined"
import { NewFAQSection } from "@/components/newfaq"
import NewFooter from "@/components/newfooter"
import CombinedSection from "@/components/consultation-modal"
import { VideoTestimonials } from "@/components/newyoutubevidoe"
import { InstagramVideoShowcase } from "@/components/instagram-video-showcase"




export default function HomePage() {
  return (
    <>
    <main className="min-h-screen">
      <NewHeader />
      <NewHairClinicHero />
   
            <section id="gallery">
       <NewBeforeAfterGallery />
       </section>
       <VideoTestimonials />
       <InstagramVideoShowcase />
          <NewTrustHighlights />
      <Newproblem />
      <section id="services">
      <Newsolution />
      </section>
      <NewProcessTimeline />
      <section id="testimonials"> 
      <NewTestimonials />
      </section>

      {/* <Newcta /> */}

     <CombinedSection />
      <NewFAQSection />
      <NewFooter />    
    </main>
    </>
  )
}
