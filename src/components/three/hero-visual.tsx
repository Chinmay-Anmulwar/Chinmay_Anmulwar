"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { HeroFallback } from "./hero-fallback";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => null,
});

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroVisual() {
  const container = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(0.3);
  const onFailure = useCallback(() => {
    setSupported(false);
    setReady(false);
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2", {
          failIfMajorPerformanceCaveat: true,
        });
        setSupported(Boolean(context));
        context?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        setSupported(false);
      }
    });
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    if (container.current) observer.observe(container.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const showScene = supported && reduced === false;
  return (
    <div ref={container} className="hero-visual">
      <div className="visual-grid" aria-hidden="true" />
      <div className="sculpture-stage" aria-hidden="true">
        <div
          className={`fallback-layer ${showScene && ready ? "is-hidden" : ""}`}
        >
          <HeroFallback />
        </div>
        <div className="sculpture-shadow" />
        {showScene && (
          <SceneBoundary onFailure={onFailure}>
            <HeroScene
              running={visible && !paused}
              rotation={rotation}
              onReady={onReady}
              onFailure={onFailure}
            />
          </SceneBoundary>
        )}
      </div>
      <span className="sr-only">
        An abstract orange and gold orbital sculpture representing the
        connection between energy, hardware, and intelligence.
      </span>
      <div className="visual-toolbar">
        {showScene && (
          <div className="visual-controls">
            <button
              className="icon-button"
              onClick={() => setRotation((r) => r - Math.PI / 6)}
              aria-label="Rotate sculpture left"
            >
              <RotateCcw size={15} />
            </button>
            <button
              className="icon-button"
              onClick={() => setPaused((p) => !p)}
              aria-label={
                paused
                  ? "Play sculpture animation"
                  : "Pause sculpture animation"
              }
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              className="icon-button"
              onClick={() => setRotation((r) => r + Math.PI / 6)}
              aria-label="Rotate sculpture right"
            >
              <RotateCw size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
