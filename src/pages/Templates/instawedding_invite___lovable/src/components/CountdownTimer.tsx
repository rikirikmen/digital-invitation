import { useState, useEffect } from "react";

const WEDDING_DATE = new Date("2026-06-14T16:00:00");

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const diff = WEDDING_DATE.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <div className="px-4 py-5 border-b border-border bg-secondary/50">
      <p className="text-center text-xs text-muted-foreground uppercase tracking-widest mb-3 font-body">
        Counting down to our big day
      </p>
      <div className="flex justify-center gap-3">
        {units.map((u) => (
          <div key={u.label} className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-sm">
              <span className="font-display text-2xl text-foreground">
                {String(u.value).padStart(2, "0")}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;
