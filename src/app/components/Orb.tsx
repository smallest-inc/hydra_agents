"use client";

import clsx from "clsx";
import type { OrbState } from "@/app/types";

export interface OrbProps {
  state: OrbState;
  level: number;
  onClick: () => void;
  label: string;
}

const STATE_LABEL: Record<OrbState, string> = {
  idle: "Tap to connect",
  connecting: "Connecting…",
  connected: "Speak naturally",
  listening: "Listening…",
  thinking: "Thinking…",
  speaking: "Speaking…",
  error: "Error",
};

export default function Orb({ state, level, onClick, label }: OrbProps) {
  const scale = 1 + level * 0.08;
  const haloScale = 1 + level * 0.32;
  const ringOpacity = state === "idle" ? 0.25 : 0.6 + level * 0.3;

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div
        className="relative h-[260px] w-[260px] flex items-center justify-center cursor-pointer"
        onClick={onClick}
      >
        {/* ambient ring */}
        <div
          className={clsx(
            "orb-ring transition-opacity duration-300",
            state !== "idle" && "animate-orb-spin",
          )}
          style={{
            opacity: ringOpacity,
            transform: `scale(${haloScale})`,
            transition: "transform 80ms linear",
          }}
        />
        {/* halo */}
        <div
          className="absolute rounded-full"
          style={{
            inset: -20,
            background:
              state === "speaking"
                ? "radial-gradient(circle, rgba(61,217,166,0.35), transparent 70%)"
                : state === "listening"
                  ? "radial-gradient(circle, rgba(79,107,255,0.35), transparent 70%)"
                  : "radial-gradient(circle, rgba(125,60,220,0.25), transparent 70%)",
            filter: "blur(20px)",
            opacity: state === "idle" ? 0.2 : 0.7,
            transform: `scale(${1 + level * 0.4})`,
            transition: "transform 80ms linear, opacity 200ms ease",
          }}
        />
        {/* core orb */}
        <div
          className={clsx(
            "orb-core h-[200px] w-[200px]",
            state === "listening" && "listening",
            state === "speaking" && "speaking",
            state === "thinking" && "thinking animate-orb-pulse",
            state === "idle" && "idle",
            state === "connecting" && "animate-orb-pulse",
            state === "error" && "idle",
          )}
          style={{
            transform: `scale(${scale})`,
            transition: "transform 80ms linear",
          }}
        />
        {/* tiny center dot to anchor the eye */}
        <div className="absolute h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_18px_rgba(255,255,255,0.7)] pointer-events-none" />
      </div>

      <div className="mt-8 text-center">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink-300">
          {STATE_LABEL[state]}
        </div>
        <div className="mt-1 text-sm text-ink-400 max-w-[420px]">{label}</div>
      </div>
    </div>
  );
}
