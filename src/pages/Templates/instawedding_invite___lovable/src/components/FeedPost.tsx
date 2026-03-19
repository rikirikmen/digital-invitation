import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import couplePhoto from "@/assets/couple-photo.jpg";
import { useState } from "react";

interface FeedPostProps {
  image: string;
  caption: string;
  likes: number;
  date: string;
  detail?: string;
}

const FeedPost = ({ image, caption, likes, date, detail }: FeedPostProps) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <article className="border-b border-border">
      {/* Post header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={couplePhoto}
            alt="Sarah & James"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div>
            <span className="text-sm font-semibold text-foreground">sarah.and.james</span>
            <span className="text-xs text-muted-foreground ml-2">{date}</span>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
      </div>

      {/* Image */}
      <div className="aspect-square overflow-hidden">
        <img src={image} alt={caption} className="w-full h-full object-cover" />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <button onClick={handleLike} className="transition-transform hover:scale-110 active:scale-95">
            <Heart
              className={`w-6 h-6 transition-colors ${liked ? "fill-primary text-primary" : "text-foreground"}`}
            />
          </button>
          <MessageCircle className="w-6 h-6 text-foreground" />
          <Send className="w-6 h-6 text-foreground" />
        </div>
        <Bookmark className="w-6 h-6 text-foreground" />
      </div>

      {/* Likes & Caption */}
      <div className="px-4 pb-4">
        <div className="text-sm font-semibold text-foreground mb-1">{likeCount.toLocaleString()} likes</div>
        <p className="text-sm text-foreground">
          <span className="font-semibold">sarah.and.james</span>{" "}
          <span className="font-body">{caption}</span>
        </p>
        {detail && (
          <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">{detail}</p>
        )}
      </div>
    </article>
  );
};

export default FeedPost;
