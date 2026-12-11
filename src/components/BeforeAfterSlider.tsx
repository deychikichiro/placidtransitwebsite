"use client";

import { useState, useRef, useCallback } from "react";
import Icon from "@/components/Icon";

interface SliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeColor?: string;
  afterColor?: string;
  beforeIcon?: string;
  afterIcon?: string;
  beforeText?: string;
  afterText?: string;
}

export default function BeforeAfterSlider({
  beforeLabel = "Before",
  afterLabel = "After",
  beforeColor = "#e2e8f0",
  afterColor = "#F5EDE0",
  beforeIcon = "package",
  afterIcon = "home",
  beforeText = "Packed & Loaded",
  afterText = "Delivered & Settled",
}: SliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updatePosition(e.clientX);
    const onMove = (ev: MouseEvent) => isDragging.current && updatePosition(ev.clientX);
    const onUp = () => { isDragging.current = false; window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const onMove = (ev: TouchEvent) => updatePosition(ev.touches[0].clientX);
    const onEnd = () => { window.removeEventListener("touchmove", onMove); window.removeEventListener("touchend", onEnd); };
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-56 sm:h-64 rounded-xl overflow-hidden cursor-ew-resize select-none touch-pan-y border border-gray-200"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* After (full) — its content sits in the right half */}
      <div className="absolute inset-0" style={{ background: afterColor }}>
        <span className="absolute top-3 right-3 text-[0.65rem] font-bold tracking-widest uppercase text-brand-red bg-white px-2.5 py-1 rounded-full shadow-sm">
          {afterLabel}
        </span>
        <div className="absolute inset-y-0 right-0 w-1/2 flex flex-col items-center justify-center gap-2.5 px-3 text-center">
          <span className="w-12 h-12 rounded-full bg-white shadow-sm text-brand-red flex items-center justify-center">
            <Icon name={afterIcon} className="w-6 h-6" />
          </span>
          <span className="text-gray-700 font-semibold text-xs sm:text-sm leading-snug">{afterText}</span>
        </div>
      </div>

      {/* Before (clipped) — its content sits in the left half */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)`, background: beforeColor }}
      >
        <span className="absolute top-3 left-3 text-[0.65rem] font-bold tracking-widest uppercase text-gray-500 bg-white px-2.5 py-1 rounded-full shadow-sm">
          {beforeLabel}
        </span>
        <div className="absolute inset-y-0 left-0 w-1/2 flex flex-col items-center justify-center gap-2.5 px-3 text-center">
          <span className="w-12 h-12 rounded-full bg-white shadow-sm text-gray-500 flex items-center justify-center">
            <Icon name={beforeIcon} className="w-6 h-6" />
          </span>
          <span className="text-gray-600 font-semibold text-xs sm:text-sm leading-snug">{beforeText}</span>
        </div>
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-brand-red z-10 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-brand-red text-white rounded-full flex items-center justify-center shadow-lg ring-4 ring-white/70">
          <Icon name="chevronLeft" className="w-3.5 h-3.5 -mr-0.5" strokeWidth={2.5} />
          <Icon name="chevronRight" className="w-3.5 h-3.5 -ml-0.5" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
