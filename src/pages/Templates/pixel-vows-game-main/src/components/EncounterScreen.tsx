import { useState, useEffect } from "react";

interface EncounterScreenProps {
  onComplete: () => void;
}

const EncounterScreen = ({ onComplete }: EncounterScreenProps) => {
  const [phase, setPhase] = useState<"black" | "flash" | "grass" | "text">("black");

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("flash"), 500),
      setTimeout(() => setPhase("grass"), 1100),
      setTimeout(() => setPhase("text"), 1800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "black") {
    return <div className="fixed inset-0 bg-background z-50" />;
  }

  if (phase === "flash") {
    return <div className="fixed inset-0 bg-foreground z-50 animate-encounter-flash" />;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Grass area */}
      <div className="w-full flex-1 grass-pattern relative overflow-hidden flex items-center justify-center">
        {/* Pixel hearts floating */}
        {phase === "text" && (
          <>
            <span className="absolute text-4xl animate-float-hearts" style={{ left: "20%", animationDelay: "0s" }}>💕</span>
            <span className="absolute text-4xl animate-float-hearts" style={{ left: "50%", animationDelay: "0.5s" }}>💕</span>
            <span className="absolute text-4xl animate-float-hearts" style={{ left: "75%", animationDelay: "1s" }}>💕</span>
          </>
        )}
        
        {/* Characters */}
        <div className="flex items-end gap-4 sm:gap-8">
          <div className="text-5xl sm:text-7xl animate-slide-up" style={{ animationDelay: "0.2s" }}>🤵</div>
          <div className="text-3xl sm:text-5xl animate-pixel-sparkle">💍</div>
          <div className="text-5xl sm:text-7xl animate-slide-up" style={{ animationDelay: "0.4s" }}>👰</div>
        </div>
      </div>

      {/* Dialogue box */}
      {phase === "text" && (
        <div className="w-full p-3 sm:p-4 animate-slide-up">
          <div className="dialogue-box p-4 sm:p-6 max-w-lg mx-auto">
            <p className="text-[10px] sm:text-xs leading-relaxed mb-4">
              A wild WEDDING appeared!
            </p>
            <p className="text-[8px] sm:text-[10px] leading-relaxed mb-6 text-muted-foreground">
              You've been invited to the greatest adventure of the year!
            </p>
            <button
              onClick={onComplete}
              className="retro-btn px-4 py-2 sm:px-6 sm:py-3 text-[8px] sm:text-[10px] w-full"
            >
              ▶ PRESS START
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EncounterScreen;
