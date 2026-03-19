import { useState } from "react";

interface Review {
  name: string;
  rating: number;
  message: string;
  timestamp: string;
}

const PRESET_REVIEWS: Review[] = [
  { name: "Player_Mom", rating: 5, message: "Best sequel ever! 10/10 would attend again!", timestamp: "2 days ago" },
  { name: "BestMan_99", rating: 5, message: "The co-op mode in this game is unmatched.", timestamp: "1 day ago" },
];

const GuestBook = () => {
  const [reviews, setReviews] = useState<Review[]>(PRESET_REVIEWS);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !message.trim()) return;
    setReviews([
      { name: name.trim(), rating, message: message.trim(), timestamp: "Just now" },
      ...reviews,
    ]);
    setSubmitted(true);
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="dialogue-box p-4 sm:p-6">
        <p className="text-[8px] sm:text-[10px] mb-2 text-primary" style={{ color: "hsl(var(--primary))" }}>
          ⭐ GAME REVIEWS
        </p>
        <p className="text-[7px] sm:text-[8px] text-muted-foreground mb-4">
          Rate "Alex & Jordan: The Wedding" and leave a review!
        </p>

        {/* Overall rating display */}
        <div className="p-3 bg-muted border border-border mb-4 text-center">
          <p className="text-xl sm:text-2xl">⭐⭐⭐⭐⭐</p>
          <p className="text-[8px] sm:text-[10px] mt-1">5.0 / 5.0</p>
          <p className="text-[6px] sm:text-[7px] text-muted-foreground mt-1">
            {reviews.length} reviews — "OVERWHELMINGLY POSITIVE"
          </p>
        </div>

        {/* Write a review */}
        {!submitted ? (
          <div className="space-y-3 mb-4 p-3 border-2 border-dashed" style={{ borderColor: "hsl(var(--primary))" }}>
            <p className="text-[7px] sm:text-[8px] text-primary" style={{ color: "hsl(var(--primary))" }}>
              ✏️ WRITE YOUR REVIEW
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="YOUR GAMER TAG"
              className="w-full p-2 bg-card text-foreground border-2 border-foreground text-[8px] sm:text-[10px] outline-none"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
            />
            {/* Star rating */}
            <div className="flex items-center gap-1">
              <p className="text-[7px] mr-2">RATING:</p>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="text-lg sm:text-xl transition-transform hover:scale-110"
                >
                  {star <= rating ? "⭐" : "☆"}
                </button>
              ))}
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="YOUR REVIEW..."
              rows={3}
              className="w-full p-2 bg-card text-foreground border-2 border-foreground text-[8px] sm:text-[10px] outline-none resize-none"
              style={{ fontFamily: "'Press Start 2P', monospace" }}
            />
            <button
              onClick={handleSubmit}
              className="retro-btn px-4 py-2 text-[8px] sm:text-[10px] w-full"
              disabled={!name.trim() || !message.trim()}
            >
              ▶ SUBMIT REVIEW
            </button>
          </div>
        ) : (
          <div className="p-3 bg-muted border border-border mb-4 text-center animate-slide-up">
            <p className="text-xl mb-2">🎮</p>
            <p className="text-[8px] sm:text-[10px]">Review submitted!</p>
            <p className="text-[7px] text-muted-foreground mt-1">Thanks for the rating, player!</p>
          </div>
        )}

        {/* Reviews list */}
        <div className="space-y-3">
          {reviews.map((review, i) => (
            <div key={i} className="p-3 bg-muted border border-border">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[7px] sm:text-[8px] text-primary" style={{ color: "hsl(var(--primary))" }}>
                  🎮 {review.name}
                </p>
                <p className="text-[6px] text-muted-foreground">{review.timestamp}</p>
              </div>
              <p className="text-[8px] sm:text-[10px] mb-1">
                {"⭐".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </p>
              <p className="text-[7px] sm:text-[8px] leading-relaxed">{review.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuestBook;
