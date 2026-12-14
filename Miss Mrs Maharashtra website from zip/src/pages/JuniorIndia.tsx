import { juniorIndiaEventGallery, type PageKey } from "@/data/site";

export function JuniorIndia(_: { navigate: (page: PageKey) => void }) {
  return (
    <>
      <section className="flex min-h-[42svh] items-center border-b gold-divider bg-[#020817] px-4 pt-20 text-center sm:px-6 sm:pt-24 lg:pt-28">
        <h1 className="mx-auto whitespace-nowrap font-sans text-base font-light leading-none tracking-normal text-blush-ink sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl">
          Meet Junior India Contestants
        </h1>
      </section>

      <section className="border-b gold-divider bg-[#020817] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="content-wrap">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="eyebrow mb-4">Junior India 2026</p>
            <h2 className="font-display text-4xl leading-[0.96] text-blush-ink sm:text-5xl lg:text-6xl">
              Moments from the new generation.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {juniorIndiaEventGallery.map((photo) => (
              <figure
                key={photo.image}
                data-junior-event-photo="true"
                className="luxury-hover-card group relative aspect-[4/5] overflow-hidden border gold-divider bg-blush-wash"
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="luxury-hover-image h-full w-full object-cover transition duration-700"
                />
                <div className="luxury-hover-overlay absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/10 to-transparent" />
                <figcaption className="luxury-hover-content absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="eyebrow mb-2 text-gold">{photo.eyebrow}</p>
                  <h3 className="font-display text-2xl leading-tight text-blush-ink sm:text-3xl">
                    {photo.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
