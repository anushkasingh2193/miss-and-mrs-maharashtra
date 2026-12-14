import { useState } from "react";
import { juniorIndiaEventGallery, juniorIndiaWinnersGallery, type PageKey } from "@/data/site";

type GalleryTab = "event" | "winners";

export function JuniorIndia(_: { navigate: (page: PageKey) => void }) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("event");
  const activeGallery = activeTab === "event" ? juniorIndiaEventGallery : juniorIndiaWinnersGallery;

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

          <div className="mb-8 flex flex-wrap gap-2 border-b gold-divider" role="tablist" aria-label="Junior India galleries">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "event"}
              aria-controls="junior-india-gallery-panel"
              onClick={() => setActiveTab("event")}
              className={`border-b-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors sm:px-5 ${
                activeTab === "event"
                  ? "border-gold text-gold"
                  : "border-transparent text-blush-ink/65 hover:text-blush-ink"
              }`}
            >
              Event Gallery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "winners"}
              aria-controls="junior-india-gallery-panel"
              onClick={() => setActiveTab("winners")}
              className={`border-b-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors sm:px-5 ${
                activeTab === "winners"
                  ? "border-gold text-gold"
                  : "border-transparent text-blush-ink/65 hover:text-blush-ink"
              }`}
            >
              Winners Gallery
            </button>
          </div>

          <div
            id="junior-india-gallery-panel"
            role="tabpanel"
            className={`grid gap-4 ${activeTab === "event" ? "md:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}
          >
            {activeGallery.map((photo) => (
              <figure
                key={photo.image}
                data-junior-event-photo={activeTab === "event" ? "true" : undefined}
                data-junior-winner-photo={activeTab === "winners" ? "true" : undefined}
                className={`luxury-hover-card group relative overflow-hidden border gold-divider bg-blush-wash ${
                  activeTab === "event" ? "aspect-[4/5]" : "flex flex-col bg-[#050914]"
                }`}
              >
                <div className={activeTab === "event" ? "absolute inset-0" : "h-48 bg-black/30 p-2 sm:h-56"}>
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`luxury-hover-image h-full w-full transition duration-700 ${
                      activeTab === "event" ? "object-cover" : "object-contain"
                    }`}
                  />
                </div>
                {activeTab === "event" ? (
                  <>
                    <div className="luxury-hover-overlay absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/10 to-transparent" />
                    <figcaption className="luxury-hover-content absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="eyebrow mb-2 text-gold">{photo.eyebrow}</p>
                      <h3 className="font-display text-2xl leading-tight text-blush-ink sm:text-3xl">
                        {photo.title}
                      </h3>
                    </figcaption>
                  </>
                ) : (
                  <figcaption className="border-t gold-divider px-4 py-4">
                    <p className="eyebrow mb-1.5 text-gold">{photo.eyebrow}</p>
                    <h3 className="font-display text-xl leading-tight text-blush-ink sm:text-2xl">
                      {photo.title}
                    </h3>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
