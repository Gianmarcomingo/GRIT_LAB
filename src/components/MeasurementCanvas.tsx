import React, { useEffect, useRef, useState } from 'react';
import {
  DetectedObject,
  Point,
  clampNorm,
  orderedA4ForDisplay,
  polygonCentroid,
} from '../lib/geometry';

interface MeasurementCanvasProps {
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  maskBufWidth: number;
  maskBufHeight: number;
  a4Corners: Point[];
  objects: DetectedObject[];
  useRefinedMask: boolean;
  editingA4: boolean;
  activeObjectId: string | null;
  onSelectObject: (id: string | null) => void;
  onUpdateA4Corner: (index: number, point: Point) => void;
  onAddA4Point: (point: Point) => void;
  onUpdateObjectVertex: (objectId: string, vertexIndex: number, point: Point) => void;
  onFinishObjectVertexDrag: (objectId: string) => void;
}

type DragTarget =
  | { kind: 'a4'; index: number }
  | { kind: 'vertex'; objectId: string; index: number }
  | null;

export default function MeasurementCanvas({
  imageUrl,
  imageWidth,
  imageHeight,
  maskBufWidth,
  maskBufHeight,
  a4Corners,
  objects,
  useRefinedMask,
  editingA4,
  activeObjectId,
  onSelectObject,
  onUpdateA4Corner,
  onAddA4Point,
  onUpdateObjectVertex,
  onFinishObjectVertexDrag,
}: MeasurementCanvasProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dragTarget, setDragTarget] = useState<DragTarget>(null);

  const safeW = Math.max(1, imageWidth);
  const safeH = Math.max(1, imageHeight);
  const scale = Math.max(safeW, safeH) / 1000;

  // Draw ALL object foreground masks onto ONE lightweight canvas (< 1ms on mobile, zero SVG <image> tags!)
  useEffect(() => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bw = Math.max(1, maskBufWidth);
    const bh = Math.max(1, maskBufHeight);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    ctx.clearRect(0, 0, bw, bh);

    if (!useRefinedMask) return;

    ctx.fillStyle = 'rgba(255, 118, 38, 0.42)';
    for (const item of objects) {
      if (!item.selected || !item.maskCache) continue;
      if (dragTarget?.kind === 'vertex' && dragTarget.objectId === item.id) continue;
      const bc = item.maskCache.bufCoords;
      for (let i = 0; i < bc.length; i += 3) {
        const s = bc[i + 2];
        ctx.fillRect(bc[i], bc[i + 1], s, s);
      }
    }
  }, [objects, useRefinedMask, maskBufWidth, maskBufHeight, dragTarget]);

  const toPx = (p: Point) => ({
    x: (p.x / 1000) * safeW,
    y: (p.y / 1000) * safeH,
  });

  const clientToNorm = (clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: clampNorm(((clientX - rect.left) / rect.width) * 1000),
      y: clampNorm(((clientY - rect.top) / rect.height) * 1000),
    };
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragTarget) return;
    if (editingA4 && a4Corners.length < 4) {
      const pt = clientToNorm(e.clientX, e.clientY);
      if (pt) onAddA4Point(pt);
      return;
    }
    if (activeObjectId) onSelectObject(null);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragTarget) return;
    const pt = clientToNorm(e.clientX, e.clientY);
    if (!pt) return;
    if (dragTarget.kind === 'a4') {
      onUpdateA4Corner(dragTarget.index, pt);
    } else {
      onUpdateObjectVertex(dragTarget.objectId, dragTarget.index, pt);
    }
  };

  const handlePointerUp = () => {
    if (!dragTarget) return;
    if (dragTarget.kind === 'vertex') {
      onFinishObjectVertexDrag(dragTarget.objectId);
    }
    setDragTarget(null);
  };

  const displayA4 = a4Corners.length === 4 ? orderedA4ForDisplay(a4Corners, safeW, safeH) : a4Corners;
  const a4PtsStr = displayA4.map((p) => `${(p.x / 1000) * safeW},${(p.y / 1000) * safeH}`).join(' ');
  const a4Center = displayA4.length >= 3 ? toPx(polygonCentroid(displayA4)) : null;

  const strokeW = Math.max(2, scale * 2.2);
  const handleR = Math.max(7, scale * 9);
  const badgeR = Math.max(12, scale * 13.5);
  const fontSize = Math.max(12, scale * 13);

  return (
    /* Normal vertical scrolling enabled everywhere on the photo! */
    <div
      className="relative w-full overflow-hidden rounded-[9px] bg-[#111] select-none"
      style={{ marginTop: 16, touchAction: dragTarget ? 'none' : 'pan-y pinch-zoom' }}
    >
      <img
        src={imageUrl}
        alt="Fotografia da analizzare"
        className="block w-full h-auto pointer-events-none"
        draggable={false}
      />

      {/* Single ultra-lightweight overlay canvas for ALL refined masks */}
      <canvas
        ref={maskCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <svg
        ref={svgRef}
        viewBox={`0 0 ${safeW} ${safeH}`}
        className={`absolute inset-0 w-full h-full ${
          editingA4 && a4Corners.length < 4 ? 'cursor-crosshair' : ''
        }`}
        style={{ touchAction: dragTarget ? 'none' : 'pan-y pinch-zoom' }}
        onPointerDown={handleSvgPointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* A4 Reference Sheet Contour */}
        {displayA4.length >= 2 && (
          <g>
            {displayA4.length >= 3 ? (
              <polygon
                points={a4PtsStr}
                fill={editingA4 ? 'rgba(99,197,138,0.22)' : 'rgba(99,197,138,0.12)'}
                stroke="#63c58a"
                strokeWidth={editingA4 ? strokeW * 1.3 : strokeW}
                strokeDasharray={editingA4 ? undefined : `${strokeW * 3} ${strokeW * 2}`}
                pointerEvents="none"
              />
            ) : (
              <polyline
                points={a4PtsStr}
                fill="none"
                stroke="#63c58a"
                strokeWidth={strokeW}
                pointerEvents="none"
              />
            )}

            {a4Center && (
              <g pointerEvents="none">
                <rect
                  x={a4Center.x - badgeR * 1.35}
                  y={a4Center.y - badgeR * 0.8}
                  width={badgeR * 2.7}
                  height={badgeR * 1.6}
                  rx={4 * scale}
                  fill="rgba(23,25,28,0.88)"
                  stroke="#63c58a"
                  strokeWidth={Math.max(1.2, scale * 1.4)}
                />
                <text
                  x={a4Center.x}
                  y={a4Center.y}
                  fill="#63c58a"
                  fontSize={fontSize * 0.9}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  A4
                </text>
              </g>
            )}

            {editingA4 &&
              a4Corners.map((pt, idx) => {
                const c = toPx(pt);
                return (
                  <g key={`a4-${idx}`}>
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={handleR * 2.0}
                      fill="transparent"
                      style={{ touchAction: 'none', cursor: 'grab' }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        (e.currentTarget as Element).setPointerCapture(e.pointerId);
                        setDragTarget({ kind: 'a4', index: idx });
                      }}
                    />
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={handleR}
                      fill="#17191c"
                      stroke="#63c58a"
                      strokeWidth={Math.max(2, scale * 2.4)}
                      pointerEvents="none"
                    />
                  </g>
                );
              })}
          </g>
        )}

        {/* Detected Objects */}
        {objects.map((item, idx) => {
          const isActive = activeObjectId === item.id;
          const ptsStr = item.points
            .map((p) => `${(p.x / 1000) * safeW},${(p.y / 1000) * safeH}`)
            .join(' ');
          const c = toPx(polygonCentroid(item.points));
          const cx = Math.max(badgeR + 2, Math.min(safeW - badgeR - 2, c.x));
          const cy = Math.max(badgeR + 2, Math.min(safeH - badgeR - 2, c.y));
          const hasMask = useRefinedMask && Boolean(item.maskCache) && item.selected;

          return (
            <g key={item.id}>
              <polygon
                points={ptsStr}
                fill={
                  !item.selected
                    ? 'rgba(167,171,177,0.08)'
                    : hasMask
                    ? 'transparent'
                    : 'rgba(255,118,38,0.18)'
                }
                stroke={!item.selected ? '#7a8088' : '#ff7626'}
                strokeWidth={isActive ? strokeW * 1.4 : strokeW}
                strokeDasharray={
                  hasMask && !isActive ? `${strokeW * 2} ${strokeW * 1.5}` : undefined
                }
                strokeLinejoin="round"
                pointerEvents="none"
              />

              {/* Tap badge to toggle vertex editing without blocking photo scroll! */}
              <g
                className="cursor-pointer"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  onSelectObject(isActive ? null : item.id);
                }}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={badgeR * 1.4}
                  fill="transparent"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={badgeR}
                  fill={isActive ? '#ff7626' : '#17191c'}
                  stroke={!item.selected ? '#7a8088' : '#ff7626'}
                  strokeWidth={Math.max(1.5, scale * 1.8)}
                />
                <text
                  x={cx}
                  y={cy}
                  fill={isActive ? '#17191c' : !item.selected ? '#a7abb1' : '#ff7626'}
                  fontSize={fontSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {idx + 1}
                </text>
              </g>

              {isActive &&
                !editingA4 &&
                item.points.map((pt, vIdx) => {
                  const vp = toPx(pt);
                  return (
                    <g key={`${item.id}-v-${vIdx}`}>
                      <circle
                        cx={vp.x}
                        cy={vp.y}
                        r={handleR * 1.8}
                        fill="transparent"
                        style={{ touchAction: 'none', cursor: 'grab' }}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          (e.currentTarget as Element).setPointerCapture(e.pointerId);
                          setDragTarget({ kind: 'vertex', objectId: item.id, index: vIdx });
                        }}
                      />
                      <circle
                        cx={vp.x}
                        cy={vp.y}
                        r={handleR * 0.72}
                        fill="#17191c"
                        stroke="#ff7626"
                        strokeWidth={Math.max(1.6, scale * 2)}
                        pointerEvents="none"
                      />
                    </g>
                  );
                })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
