import { Heart, Send, Bookmark, MoreHorizontal } from "lucide-react";

const InstaHeader = () => {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="font-display text-xl italic text-foreground">Wedding</div>
      <div className="flex items-center gap-4 text-foreground">
        <Heart className="w-5 h-5" />
        <Send className="w-5 h-5" />
      </div>
    </header>
  );
};

export default InstaHeader;
