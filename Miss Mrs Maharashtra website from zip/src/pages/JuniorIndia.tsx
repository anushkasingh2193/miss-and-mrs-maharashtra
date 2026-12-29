import { useState } from "react";
import { ExternalLink, Heart, Instagram, X } from "lucide-react";
import { juniorIndiaEventGallery, juniorIndiaWinnersGallery, type PageKey } from "@/data/site";
import { cn } from "@/lib/utils";

type GalleryTab = "event" | "winners";
type GalleryPhoto = (typeof juniorIndiaEventGallery)[number] | (typeof juniorIndiaWinnersGallery)[number];

const officialInstagramUrl = "https://www.instagram.com/missandmrsmaharashtraofficial/";

function getWinnerDescription(photo: GalleryPhoto, index: number) {
  if (index >= 8) return null;
  return `Crowned ${photo.eyebrow} at the Junior India 2026 finale.`;
}

export function JuniorIndia(_: { navigate: (page: PageKey) => void }) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("winners");
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  const activeGallery = activeTab === "event" ? juniorIndiaEventGallery : juniorIndiaWinnersGallery;
  const isWinnersGallery = activeTab === "winners";

  const selectGallery = (tab: GalleryTab) => {
    setActiveTab(tab);
    setLightbox(null);
  };

  return (
    <>
      <section className="border-b gold-divider bg-[#020817] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="content-wrap">
          <div className="mb-8 text-center sm:mb-10">
            <h2 className="whitespace-nowrap font-display text-[clamp(1.45rem,7vw,3rem)] leading-tight tracking-tight text-blush-ink">
              Junior India 2026 Gallery
            </h2>
          </div>

          <div className="mb-8 flex justify-center border-b gold-divider pb-4" role="tablist" aria-label="Junior India galleries">
            <div data-motion-tab-list className="inline-grid w-full max-w-md grid-cols-2 border gold-divider bg-[#061122]/75 sm:w-auto">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "event"}
              aria-controls="junior-india-gallery-panel"
              onClick={() => selectGallery("event")}
              data-motion-toggle
              className={`min-h-12 border-r gold-divider px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors sm:px-6 ${
                activeTab === "event"
                  ? "bg-blush-accent text-[#020817]"
                  : "border-transparent text-blush-ink/65 hover:bg-[#0a1b33] hover:text-blush-ink"
              }`}
            >
              Event Gallery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "winners"}
              aria-controls="junior-india-gallery-panel"
              onClick={() => selectGallery("winners")}
              data-motion-toggle
              className={`min-h-12 px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors sm:px-6 ${
                activeTab === "winners"
                  ? "bg-blush-accent text-[#020817]"
                  : "border-transparent text-blush-ink/65 hover:bg-[#0a1b33] hover:text-blush-ink"
              }`}
            >
              Winners Gallery
            </button>
            </div>
          </div>

          <div
            id="junior-india-gallery-panel"
            role="tabpanel"
            className={cn(
              "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6",
              isWinnersGallery ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {activeGallery.map((photo, index) => {
              const featuredWinner = isWinnersGallery && index === 0;
              const namedWinner = isWinnersGallery && index < 8;
              const winnerDescription = isWinnersGallery ? getWinnerDescription(photo, index) : null;

              return (
              <figure
                key={photo.image}
                data-junior-event-photo={activeTab === "event" ? "true" : undefined}
                data-junior-winner-photo={activeTab === "winners" ? "true" : undefined}
                className={cn(
                  "luxury-hover-card group relative flex min-w-0 flex-col overflow-hidden border gold-divider bg-[#050914] transition duration-300 hover:-translate-y-1 hover:border-blush-accent/70 hover:shadow-[0_18px_50px_rgba(0,0,0,.24)]",
                  featuredWinner && "sm:col-span-2 lg:col-span-2",
                )}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(photo)}
                  className="group/image relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blush-accent"
                  aria-label={`Open ${photo.title} portrait`}
                >
                  <div className={cn(
                    "relative aspect-[3/2] min-h-0 overflow-hidden bg-[#081322]",
                  )}>
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      data-skeleton-image
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className={cn(
                        "absolute inset-0 h-full w-full transition duration-700 group-hover/image:scale-[1.025] group-hover/image:brightness-110",
                        "object-contain p-1.5 sm:p-2",
                      )}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020817]/55 via-transparent to-transparent opacity-70" aria-hidden="true" />
                    <span className="pointer-events-none absolute bottom-3 right-3 border border-white/25 bg-[#020817]/65 px-2.5 py-1.5 text-[9px] uppercase tracking-[.18em] text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover/image:opacity-100 group-focus-within/image:opacity-100">
                      View portrait
                    </span>
                  </div>
                </button>
                <LiquidHeart label={`Save ${photo.title}`} />
                <figcaption className="border-t gold-divider px-3 py-3 sm:px-4 sm:py-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="eyebrow mb-1 text-gold sm:mb-1.5">{photo.eyebrow}</p>
                    {namedWinner ? <span className="shrink-0 text-[10px] uppercase tracking-[.18em] text-blush-muted">#{String(index + 1).padStart(2, "0")}</span> : null}
                  </div>
                  <h3 className="font-display text-base leading-tight text-blush-ink sm:text-xl lg:text-2xl">
                    {photo.title}
                  </h3>
                  {winnerDescription ? <p className="mt-2 text-xs leading-5 text-blush-muted">{winnerDescription}</p> : null}
                </figcaption>
              </figure>
              );
            })}
          </div>
        </div>
      </section>

      {lightbox ? (
        <div
          className="fixed inset-0 z-[90] grid place-items-center bg-[#061122]/95 p-5 animate-[fade_.25s_ease_both]"
          role="dialog"
          aria-modal="true"
          aria-label="Junior India gallery preview"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-accent"
            aria-label="Close gallery preview"
            onClick={() => setLightbox(null)}
          >
            <X size={22} />
          </button>
          <figure className="flex max-h-full max-w-full flex-col items-center gap-4" onClick={(event) => event.stopPropagation()}>
            <img src={lightbox.image} alt={lightbox.alt} className="max-h-[calc(100vh-8rem)] max-w-full object-contain" decoding="async" />
            <figcaption className="text-center">
              <span className="block text-[10px] uppercase tracking-[.24em] text-blush-accent">{lightbox.eyebrow}</span>
              <span className="mt-1 block font-display text-2xl text-white">{lightbox.title}</span>
              {getWinnerDescription(lightbox, juniorIndiaWinnersGallery.findIndex((photo) => photo.image === lightbox.image)) ? (
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/70">
                  {getWinnerDescription(lightbox, juniorIndiaWinnersGallery.findIndex((photo) => photo.image === lightbox.image))}
                </p>
              ) : null}
              <a
                href={officialInstagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 border border-white/25 px-4 py-2.5 text-[10px] uppercase tracking-[.18em] text-white transition hover:border-blush-accent hover:text-blush-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-accent"
              >
                <Instagram size={14} aria-hidden="true" /> Official pageant updates <ExternalLink size={13} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}

function LiquidHeart({ label }: { label: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      className="liquid-heart absolute right-3 top-3 z-10"
      aria-label={label}
      aria-pressed={liked}
      data-liked={liked}
      data-liquid-heart
      onClick={() => setLiked((current) => !current)}
    >
      <Heart size={15} strokeWidth={1.6} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
