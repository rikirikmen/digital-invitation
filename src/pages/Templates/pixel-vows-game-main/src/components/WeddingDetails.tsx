import { useState } from "react";
import DialogueBox from "./DialogueBox";
import RetroMenu from "./RetroMenu";
import RSVPForm from "./RSVPForm";
import PhotoGallery from "./PhotoGallery";
import GiftSection from "./GiftSection";
import GuestBook from "./GuestBook";

const DIALOGUES = [
  "PROF. LOVE: Ah, welcome! I've been expecting you...",
  "Two brave souls have decided to embark on the greatest quest of all...",
  "A journey of love, laughter, and eternal partnership!",
  "You are cordially invited to witness this legendary union! ✨",
];

const WeddingDetails = () => {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [currentView, setCurrentView] = useState<"menu" | "when" | "where" | "rsvp" | "schedule" | "gallery" | "gift" | "reviews">("menu");

  const handleDialogueComplete = () => {
    if (dialogueIndex < DIALOGUES.length - 1) {
      setDialogueIndex(dialogueIndex + 1);
    } else {
      setShowMenu(true);
    }
  };

  if (!showMenu) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        {/* Top area with character */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="text-6xl sm:text-8xl mb-4">👨‍🔬</div>
            <p className="text-[8px] text-muted-foreground">PROF. LOVE</p>
          </div>
        </div>
        
        {/* Dialogue at bottom */}
        <div className="p-3 sm:p-4 max-w-lg mx-auto w-full">
          <DialogueBox
            text={DIALOGUES[dialogueIndex]}
            onComplete={handleDialogueComplete}
          />
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case "when":
        return (
          <div className="space-y-4 animate-slide-up">
            <div className="dialogue-box p-4 sm:p-6">
              <p className="text-[8px] sm:text-[10px] mb-2 text-primary" style={{ color: "hsl(var(--primary))" }}>📅 QUEST DATE</p>
              <p className="text-xs sm:text-sm leading-loose">September 15, 2026</p>
              <p className="text-[8px] sm:text-[10px] mt-4 mb-2 text-primary" style={{ color: "hsl(var(--primary))" }}>⏰ TIME</p>
              <p className="text-xs sm:text-sm leading-loose">Ceremony: 3:00 PM</p>
              <p className="text-xs sm:text-sm leading-loose">Reception: 5:00 PM</p>
            </div>
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "where":
        return (
          <div className="space-y-4 animate-slide-up">
            <div className="dialogue-box p-4 sm:p-6">
              <p className="text-[8px] sm:text-[10px] mb-2 text-primary" style={{ color: "hsl(var(--primary))" }}>📍 QUEST LOCATION</p>
              <p className="text-xs sm:text-sm leading-loose">The Grand Garden Hall</p>
              <p className="text-[9px] sm:text-[10px] mt-2 leading-loose text-muted-foreground">
                123 Pixel Avenue, Love City
              </p>
              <div className="mt-4 grass-pattern h-24 sm:h-32 flex items-center justify-center rounded">
                <span className="text-3xl">🏛️</span>
              </div>
            </div>
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "schedule":
        return (
          <div className="space-y-4 animate-slide-up">
            <div className="dialogue-box p-4 sm:p-6">
              <p className="text-[8px] sm:text-[10px] mb-4 text-primary" style={{ color: "hsl(var(--primary))" }}>📜 QUEST LOG</p>
              <div className="space-y-3">
                {[
                  { time: "3:00 PM", event: "Ceremony begins", icon: "💒" },
                  { time: "3:30 PM", event: "Vows & rings exchange", icon: "💍" },
                  { time: "4:00 PM", event: "Photo quest", icon: "📸" },
                  { time: "5:00 PM", event: "Reception & feast", icon: "🍽️" },
                  { time: "6:00 PM", event: "First dance battle", icon: "💃" },
                  { time: "7:00 PM", event: "Party continues!", icon: "🎉" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-[8px] sm:text-[10px]">
                    <span className="text-base">{item.icon}</span>
                    <div>
                      <p className="text-primary" style={{ color: "hsl(var(--primary))" }}>{item.time}</p>
                      <p className="mt-1">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "gallery":
        return (
          <div className="space-y-4 animate-slide-up">
            <PhotoGallery />
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "gift":
        return (
          <div className="space-y-4 animate-slide-up">
            <GiftSection />
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "reviews":
        return (
          <div className="space-y-4 animate-slide-up">
            <GuestBook />
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      case "rsvp":
        return (
          <div className="space-y-4 animate-slide-up">
            <RSVPForm />
            <button onClick={() => setCurrentView("menu")} className="retro-btn px-4 py-2 text-[8px] w-full">
              ◀ BACK
            </button>
          </div>
        );
      default:
        return (
          <div className="space-y-4 animate-slide-up">
            {/* Couple banner */}
            <div className="dialogue-box p-4 sm:p-5 text-center">
              <p className="text-[8px] sm:text-[10px] mb-2 text-muted-foreground">The legendary union of</p>
              <div className="flex items-center justify-center gap-3 my-3">
                <span className="text-3xl sm:text-4xl">🤵</span>
                <span className="text-xl sm:text-2xl">❤️</span>
                <span className="text-3xl sm:text-4xl">👰</span>
              </div>
              <p className="text-xs sm:text-sm leading-loose">Alex & Jordan</p>
              <p className="text-[8px] text-muted-foreground mt-1">September 15, 2026</p>
            </div>

            <RetroMenu
              title="MAIN MENU"
              items={[
                { label: "GALLERY", icon: "📸", onClick: () => setCurrentView("gallery") },
                { label: "WHEN", icon: "📅", onClick: () => setCurrentView("when") },
                { label: "WHERE", icon: "📍", onClick: () => setCurrentView("where") },
                { label: "SCHEDULE", icon: "📜", onClick: () => setCurrentView("schedule") },
                { label: "TOP UP 💎", icon: "🎁", onClick: () => setCurrentView("gift") },
                { label: "REVIEWS", icon: "⭐", onClick: () => setCurrentView("reviews") },
                { label: "RSVP", icon: "💌", onClick: () => setCurrentView("rsvp") },
              ]}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background p-3 sm:p-4">
      {/* HP bar style header */}
      <div className="pixel-border p-3 sm:p-4 mb-4 max-w-lg mx-auto w-full">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[8px] sm:text-[10px]">ALEX & JORDAN</p>
          <p className="text-[8px] sm:text-[10px]">Lv.♥</p>
        </div>
        <div className="w-full h-3 bg-muted border border-foreground">
          <div className="h-full" style={{ width: "100%", backgroundColor: "hsl(var(--hp-green))" }} />
        </div>
        <p className="text-[7px] text-right mt-1 text-muted-foreground">LOVE HP: ∞ / ∞</p>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-lg mx-auto w-full">
        {renderContent()}
      </div>

      {/* Footer */}
      <div className="text-center mt-6 pb-4">
        <p className="text-[7px] sm:text-[8px] text-muted-foreground">
          ✨ A LOVE STORY IN PROGRESS ✨
        </p>
      </div>
    </div>
  );
};

export default WeddingDetails;
