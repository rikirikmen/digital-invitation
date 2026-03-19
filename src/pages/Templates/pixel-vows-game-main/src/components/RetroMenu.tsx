import { useState } from "react";

interface MenuItem {
  label: string;
  icon: string;
  onClick: () => void;
}

interface RetroMenuProps {
  items: MenuItem[];
  title?: string;
}

const RetroMenu = ({ items, title }: RetroMenuProps) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="dialogue-box p-4 sm:p-5">
      {title && (
        <p className="text-[8px] sm:text-[10px] mb-4 pb-2 border-b-2 border-dashed" style={{ borderColor: "hsl(var(--dialogue-fg))" }}>
          {title}
        </p>
      )}
      <div className="space-y-2">
        {items.map((item, i) => (
          <button
            key={i}
            className={`w-full text-left px-3 py-2 sm:px-4 sm:py-3 text-[8px] sm:text-[10px] relative transition-colors ${
              selected === i ? "bg-primary/20" : ""
            }`}
            onMouseEnter={() => setSelected(i)}
            onClick={item.onClick}
            style={{ fontFamily: "'Press Start 2P', monospace" }}
          >
            <span className={`mr-2 ${selected === i ? "visible" : "invisible"}`}>▶</span>
            {item.icon} {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RetroMenu;
