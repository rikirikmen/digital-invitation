import { useState, useEffect } from "react";

interface DialogueBoxProps {
  text: string;
  onComplete?: () => void;
  showContinue?: boolean;
  speed?: number;
}

const DialogueBox = ({ text, onComplete, showContinue = true, speed = 40 }: DialogueBoxProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  const handleClick = () => {
    if (!isComplete) {
      setDisplayedText(text);
      setIsComplete(true);
    } else if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="dialogue-box p-4 sm:p-6 cursor-pointer" onClick={handleClick}>
      <p className="text-[9px] sm:text-xs leading-loose min-h-[3em]">
        {displayedText}
        {!isComplete && <span className="animate-pulse">▌</span>}
      </p>
      {isComplete && showContinue && (
        <p className="text-[8px] text-muted-foreground mt-3 animate-pulse text-right">
          ▼ TAP TO CONTINUE
        </p>
      )}
    </div>
  );
};

export default DialogueBox;
