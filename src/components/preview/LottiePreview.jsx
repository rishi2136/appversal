import { useEffect, useRef } from "react";

export function LottiePreview({ src, width, height }) {
  const container = useRef(null);
  useEffect(() => {
    let active = true;
    let animation;
    import("lottie-web").then(({ default: lottie }) => {
      if (!active || !container.current) return;
      animation = lottie.loadAnimation({ container: container.current, renderer: "svg", loop: true, autoplay: true, path: src });
    });
    return () => { active = false; animation?.destroy(); };
  }, [src]);
  return <div ref={container} aria-label="Lottie thank you animation" style={{ width: `${width}px`, height: `${height}px`, marginBottom: "16px" }} />;
}
