import { useState } from "react";
import InstaHeader from "@/components/InstaHeader";
import ProfileSection from "@/components/ProfileSection";
import StoryHighlights from "@/components/StoryHighlights";
import CountdownTimer from "@/components/CountdownTimer";
import FeedPost from "@/components/FeedPost";
import RSVPForm from "@/components/RSVPForm";
import WishesSection from "@/components/WishesSection";
import GiftSection from "@/components/GiftSection";
import MusicToggle from "@/components/MusicToggle";
import ceremonyImg from "@/assets/ceremony.jpg";
import receptionImg from "@/assets/reception.jpg";
import ringsImg from "@/assets/rings.jpg";
import dinnerImg from "@/assets/dinner.jpg";
import cakeImg from "@/assets/cake.jpg";

const posts = [
  {
    image: ceremonyImg,
    caption: "The ceremony will be held at The Grand Garden Estate 🌿",
    detail: "Saturday, June 14, 2026 at 4:00 PM. Please arrive 30 minutes early. Outdoor garden setting — wear comfortable shoes!",
    likes: 284,
    date: "June 14",
  },
  {
    image: receptionImg,
    caption: "Dinner & dancing to follow in the Grand Ballroom ✨🥂",
    detail: "Cocktail hour begins at 5:30 PM, followed by dinner at 7:00 PM. Open bar all evening!",
    likes: 312,
    date: "June 14",
  },
  {
    image: ringsImg,
    caption: "With this ring, I thee wed 💍",
    detail: "We can't wait to exchange our vows surrounded by the people we love most.",
    likes: 456,
    date: "Our Story",
  },
  {
    image: dinnerImg,
    caption: "A night of elegance and celebration 🍽️",
    detail: "Three-course dinner crafted by Chef Antonio. Please let us know of any dietary requirements.",
    likes: 198,
    date: "Details",
  },
  {
    image: cakeImg,
    caption: "Let them eat cake! 🎂",
    detail: "Custom three-tier cake by Rosewood Bakery — vanilla bean with champagne buttercream.",
    likes: 523,
    date: "Sweet",
  },
];

const Index = () => {
  const [rsvpOpen, setRsvpOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto border-x border-border">
      <MusicToggle />
      <InstaHeader />
      <ProfileSection />
      <CountdownTimer />
      <StoryHighlights />

      {/* Tab bar */}
      <div className="flex border-b border-border">
        <button className="flex-1 py-3 text-center border-b-2 border-foreground">
          <svg className="w-6 h-6 mx-auto text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        </button>
        <button className="flex-1 py-3 text-center text-muted-foreground">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button className="flex-1 py-3 text-center text-muted-foreground">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </div>

      {/* Feed */}
      <div>
        {posts.map((post, i) => (
          <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
            <FeedPost {...post} />
          </div>
        ))}
      </div>

      {/* Wishes */}
      <WishesSection />

      {/* Gift / Bank Accounts */}
      <GiftSection />

      {/* Spacer for sticky footer */}
      <div className="h-20" />

      {/* Footer RSVP */}
      <div className="sticky bottom-0 bg-card border-t border-border px-4 py-3">
        <button
          onClick={() => setRsvpOpen(true)}
          className="w-full py-3 rounded-xl ig-gradient text-primary-foreground font-semibold text-base tracking-wide hover:opacity-90 transition-opacity"
        >
          RSVP Now 💌
        </button>
      </div>

      <RSVPForm open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </div>
  );
};

export default Index;
