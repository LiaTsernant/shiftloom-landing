'use client';

import { useEffect, useRef } from "react";

// Static content for the three-step "How It Works" cards.
const steps = [
  {
    number: "01",
    label: "Connect",
    body: "Shiftloom reads your existing tools.\nSlack, Notion, Jira, etc.\nNo new workflows. No consultants.",
    detail: "Setup in under 4 minutes",
  },
  {
    number: "02",
    label: "Detect",
    body: "Pattern recognition runs across every data source.\nResignation signals.\nBudget misalignments.\nStale docs before a board sync.",
    detail: "Signals updated continuously",
  },
  {
    number: "03",
    label: "Act",
    body: "You get a ranked action list, not a report.\nCritical items first.\nContext and sources attached.\nOne place to clear the risk.",
    detail: "Be one step ahead",
  },
];

const MethodSection = () => {
  // useRef gives us a direct reference to the <canvas> DOM element so we can
  // draw on it with the Canvas 2D API — something JSX alone can't do.
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // getContext("2d") returns the drawing API for 2D graphics.
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // devicePixelRatio is >1 on Retina/HiDPI screens. Scaling the canvas by this
    // value prevents the dot grid from looking blurry on high-density displays.
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      // Set the canvas's internal pixel buffer to match the physical screen resolution.
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
      draw();
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      // Wipe the canvas before every redraw to avoid ghost dots on resize.
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "rgba(4, 3, 33, 0.06)";
      const spacing = 28;
      // Nested loops place a tiny filled circle (radius 1px) at every grid intersection.
      for (let x = 0; x < w; x += spacing) {
        for (let y = 0; y < h; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2); // arc() with a full circle = dot
          ctx.fill();
        }
      }
    };

    resize();
    // Redraw the grid whenever the browser window is resized.
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section className="sl-method-section">
      <canvas ref={canvasRef} className="sl-method-canvas" />

      <div className="sl-method-header">
        <span className="sl-method-label">How It Works</span>
      </div>

      <div className="sl-method-grid">
        {steps.map((step) => (
          <div className="sl-method-step" key={step.number}>
            <div className="sl-step-number">{step.number}</div>
            <div className="sl-step-label">{step.label}</div>
            <div className="sl-step-divider" />
            <div className="sl-step-body">{step.body}</div>
            <div className="sl-step-detail">{step.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MethodSection;
