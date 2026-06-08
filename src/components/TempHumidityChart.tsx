import { useEffect, useRef } from "react";

interface Props {
  data: number[];
  color: string;
  fillColor: string;
  min: number;
  max: number;
  unit: string;
  height?: number;
}

export default function TempHumidityChart({
  data,
  color,
  fillColor,
  min,
  max,
  unit,
  height = 60,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let chartWidth = canvas.clientWidth;

    const draw = () => {
      const w = canvas.clientWidth;
      ctx.clearRect(0, 0, w, height);

      const pad = 4;
      const chartW = w - pad * 2;
      const chartH = height - pad * 2;

      if (data.length < 2) return;

      const range = max - min || 1;
      const step = chartW / (data.length - 1);

      const toY = (v: number) => pad + chartH - ((v - min) / range) * chartH;

      // fill
      ctx.beginPath();
      ctx.moveTo(pad, height - pad);
      data.forEach((v, i) => {
        ctx.lineTo(pad + i * step, toY(v));
      });
      ctx.lineTo(pad + (data.length - 1) * step, height - pad);
      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();

      // line
      ctx.beginPath();
      data.forEach((v, i) => {
        const x = pad + i * step;
        const y = toY(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.stroke();

      // last point
      const lastX = pad + (data.length - 1) * step;
      const lastY = toY(data[data.length - 1]);
      ctx.beginPath();
      ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const resize = () => {
      chartWidth = canvas.clientWidth;
      canvas.width = chartWidth * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      draw();
    };
    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => window.removeEventListener("resize", resize);
  }, [data, color, fillColor, min, max, height]);

  return (
    <div className="relative">
      <canvas ref={canvasRef} className="w-full block" style={{ height }} />
      <div className="absolute top-0 right-0 text-[10px] text-gray-400 font-mono">
        {max}
        {unit}
      </div>
      <div className="absolute bottom-0 right-0 text-[10px] text-gray-400 font-mono">
        {min}
        {unit}
      </div>
    </div>
  );
}
