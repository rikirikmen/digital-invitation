import { useState } from "react";
import { Heart, Send, Copy, Check } from "lucide-react";

const wishes = [
  { name: "Aunt Maria", text: "Wishing you a lifetime of love and happiness! 💕", time: "2h" },
  { name: "David & Lisa", text: "So happy for you both! Can't wait to celebrate 🥂", time: "5h" },
  { name: "Mom", text: "My babies are all grown up! So proud of you two ❤️", time: "1d" },
];

const WishesSection = () => {
  const [allWishes, setAllWishes] = useState(wishes);
  const [newWish, setNewWish] = useState({ name: "", text: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWish.name.trim() || !newWish.text.trim()) return;
    setAllWishes([{ name: newWish.name, text: newWish.text, time: "now" }, ...allWishes]);
    setNewWish({ name: "", text: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <section className="border-b border-border">
      {/* Header styled like IG comment section */}
      <div className="px-4 py-3 flex items-center gap-2">
        <Heart className="w-5 h-5 text-primary" />
        <h2 className="font-display text-lg text-foreground">Send Your Wishes</h2>
      </div>

      {/* Existing wishes */}
      <div className="px-4 space-y-3 max-h-64 overflow-y-auto">
        {allWishes.map((w, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-8 h-8 rounded-full ig-gradient flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-primary-foreground">{w.name[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-semibold">{w.name}</span>{" "}
                <span className="font-body">{w.text}</span>
              </p>
              <span className="text-xs text-muted-foreground">{w.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add wish form - styled like IG comment input */}
      <form onSubmit={handleSubmit} className="px-4 py-3 space-y-2">
        <input
          value={newWish.name}
          onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
          placeholder="Your name"
          className="w-full px-4 py-2 rounded-full bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        <div className="flex gap-2">
          <input
            value={newWish.text}
            onChange={(e) => setNewWish({ ...newWish, text: e.target.value })}
            placeholder="Write a wish..."
            className="flex-1 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full ig-gradient text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {submitted ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </section>
  );
};

export default WishesSection;
