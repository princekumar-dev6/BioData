'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, RotateCw, Check, X, Move } from 'lucide-react';

const FRAME_W = 270;
const FRAME_H = 324; // 5:6 portrait ratio matching Page 1 profile frame & clean gallery look
const EXPORT_W = 750;
const EXPORT_H = 900;

export default function PhotoCropModal({ imageSrc, onCancel, onConfirm, photoShape = 'rounded' }) {
  const [imgObj, setImgObj] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.onload = () => {
      setImgObj(img);
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const drawToCanvas = useCallback(
    (canvas, width, height, scaleFactor = 1) => {
      if (!canvas || !imgObj) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      const isRotated = rotation % 180 !== 0;
      const naturalW = isRotated ? imgObj.height : imgObj.width;
      const naturalH = isRotated ? imgObj.width : imgObj.height;

      // Cover-fit base scale
      const baseScale = Math.max(width / naturalW, height / naturalH);
      const drawScale = baseScale * zoom;

      ctx.save();
      ctx.translate(width / 2 + offset.x * scaleFactor, height / 2 + offset.y * scaleFactor);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(drawScale, drawScale);
      ctx.drawImage(imgObj, -imgObj.width / 2, -imgObj.height / 2);
      ctx.restore();
    },
    [imgObj, zoom, rotation, offset]
  );

  useEffect(() => {
    drawToCanvas(canvasRef.current, FRAME_W, FRAME_H, 1);
  }, [drawToCanvas]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = rect.width > 0 ? FRAME_W / rect.width : 1;
    const dx = (e.clientX - dragStartRef.current.x) * ratio;
    const dy = (e.clientY - dragStartRef.current.y) * ratio;
    setOffset({
      x: dragStartRef.current.ox + dx,
      y: dragStartRef.current.oy + dy,
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleSaveCropped = () => {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = EXPORT_W;
    exportCanvas.height = EXPORT_H;
    drawToCanvas(exportCanvas, EXPORT_W, EXPORT_H, EXPORT_W / FRAME_W);
    const dataUrl = exportCanvas.toDataURL('image/jpeg', 0.88);
    onConfirm(dataUrl);
  };

  const handleUseOriginal = () => {
    if (!imgObj) return;
    const maxDim = 1200;
    let { width, height } = imgObj;
    if (width > maxDim || height > maxDim) {
      if (width > height) {
        height = (height / width) * maxDim;
        width = maxDim;
      } else {
        width = (width / height) * maxDim;
        height = maxDim;
      }
    }
    const c = document.createElement('canvas');
    c.width = Math.round(width);
    c.height = Math.round(height);
    c.getContext('2d').drawImage(imgObj, 0, 0, c.width, c.height);
    onConfirm(c.toDataURL('image/jpeg', 0.86));
  };

  if (!imageSrc) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Crop and Zoom Photo"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-purple-100 max-w-md w-full max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b flex items-center justify-between gradient-primary text-white shrink-0">
          <div>
            <h3 className="font-bold text-sm sm:text-base">Crop &amp; Position Photo</h3>
            <p className="text-[11px] text-white/80">Drag to center your face · Use slider to zoom</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close crop dialog"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 sm:p-5 flex flex-col items-center gap-3.5 sm:gap-4 overflow-y-auto">
          {/* Interactive Canvas */}
          <div
            className="relative select-none touch-none rounded-xl overflow-hidden shadow-inner border-2 border-purple-300 bg-slate-100 cursor-grab active:cursor-grabbing w-full max-w-[270px]"
            style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <canvas
              ref={canvasRef}
              width={FRAME_W}
              height={FRAME_H}
              className="block w-full h-full"
            />
            {/* Subtle circular/rounded face-frame guide */}
            {photoShape === 'circle' && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div
                  className="rounded-full border-2 border-dashed border-white/85 w-[88%] aspect-square"
                  style={{ boxShadow: '0 0 0 999px rgba(0,0,0,0.22)' }}
                />
              </div>
            )}
            <div className="pointer-events-none absolute bottom-2 right-2 bg-black/55 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
              <Move size={10} /> Drag to adjust
            </div>
          </div>

          {/* Zoom + Rotate Controls */}
          <div className="w-full space-y-3">
            <div className="flex items-center gap-3">
              <ZoomOut size={16} className="text-muted-foreground shrink-0" />
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                aria-label="Zoom photo"
                className="w-full accent-purple-600 cursor-pointer"
              />
              <ZoomIn size={16} className="text-muted-foreground shrink-0" />
              <span className="text-xs font-medium text-muted-foreground w-10 text-right">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="text-xs"
              >
                <RotateCw size={13} className="mr-1" /> Rotate 90°
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setZoom(1);
                  setRotation(0);
                  setOffset({ x: 0, y: 0 });
                }}
                className="text-xs text-muted-foreground"
              >
                Reset Position
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full flex flex-col sm:flex-row gap-2 pt-2 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleUseOriginal}
              className="flex-1 text-xs"
            >
              Use Full Photo
            </Button>
            <Button
              type="button"
              onClick={handleSaveCropped}
              className="flex-1 text-xs font-semibold text-white gradient-primary hover:opacity-90"
            >
              <Check size={14} className="mr-1" /> Save Cropped Photo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
