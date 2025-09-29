"use client";

import React, { useRef, useEffect, useState } from 'react';
import { cn } from "@/lib/utils";

interface ScratchToRevealProps {
  children: React.ReactNode;
  className?: string;
  coverImageUrl?: string;
  coverColor?: string;
  scratchRadius?: number;
  revealPercentage?: number;
  onRevealed?: () => void;
  backgroundImageUrl?: string; // Adicionando a propriedade para a imagem de fundo
}

const ScratchToReveal: React.FC<ScratchToRevealProps> = ({
  children,
  className,
  coverImageUrl,
  coverColor = "#a0a0a0",
  scratchRadius = 40,
  revealPercentage = 50,
  onRevealed,
  backgroundImageUrl, // Usando a nova propriedade
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });
    const container = containerRef.current;

    if (!canvas || !context || !container) return;

    const drawCover = (width: number, height: number) => {
      if (coverImageUrl) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = coverImageUrl;
        img.onload = () => {
          context.drawImage(img, 0, 0, width, height);
          context.globalCompositeOperation = 'destination-out';
        };
      } else {
        const gradient = context.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#c0c0c0'); 
        gradient.addColorStop(0.3, '#a9a9a9'); 
        gradient.addColorStop(0.6, '#d3d3d3'); 
        gradient.addColorStop(1, '#c0c0c0'); 
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        context.globalCompositeOperation = 'destination-out';
      }
    };

    const resizeCanvas = () => {
      const { width, height } = container.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      drawCover(width, height);
    };

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(container);
    
    resizeCanvas();

    return () => observer.disconnect();

  }, [coverColor, coverImageUrl]);

  const getScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return 0;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return 0;

    try {
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;

      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) {
          transparentPixels++;
        }
      }
      return (transparentPixels / (canvas.width * canvas.height)) * 100;
    } catch (e) {
      console.error("Could not get image data from canvas:", e);
      return 0;
    }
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
    e.preventDefault();
    
    const pos = getEventPosition(e);
    if (!pos) return;

    const context = canvasRef.current?.getContext('2d');
    if (!context) return;
    
    context.beginPath();
    context.arc(pos.x, pos.y, scratchRadius, 0, Math.PI * 2, true);
    context.fill();
  };

  return (
    <div 
      ref={containerRef} 
      className={cn("relative inline-block cursor-grab active:cursor-grabbing", className)}
      style={backgroundImageUrl ? { 
        backgroundImage: `url(${backgroundImageUrl})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      <div 
        className={cn(
          "absolute top-0 left-0 w-full h-full transition-opacity duration-1000",
          isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onMouseMove={(e) => draw(e.nativeEvent)}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={(e) => draw(e.nativeEvent)}
        />
      </div>
      <div className={cn(isRevealed ? "opacity-100" : "opacity-0")}>
        {children}
      </div>
    </div>
  );
};

export default ScratchToReveal;
