'use client';

interface ScrollingBannerProps {
  variant?: "light" | "dark";
}

export default function ScrollingBanner({ variant = "light" }: ScrollingBannerProps) {
  const isDark = variant === "dark";

  return (
    <div className={`scrollingBanner-banner ${isDark ? 'scrollingBanner-dark' : 'scrollingBanner-light'}`}>
      <div className="scrollingBanner-marquee">
        <span>EZ ELTEKNIK  </span>
        <span>ELINSTALLATIONER I GÖTEBORG</span>
        <span>EZ ELTEKNIK  </span>
        <span>ELINSTALLATIONER I GÖTEBORG</span>
        <span>EZ ELTEKNIK  </span>
        <span>ELINSTALLATIONER I GÖTEBORG</span>
        <span>EZ ELTEKNIK  </span>
        <span>ELINSTALLATIONER I GÖTEBORG</span>
        
      </div>
    </div>
  );
}
