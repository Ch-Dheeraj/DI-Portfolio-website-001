import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { domainNodes, domainConnections } from '../../data/work.js';
import { FadeIn } from '../animation/FadeIn.jsx';
import { BlurReveal } from '../animation/BlurReveal.jsx';

export function DomainConstellation() {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [expandedNode, setExpandedNode] = useState(null);
  const svgRef = useRef(null);

  const isConnectedToHovered = (nodeId) => {
    if (!hoveredNode) return false;
    return domainConnections.some(
      ([a, b]) => (a === hoveredNode && b === nodeId) || (b === hoveredNode && a === nodeId)
    );
  };

  const isActiveConnection = (a, b) => {
    if (!hoveredNode) return false;
    return (
      (a === hoveredNode || b === hoveredNode) ||
      (expandedNode && (a === expandedNode || b === expandedNode))
    );
  };

  return (
    <div className="domains-section" id="domains">
      <div className="container">
        <FadeIn delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Domains</span>
          </div>
        </FadeIn>

        <BlurReveal delay={0.1}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--sp-4)' }}>
            The constellation.
          </h2>
        </BlurReveal>

        <FadeIn delay={0.2}>
          <p className="body-text" style={{ maxWidth: 480, marginBottom: 'var(--sp-10)' }}>
            Hover a domain to see connections. Click to explore.
          </p>
        </FadeIn>

        {/* SVG Constellation */}
        <div
          className="constellation-wrapper"
          style={{ position: 'relative', width: '100%', minHeight: 520 }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            style={{ width: '100%', height: '100%', minHeight: 520, overflow: 'visible' }}
            aria-label="Domain constellation — interactive graph of Chava Dheeraj's domains"
          >
            {/* Connection lines */}
            {domainConnections.map(([a, b], i) => {
              const nodeA = domainNodes.find(n => n.id === a);
              const nodeB = domainNodes.find(n => n.id === b);
              if (!nodeA || !nodeB) return null;
              const active = isActiveConnection(a, b);

              return (
                <motion.line
                  key={`${a}-${b}`}
                  x1={nodeA.x}
                  y1={nodeA.y}
                  x2={nodeB.x}
                  y2={nodeB.y}
                  className={`constellation-line ${active ? 'active' : ''}`}
                  animate={{
                    stroke: active ? '#E2A23C' : '#454C56',
                    opacity: active ? 0.65 : 0.18,
                    strokeWidth: active ? 0.6 : 0.3,
                  }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                />
              );
            })}

            {/* Nodes */}
            {domainNodes.map((node) => {
              const isHov = hoveredNode === node.id;
              const isExp = expandedNode === node.id;
              const isConnected = isConnectedToHovered(node.id);

              return (
                <g
                  key={node.id}
                  className="constellation-node"
                  style={{ cursor: 'none' }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setExpandedNode(expandedNode === node.id ? null : node.id)}
                  role="button"
                  aria-label={`${node.label}: ${node.desc}`}
                  aria-expanded={isExp}
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && setExpandedNode(expandedNode === node.id ? null : node.id)}
                >
                  {/* Outer ring — halo on hover */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    animate={{
                      r: isHov || isExp ? 7.5 : 5,
                      fill: isHov || isExp ? 'rgba(226,162,60,0.12)' : 'transparent',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  />

                  {/* Core circle */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    animate={{
                      r: isHov || isExp ? 4.5 : isConnected ? 3.5 : 3,
                      fill: isExp ? 'var(--accent-gold)' : isHov ? 'var(--black)' : '#454C56',
                      opacity: 1,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  />

                  {/* Label */}
                  <motion.text
                    x={node.x}
                    y={node.y + 8.5}
                    textAnchor="middle"
                    fontSize="3.2"
                    fontWeight="600"
                    letterSpacing="0.06em"
                    fontFamily="Inter, sans-serif"
                    animate={{
                      fill: isHov || isExp ? 'var(--black)' : 'var(--steel-gray)',
                      fontSize: isHov || isExp ? '3.5' : '3.2',
                    }}
                    transition={{ duration: 0.25 }}
                    style={{ textTransform: 'uppercase', userSelect: 'none' }}
                  >
                    {node.label}
                  </motion.text>
                </g>
              );
            })}
          </svg>

          {/* Expanded panel — rendered as overlay */}
          <AnimatePresence>
            {expandedNode && (() => {
              const node = domainNodes.find(n => n.id === expandedNode);
              if (!node) return null;
              return (
                <motion.div
                  key={expandedNode}
                  className="node-expand-panel"
                  initial={{ opacity: 0, scale: 0.93, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  style={{
                    position: 'absolute',
                    top: `${node.y}%`,
                    left: `${Math.min(node.x + 8, 60)}%`,
                    zIndex: 20,
                  }}
                >
                  <h4 className="heading-sub" style={{ fontSize: 20, marginBottom: 'var(--sp-3)' }}>
                    {node.label}
                  </h4>
                  <p className="body-text" style={{ fontSize: 14 }}>{node.desc}</p>
                  <button
                    onClick={() => setExpandedNode(null)}
                    style={{
                      marginTop: 'var(--sp-4)',
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-gold)',
                      background: 'none',
                      border: 'none',
                      cursor: 'none',
                      padding: 0,
                    }}
                    aria-label="Close domain detail"
                  >
                    Close ✕
                  </button>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
