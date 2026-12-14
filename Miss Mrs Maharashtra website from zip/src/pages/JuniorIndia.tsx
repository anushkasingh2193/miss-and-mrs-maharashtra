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
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
          >
            {activeGallery.map((photo) => (
              <figure
                key={photo.image}
                data-junior-event-photo={activeTab === "event" ? "true" : undefined}
                data-junior-winner-photo={activeTab === "winners" ? "true" : undefined}
                className="luxury-hover-card group flex min-w-0 flex-col overflow-hidden border gold-divider bg-[#050914]"
              >
                <div className="relative aspect-[4/3] min-h-0 overflow-hidden bg-black/30 p-1.5 sm:p-2">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain p-1.5 transition duration-500 group-hover:brightness-105 sm:p-2"
                  />
                </div>
                <figcaption className="border-t gold-divider px-3 py-3 sm:px-4 sm:py-4">
                  <p className="eyebrow mb-1 text-gold sm:mb-1.5">{photo.eyebrow}</p>
                  <h3 className="font-display text-base leading-tight text-blush-ink sm:text-xl lg:text-2xl">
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
