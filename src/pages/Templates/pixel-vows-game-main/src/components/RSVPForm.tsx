import { useState } from "react";

const RSVPForm = () => {
  const [step, setStep] = useState<"choice" | "accepted" | "declined">("choice");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="dialogue-box p-6 text-center">
        <p className="text-2xl mb-4">⭐</p>
        <p className="text-[9px] sm:text-xs leading-loose">
          {step === "accepted"
            ? `${name} joined the party!`
            : "Maybe next adventure..."}
        </p>
        <p className="text-[8px] text-muted-foreground mt-3">
          {step === "accepted" ? "Your RSVP has been saved!" : "We'll miss you!"}
        </p>
      </div>
    );
  }

  if (step === "accepted") {
    return (
      <div className="dialogue-box p-4 sm:p-6">
        <p className="text-[9px] sm:text-xs mb-4 leading-loose">
          Enter your name, adventurer!
        </p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="YOUR NAME"
          className="w-full p-3 bg-card text-foreground border-2 border-foreground text-[10px] sm:text-xs mb-4 outline-none"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
        />
        <button
          onClick={() => name.trim() && setSubmitted(true)}
          className="retro-btn px-4 py-3 text-[8px] sm:text-[10px] w-full"
          disabled={!name.trim()}
        >
          ▶ CONFIRM
        </button>
      </div>
    );
  }

  return (
    <div className="dialogue-box p-4 sm:p-6">
      <p className="text-[9px] sm:text-xs mb-6 leading-loose">
        Will you join our adventure?
      </p>
      <div className="space-y-3">
        <button
          onClick={() => setStep("accepted")}
          className="retro-btn px-4 py-3 text-[8px] sm:text-[10px] w-full"
        >
          ▶ JOYFULLY ACCEPT!
        </button>
        <button
          onClick={() => { setStep("declined"); setSubmitted(true); }}
          className="w-full px-4 py-3 text-[8px] sm:text-[10px] border-2 border-foreground bg-muted text-foreground hover:bg-muted/80 transition-colors"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
        >
          ✕ DECLINE WITH REGRET
        </button>
      </div>
    </div>
  );
};

export default RSVPForm;
