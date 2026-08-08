"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const toggleSound = () => {
    if (isPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.linearRampToValueAtTime(
          0.001,
          audioCtxRef.current.currentTime + 0.8
        );
        setTimeout(() => {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          audioCtxRef.current?.suspend();
          setIsPlaying(false);
        }, 900);
      }
    } else {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = audioCtxRef.current || new AudioCtx();
        audioCtxRef.current = ctx;

        if (ctx.state === "suspended") {
          ctx.resume();
        }

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.5);

        const osc1 = ctx.createOscillator();
        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(55, ctx.currentTime);

        const osc2 = ctx.createOscillator();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(110, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(200, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start();
        osc2.start();

        osc1Ref.current = osc1;
        osc2Ref.current = osc2;
        gainNodeRef.current = gainNode;

        setIsPlaying(true);
      } catch (err) {
        console.warn("Audio init error:", err);
      }
    }
  };

  useEffect(() => {
    if (isPlaying) {
      // Waveform animation for 3 vertical bars
      const bars = barRefs.current.filter(Boolean);
      const tween = gsap.to(bars, {
        scaleY: () => Math.random() * 1.8 + 0.4,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        stagger: 0.1,
        ease: "sine.inOut",
      });
      return () => {
        tween.kill();
      };
    } else {
      barRefs.current.forEach((bar) => {
        if (bar) gsap.to(bar, { scaleY: 0.5, duration: 0.3 });
      });
    }
  }, [isPlaying]);

  return (
    <button
      onClick={toggleSound}
      data-cursor
      aria-label={isPlaying ? "Mute audio" : "Unmute audio"}
      title={isPlaying ? "SOUND ON" : "SOUND OFF"}
      className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-sharingan-red/60 hover:bg-black/60 transition-all duration-300 cursor-none select-none focus:outline-none"
    >
      <span className="text-[9px] tracking-[0.3em] font-medium text-white/70 group-hover:text-white uppercase transition-colors">
        AUDIO
      </span>

      {/* 3 Animated Waveform Bars */}
      <div className="flex items-center gap-[2.5px] h-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            ref={(el) => { barRefs.current[i] = el; }}
            className={`w-[2px] h-full origin-bottom rounded-full transition-colors duration-300 ${
              isPlaying ? "bg-sharingan-red shadow-[0_0_6px_#D40000]" : "bg-white/30"
            }`}
          />
        ))}
      </div>

      {/* Tooltip */}
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] tracking-[0.2em] font-mono text-white/50 bg-black/90 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
        {isPlaying ? "SOUND ON" : "SOUND OFF"}
      </span>
    </button>
  );
}
