"use client";

export default function Marquee({ items = [], renderItem, speed = 30 }) {

  return (
    <div className="group w-full overflow-hidden">
      <div
        className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${speed}s` }}
      >
        {items.map((item, i) => (
          <div key={i} className="shrink-0">
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
