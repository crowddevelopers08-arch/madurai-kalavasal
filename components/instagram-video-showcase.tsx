"use client"

const instagramPosts = [
  {
    id: 1,
    url: "https://www.instagram.com/p/DXBK5T3y51N/",
    label: "Instagram Result Video 1",
  },
  {
    id: 2,
    url: "https://www.instagram.com/p/DXgH3ONyrl-/",
    label: "Instagram Result Video 2",
  },
]

const getInstagramEmbedUrl = (url: string) => {
  const normalizedUrl = url.endsWith("/") ? url : `${url}/`
  return `${normalizedUrl}embed/`
}

export function InstagramVideoShowcase() {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>

      <section
        className="bg-white py-8 max-[470px]:py-6 sm:py-10 md:py-10"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-[#ec2028] sm:text-3xl md:text-4xl">
              More Real Patient Videos
            </h2>
            <p className="mt-3 text-sm text-[#4a5565] sm:text-base md:text-lg">
              Explore more treatment stories directly from our Instagram page.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="mx-auto w-full max-w-[420px] overflow-hidden rounded-3xl border border-[#ec2028]/10 bg-[#fff8f8] p-3 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden rounded-2xl bg-white">
                  <iframe
                    src={getInstagramEmbedUrl(post.url)}
                    title={post.label}
                    className="relative -mb-24 h-[770px] w-full border-0 max-[480px]:h-[700px]"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    loading="lazy"
                    scrolling="no"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
