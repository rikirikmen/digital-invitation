import couplePhoto from "@/assets/couple-photo.jpg";

const ProfileSection = () => {
  return (
    <section className="px-4 pt-4 pb-2">
      {/* Profile row */}
      <div className="flex items-center gap-5">
        {/* Avatar with gradient ring */}
        <div className="story-ring shrink-0">
          <div className="bg-card rounded-full p-[2px]">
            <img
              src={couplePhoto}
              alt="Sarah & James"
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-1 justify-around text-center">
          <div>
            <div className="font-semibold text-foreground text-lg">156</div>
            <div className="text-muted-foreground text-xs">Days Together</div>
          </div>
          <div>
            <div className="font-semibold text-foreground text-lg">1</div>
            <div className="text-muted-foreground text-xs">Big Day</div>
          </div>
          <div>
            <div className="font-semibold text-foreground text-lg">∞</div>
            <div className="text-muted-foreground text-xs">Love</div>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="mt-3">
        <h1 className="font-display text-lg text-foreground">Sarah & James</h1>
        <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">
          Two souls, one heart 💍✨<br />
          Join us as we celebrate our love<br />
          📅 Saturday, June 14, 2026<br />
          📍 The Grand Garden Estate, Napa Valley
        </p>
      </div>

      {/* Action button */}
      <button className="w-full mt-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-semibold border border-border hover:bg-muted transition-colors">
        You're Invited 💌
      </button>
    </section>
  );
};

export default ProfileSection;
