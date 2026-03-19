import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ceremonyImg from "@/assets/ceremony.jpg";
import receptionImg from "@/assets/reception.jpg";
import ringsImg from "@/assets/rings.jpg";
import dinnerImg from "@/assets/dinner.jpg";
import cakeImg from "@/assets/cake.jpg";

const highlights = [
  {
    label: "Ceremony",
    img: ceremonyImg,
    title: "The Ceremony",
    detail: "Saturday, June 14, 2026 at 4:00 PM\n\n📍 The Grand Garden Estate, Napa Valley\n\nJoin us under the flower arch as we say \"I do\" surrounded by our loved ones. The outdoor garden ceremony begins at 4 PM — please arrive 30 minutes early.\n\n👗 Dress code: Garden formal\n👠 Tip: Wear comfortable shoes for the lawn!",
  },
  {
    label: "Reception",
    img: receptionImg,
    title: "The Reception",
    detail: "Following the ceremony\n\n🥂 Cocktail Hour: 5:30 PM\n🍽️ Dinner: 7:00 PM\n💃 Dancing: 8:30 PM onwards\n\nCelebrate with us in the Grand Ballroom! Open bar all evening with a curated selection of wines from local Napa vineyards.",
  },
  {
    label: "Rings",
    img: ringsImg,
    title: "Our Love Story",
    detail: "It all started with a coffee ☕\n\nWe met on a rainy Tuesday in October 2024. James spilled his latte, Sarah handed him a napkin, and the rest is history.\n\n💕 First date: October 15, 2024\n💍 The proposal: New Year's Eve 2025\n👫 And now… forever begins June 14, 2026",
  },
  {
    label: "Dinner",
    img: dinnerImg,
    title: "The Dinner",
    detail: "A culinary experience by Chef Antonio\n\n🥗 Starter: Burrata & heirloom tomato salad\n🥩 Main: Choice of filet mignon or herb-crusted salmon\n🌿 Vegetarian: Wild mushroom risotto\n🍰 Dessert: Wedding cake & dessert bar\n\n⚠️ Please let us know of any dietary requirements in your RSVP!",
  },
  {
    label: "Cake",
    img: cakeImg,
    title: "The Cake",
    detail: "Custom three-tier masterpiece by Rosewood Bakery 🎂\n\n🍰 Tier 1: Vanilla bean with champagne buttercream\n🍫 Tier 2: Dark chocolate ganache\n🍓 Tier 3: Strawberry & cream\n\nDecorated with fresh garden roses and edible gold leaf ✨",
  },
];

const StoryHighlights = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const openStory = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const closeStory = () => {
    setActiveIndex(null);
    setProgress(0);
  };

  const goNext = () => {
    if (activeIndex !== null && activeIndex < highlights.length - 1) {
      setActiveIndex(activeIndex + 1);
      setProgress(0);
    } else {
      closeStory();
    }
  };

  const goPrev = () => {
    if (activeIndex !== null && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
      setProgress(0);
    }
  };

  const active = activeIndex !== null ? highlights[activeIndex] : null;

  return (
    <>
      <section className="px-4 py-3 border-b border-border">
        <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide">
          {highlights.map((h, i) => (
            <button
              key={h.label}
              onClick={() => openStory(i)}
              className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
            >
              <div className="story-ring">
                <div className="bg-card rounded-full p-[2px]">
                  <img
                    src={h.img}
                    alt={h.label}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </div>
              </div>
              <span className="text-xs text-foreground">{h.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Story Viewer Overlay */}
      {active && activeIndex !== null && (
        <div className="fixed inset-0 z-[60] bg-foreground/95 flex items-center justify-center animate-fade-in">
          {/* Progress bars */}
          <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
            {highlights.map((_, i) => (
              <div key={i} className="flex-1 h-[3px] rounded-full bg-primary-foreground/30 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    i < activeIndex
                      ? "bg-primary-foreground w-full"
                      : i === activeIndex
                      ? "bg-primary-foreground w-full"
                      : "w-0"
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="story-ring">
                <div className="bg-card rounded-full p-[1px]">
                  <img src={active.img} alt={active.label} className="w-8 h-8 rounded-full object-cover" />
                </div>
              </div>
              <span className="text-sm font-semibold text-primary-foreground">{active.label}</span>
            </div>
            <button onClick={closeStory} className="p-1">
              <X className="w-6 h-6 text-primary-foreground" />
            </button>
          </div>

          {/* Image */}
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 relative mt-16">
              <img
                src={active.img}
                alt={active.title}
                className="w-full h-[45vh] object-cover"
              />
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-transparent to-transparent" />
            </div>

            {/* Detail text */}
            <div className="px-6 pb-10 -mt-20 relative z-10 overflow-y-auto max-h-[45vh]">
              <h3 className="font-display text-2xl text-primary-foreground mb-3">{active.title}</h3>
              <p className="text-sm text-primary-foreground/85 font-body leading-relaxed whitespace-pre-line">
                {active.detail}
              </p>
            </div>
          </div>

          {/* Navigation tap zones */}
          <button
            onClick={goPrev}
            className="absolute left-0 top-16 bottom-0 w-1/3 z-10"
            aria-label="Previous story"
          />
          <button
            onClick={goNext}
            className="absolute right-0 top-16 bottom-0 w-1/3 z-10"
            aria-label="Next story"
          />

          {/* Nav arrows (visible on hover) */}
          {activeIndex > 0 && (
            <button onClick={goPrev} className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center backdrop-blur-sm">
              <ChevronLeft className="w-5 h-5 text-primary-foreground" />
            </button>
          )}
          {activeIndex < highlights.length - 1 && (
            <button onClick={goNext} className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center backdrop-blur-sm">
              <ChevronRight className="w-5 h-5 text-primary-foreground" />
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default StoryHighlights;
