
import React, { useState, useRef, useMemo } from 'react';
import { CareerNode } from '../types';
import { careerTreeData } from '../data/careerData';

interface CareerTreeProps {
  onSelectNode: (node: CareerNode) => void;
}

interface Point {
  x: number;
  y: number;
}

interface NodePosition extends CareerNode {
  x: number;
  y: number;
  level: number;
  parentId?: string;
}

const CareerTree: React.FC<CareerTreeProps> = ({ onSelectNode }) => {
  const [scale, setScale] = useState(0.7);
  const [offset, setOffset] = useState<Point>({ x: 150, y: window.innerHeight / 2 - 100 });
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [dragStart, setDragStart] = useState<Point>({ x: 0, y: 0 });
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['universal-root', 'tech-eng-root', 'academic-root']));
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  
  const [customPositions, setCustomPositions] = useState<Record<string, Point>>({});
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [nodeDragStart, setNodeDragStart] = useState<Point | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const miniMapRef = useRef<HTMLDivElement>(null);

  const NODE_WIDTH = 240;
  const NODE_HEIGHT = 60;
  const HORIZONTAL_GAP = 340;
  const VERTICAL_UNIT = 110;

  const { nodes, connections, bounds } = useMemo(() => {
    const nodesList: NodePosition[] = [];
    const connectionsList: { from: NodePosition; to: NodePosition; id: string }[] = [];

    const getSubtreeHeightSlots = (node: CareerNode): number => {
      if (!expandedNodes.has(node.id) || !node.children || node.children.length === 0) return 1;
      return node.children.reduce((acc, child) => acc + getSubtreeHeightSlots(child), 0);
    };

    const positionNodes = (node: CareerNode, level: number, x: number, yStart: number, parent?: NodePosition) => {
      const subtreeSlots = getSubtreeHeightSlots(node);
      const subtreePixelHeight = subtreeSlots * VERTICAL_UNIT;
      const y = yStart + subtreePixelHeight / 2 - NODE_HEIGHT / 2;
      
      const pos = customPositions[node.id] || { x, y };
      
      const currentNode: NodePosition = { ...node, x: pos.x, y: pos.y, level, parentId: parent?.id };
      nodesList.push(currentNode);

      if (parent) {
        connectionsList.push({ from: parent, to: currentNode, id: `${parent.id}-${node.id}` });
      }

      if (expandedNodes.has(node.id) && node.children) {
        let currentChildYStart = yStart;
        node.children.forEach((child) => {
          const childSlots = getSubtreeHeightSlots(child);
          positionNodes(child, level + 1, x + HORIZONTAL_GAP, currentChildYStart, currentNode);
          currentChildYStart += childSlots * VERTICAL_UNIT;
        });
      }
    };

    let rootYStart = 0;
    careerTreeData.forEach((root) => {
      const slots = getSubtreeHeightSlots(root);
      positionNodes(root, 0, 0, rootYStart);
      rootYStart += slots * VERTICAL_UNIT + 200;
    });

    const xs = nodesList.map(n => n.x);
    const ys = nodesList.map(n => n.y);
    const bounds = {
      minX: Math.min(...xs) - 400,
      minY: Math.min(...ys) - 400,
      maxX: Math.max(...xs) + NODE_WIDTH + 400,
      maxY: Math.max(...ys) + NODE_HEIGHT + 400
    };

    return { nodes: nodesList, connections: connectionsList, bounds };
  }, [expandedNodes, customPositions]);

  const activeLineage = useMemo(() => {
    const activeNodes = new Set<string>();
    const activeConns = new Set<string>();
    if (!hoveredNodeId) return { activeNodes, activeConns };

    let current = nodes.find(n => n.id === hoveredNodeId);
    while (current) {
      activeNodes.add(current.id);
      const parentId = current.parentId;
      if (parentId) {
        activeConns.add(`${parentId}-${current.id}`);
        current = nodes.find(n => n.id === parentId);
      } else {
        current = undefined;
      }
    }
    return { activeNodes, activeConns };
  }, [hoveredNodeId, nodes]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    
    if (miniMapRef.current?.contains(target)) {
      handleMiniMapNav(e);
      return;
    }

    const nodeEl = target.closest('.node-container');
    if (nodeEl && !isLocked) {
      const nodeId = nodeEl.getAttribute('data-id');
      if (nodeId) {
        setDraggingNodeId(nodeId);
        setNodeDragStart({ x: e.clientX, y: e.clientY });
        return;
      }
    }
    
    setIsDraggingCanvas(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNodeId && nodeDragStart && !isLocked) {
      const dx = (e.clientX - nodeDragStart.x) / scale;
      const dy = (e.clientY - nodeDragStart.y) / scale;
      
      const node = nodes.find(n => n.id === draggingNodeId);
      if (node) {
        const currentPos = customPositions[draggingNodeId] || { x: node.x, y: node.y };
        setCustomPositions(prev => ({
          ...prev,
          [draggingNodeId]: { x: currentPos.x + dx, y: currentPos.y + dy }
        }));
        setNodeDragStart({ x: e.clientX, y: e.clientY });
      }
      return;
    }

    if (!isDraggingCanvas) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => {
    setIsDraggingCanvas(false);
    setDraggingNodeId(null);
    setNodeDragStart(null);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(prev => Math.min(Math.max(prev * delta, 0.05), 4));
  };

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetLayout = () => {
    setCustomPositions({});
    setScale(0.7);
    setOffset({ x: 150, y: window.innerHeight / 2 - 100 });
  };

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const MINI_MAP_WIDTH = 256; 
  const MINI_MAP_HEIGHT = 192;
  
  const worldWidth = bounds.maxX - bounds.minX;
  const worldHeight = bounds.maxY - bounds.minY;
  const miniMapScale = Math.min(MINI_MAP_WIDTH / worldWidth, MINI_MAP_HEIGHT / worldHeight);

  const handleMiniMapNav = (e: React.MouseEvent) => {
    if (!miniMapRef.current) return;
    const rect = miniMapRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const worldX = (mx / miniMapScale) + bounds.minX;
    const worldY = (my / miniMapScale) + bounds.minY;

    setOffset({
      x: -worldX * scale + viewportWidth / 2,
      y: -worldY * scale + viewportHeight / 2
    });
  };

  return (
    <div
      ref={canvasRef}
      className={`relative w-full h-[88vh] overflow-hidden select-none bg-black blueprint-bg ${
        isDraggingCanvas ? 'cursor-grabbing' : draggingNodeId ? 'cursor-move' : 'cursor-grab'
      }`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Background HUD decorations */}
      <div className="absolute top-12 left-12 pointer-events-none z-20">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black tracking-[0.4em] text-orange-500/60 uppercase">CORE_EVOLUTION_MAP</span>
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase">THE_BLUEPRINT</h1>
          <div className="flex gap-4 mt-4">
            <div className="text-[8px] font-bold text-orange-900 border-l-2 border-orange-500/40 pl-3">
              SEQUENCE_ANALYSIS: PASSING<br/>DNA_VERIFICATION: 100%<br/>
              MODE: {isLocked ? 'STATIONARY_LOCKED' : 'FREE_FORM_MOVE'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Canvas Container */}
      <div
        className="absolute transition-transform duration-100 ease-out origin-top-left"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
      >
        <svg className="absolute inset-0 pointer-events-none overflow-visible">
          {connections.map((conn) => {
            const startX = conn.from.x + NODE_WIDTH - 20;
            const startY = conn.from.y + 30;
            const endX = conn.to.x;
            const endY = conn.to.y + 30;
            const midX = startX + (endX - startX) / 2;
            const isActive = activeLineage.activeConns.has(conn.id);
            const pathData = `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;

            return (
              <g key={conn.id}>
                <path
                  d={pathData}
                  stroke={isActive ? "#f97316" : "rgba(255, 255, 255, 0.18)"}
                  strokeWidth={isActive ? "4" : "1.8"}
                  fill="none"
                  className={isActive ? "active-path" : ""}
                />
                {isActive && <circle cx={endX} cy={endY} r="4" fill="#f97316" />}
              </g>
            );
          })}
        </svg>

        {nodes.map(node => {
          const isActive = activeLineage.activeNodes.has(node.id);
          const isLeaf = node.type === 'leaf';
          const isExpanded = expandedNodes.has(node.id);
          const isRoot = node.id === 'universal-root';
          const isCurrentlyDragging = draggingNodeId === node.id;
          
          return (
            <div
              key={node.id}
              data-id={node.id}
              className={`absolute node-container group transition-all duration-300 ${
                isActive ? 'z-30' : 'z-10'
              } ${isCurrentlyDragging ? 'opacity-80 scale-105 duration-0' : ''}`}
              style={{ left: node.x, top: node.y }}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
            >
              <div className="flex items-center">
                <div
                  onClick={() => {
                    if (draggingNodeId) return;
                    if (!isLeaf) toggleNode(node.id);
                    else onSelectNode(node);
                  }}
                  className={`relative flex items-center min-w-[210px] h-[60px] cursor-pointer transition-all duration-300 border shadow-2xl
                    ${isActive 
                      ? 'bg-orange-600 border-orange-600 shadow-orange-950 scale-105' 
                      : isRoot 
                        ? 'bg-white/5 border-orange-500/50 backdrop-blur-md'
                        : 'bg-slate-900/80 border-white/10 hover:border-orange-500/50 backdrop-blur-sm'
                    }
                  `}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${isActive ? 'bg-white' : 'bg-orange-600'}`} />
                  <div className="pl-6 pr-8">
                    <h3 className={`font-black text-[11px] uppercase tracking-widest whitespace-nowrap transition-colors
                      ${isActive ? 'text-white' : 'text-slate-100'}
                    `}>
                      {node.label}
                    </h3>
                  </div>

                  {!isLeaf && (
                    <div className="absolute right-3 flex gap-1">
                      <div className={`w-1 h-1 rounded-full ${isExpanded ? 'bg-orange-400' : 'bg-white/20'}`} />
                      <div className={`w-1 h-1 rounded-full ${isExpanded ? 'bg-orange-400' : 'bg-white/20'}`} />
                    </div>
                  )}

                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-orange-500/60" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-orange-500/60" />
                </div>

                {node.image && (
                  <div className="ml-5 transition-transform duration-500 group-hover:translate-x-2">
                    <div className="relative w-28 h-20 overflow-hidden" style={{ clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)' }}>
                      <img src={node.image} alt="" className={`w-full h-full object-cover transition-all duration-700 ${isActive ? 'opacity-100 saturate-150' : 'opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-80'}`} />
                      <div className="absolute inset-0 border border-orange-500/30 pointer-events-none" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation HUD - Standardized Column Spacing */}
      {/* Distance from top AI bot (top-24) to this panel is fixed at top-48 (192px total from top) */}
      <div className="fixed top-44 right-12 z-50 flex flex-col gap-6 items-center">
        {/* The gap above is the "fixed distance" from AI Bot (approx 80px) */}
        
        {/* Unified Control Group */}
        <div className="flex flex-col gap-2">
          {/* 1. Zoom In */}
          <button 
            onClick={() => setScale(s => Math.min(s + 0.2, 4))} 
            className="w-12 h-12 bg-slate-900 border border-orange-500/30 rounded-none shadow-2xl flex items-center justify-center hover:bg-orange-600 transition-all text-orange-500 hover:text-white font-bold" 
            title="Zoom In"
          >+</button>
          
          {/* 2. Zoom Out - Short distance */}
          <button 
            onClick={() => setScale(s => Math.max(s - 0.2, 0.05))} 
            className="w-12 h-12 bg-slate-900 border border-orange-500/30 rounded-none shadow-2xl flex items-center justify-center hover:bg-orange-600 transition-all text-orange-500 hover:text-white font-bold" 
            title="Zoom Out"
          >−</button>
          
          {/* 3. Reset Home - Short distance */}
          <button 
            onClick={resetLayout} 
            className="w-12 h-12 bg-slate-900 border border-orange-500/30 rounded-none shadow-2xl flex items-center justify-center hover:bg-orange-600 transition-all text-orange-500 hover:text-white" 
            title="Reset View"
          >⌂</button>
          
          {/* 4. Lock Button - Short distance */}
          <button 
            onClick={() => setIsLocked(!isLocked)} 
            className={`w-12 h-12 border shadow-2xl flex items-center justify-center transition-all ${isLocked ? 'bg-orange-600 border-orange-600 text-white' : 'bg-slate-900 border-orange-500/30 text-orange-500 hover:bg-orange-600 hover:text-white'}`} 
            title={isLocked ? "Unlock Arrangement" : "Lock Arrangement"}
          >
            {isLocked ? '🔒' : '🔓'}
          </button>
        </div>
      </div>

      {/* Mini-map (The "Mirror") - Positioned at most bottom above footer */}
      <div 
        ref={miniMapRef}
        className="fixed bottom-4 right-12 w-64 h-48 bg-black/90 border border-white/20 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-crosshair group/minimap ring-1 ring-orange-500/20 active:ring-orange-500/50 transition-all z-50"
        onMouseDown={(e) => {
          e.stopPropagation();
          handleMiniMapNav(e);
        }}
      >
        <div className="absolute top-3 left-4 text-[8px] font-black text-orange-500 uppercase tracking-[0.2em] pointer-events-none z-10">
          SYSTEM_SCAN_MAP
        </div>
        <div className="absolute origin-top-left pointer-events-none transition-all duration-300" style={{ transform: `scale(${miniMapScale}) translate(${-bounds.minX}px, ${-bounds.minY}px)` }}>
          {connections.map(c => <line key={c.id} x1={c.from.x + NODE_WIDTH/2} y1={c.from.y + NODE_HEIGHT/2} x2={c.to.x + NODE_WIDTH/2} y2={c.to.y + NODE_HEIGHT/2} stroke="rgba(249, 115, 22, 0.4)" strokeWidth="30" />)}
          {nodes.map(n => <rect key={n.id} x={n.x} y={n.y} width={NODE_WIDTH} height={NODE_HEIGHT} fill={activeLineage.activeNodes.has(n.id) ? "#f97316" : "rgba(255, 255, 255, 0.2)"} />)}
          <rect x={-offset.x / scale} y={-offset.y / scale} width={viewportWidth / scale} height={viewportHeight / scale} fill="rgba(249, 115, 22, 0.05)" stroke="#f97316" strokeWidth="40" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-2 border-r-2 border-orange-600/60" />
          <div className="absolute -top-1 -left-1 w-5 h-5 border-t-2 border-l-2 border-orange-600/60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
        </div>
      </div>
    </div>
  );
};

export default CareerTree;