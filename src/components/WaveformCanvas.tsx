import { useEffect, useRef } from "react";

interface Props {
  data: number[];
  activityLevel: number;
  status: "normal" | "warning" | "critical";
  height?: number;
}

export default function WaveformCanvas({
  data,
  activityLevel,
  status,
  height = 140,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>();
  const offsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      const w = canvas.clientWidth;
      canvas.width = w * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const strokeColor =
      status === "critical"
        ? "#EF4444"
        : status === "warning"
          ? "#F97316"
          : "#F59E0B";
    const glowColor = strokeColor + "66";

    const draw = () => {
      const w = canvas.clientWidth;
      ctx.clearRect(0, 0, w, height);

      const midY = height / 2;
      const amp = (height / 2) * 0.85;

      // center line
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      // waveform fill
      ctx.beginPath();
      const step = w / (data.length - 1);
      for (let i = 0; i < data.length; i++) {
        const idx = (i + Math.floor(offsetRef.current)) % data.length;
        const x = i * step;
        const y = midY - data[idx] * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, midY);
      ctx.lineTo(0, midY);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, glowColor);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fill();

      // waveform line
      ctx.beginPath();
      for (let i = 0; i < data.length; i++) {
        const idx = (i + Math.floor(offsetRef.current)) % data.length;
        const x = i * step;
        const y = midY - data[idx] * amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.stroke();

      offsetRef.current += 0.5 + (activityLevel / 100) * 1.2;
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [data, activityLevel, status, height]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full block rounded-xl"
      style={{ height }}
    />
  );
}
