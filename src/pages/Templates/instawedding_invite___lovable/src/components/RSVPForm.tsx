import { useState } from "react";
import { X, Check } from "lucide-react";

interface RSVPFormProps {
  open: boolean;
  onClose: () => void;
}

const RSVPForm = ({ open, onClose }: RSVPFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    attending: "",
    guests: "1",
    dietary: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />

      {/* Sheet */}
      <div className="relative w-full max-w-lg bg-card rounded-t-2xl border-t border-border animate-slide-up max-h-[85vh] overflow-y-auto">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        <div className="px-6 pb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-foreground">RSVP</h2>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-muted transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full ig-gradient flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg text-foreground mb-2">Thank You!</h3>
              <p className="text-sm text-muted-foreground">
                We can't wait to celebrate with you 💕
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full mt-1 px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full mt-1 px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Will you attend?</label>
                <div className="flex gap-3 mt-2">
                  {["Joyfully Accept", "Regretfully Decline"].map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setForm({ ...form, attending: opt })}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                        form.attending === opt
                          ? "ig-gradient text-primary-foreground border-transparent"
                          : "bg-secondary text-secondary-foreground border-border hover:bg-muted"
                      }`}
                    >
                      {opt.includes("Accept") ? "🎉 Accept" : "😢 Decline"}
                    </button>
                  ))}
                </div>
              </div>

              {form.attending === "Joyfully Accept" && (
                <>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider">Number of Guests</label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider">Dietary Requirements</label>
                    <input
                      value={form.dietary}
                      onChange={(e) => setForm({ ...form, dietary: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Any allergies or preferences"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Message for the Couple</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="w-full mt-1 px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  placeholder="Write a sweet message..."
                />
              </div>

              <button
                type="submit"
                disabled={!form.attending}
                className="w-full py-3 rounded-xl ig-gradient text-primary-foreground font-semibold text-base tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                Send RSVP 💌
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RSVPForm;
