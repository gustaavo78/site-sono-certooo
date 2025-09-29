"use client";

import React, { useRef, useEffect, useState } from 'react';
import { cn } from "@/lib/utils";

interface ScratchToRevealProps {
  children: React.ReactNode;
  className?: string;
  coverColor?: string;
  scratchRadius?: number;
  revealPercentage?: number;
  onRevealed?: () => void;
}

const ScratchToReveal: React.FC<ScratchToRevealProps> = ({
  children,
  className,
  coverColor = "#a0a0a0",
  scratchRadius = 40,
  revealPercentage = 50,
  onRevealed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const container = containerRef.current;

    if (!canvas || !context || !container) return;

    const resizeCanvas = () => {
      const { width, height } = container.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      context.fillStyle = coverColor;
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'destination-out';
    };

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(container);
    
    resizeCanvas(); // Initial draw

    return () => observer.disconnect();

  }, [coverColor]);

  const getScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const context = canvas.getContext('2d');
    if (!context) return 0;

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) {
        transparentPixels++;
      }
    }

    return (transparentPixels / (canvas.width * canvas.height)) * 100;
  };

  const checkRevealed = () => {
    if (getScratchPercentage() > revealPercentage) {
      setIsRevealed(true);
      onRevealed?.();
    }
  };

  const getEventPosition = (e: MouseEvent | TouchEvent) => {
    if (!canvasRef.current) return null;
    const rect = canvasRef.current.getBoundingClientRect();

    if (e instanceof MouseEvent) {
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    if (e instanceof TouchEvent && e.touches[0]) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return null;
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawing.current = true;
    draw(e.nativeEvent);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    checkRevealed();
  };

  const draw = (e: MouseEvent | TouchEvent) => {
    if (!isDrawing.current || isRevealed) return;
    
    const pos = getEventPosition(e);
    if (!pos) return;

    const context = canvasRef.current?.getContext('2d');
    if (!context) return;
    
    context.beginPath();
    context.arc(pos.x, pos.y, scratchRadius, 0, Math.PI * 2, true);
    context.fill();
    e.preventDefault();
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block cursor-grab", className)}>
      <div 
        className={cn(
          "transition-opacity duration-500",
          isRevealed ? "opacity-0" : "opacity-100"
        )}
      >
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onMouseMove={(e) => draw(e.nativeEvent)}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={(e) => draw(e.nativeEvent)}
        />
      </div>
      {children}
    </div>
  );
};

export default ScratchToReveal;