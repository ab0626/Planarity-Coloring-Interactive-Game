import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';
import { Graph, Node, Edge } from '../lib/graph';
import { useGame } from '../context/GameContext';

interface GraphVisualizationProps {
  graph: Graph;
  width?: number;
  height?: number;
  interactive?: boolean;
  showColors?: boolean;
  onNodeClick?: (nodeId: string) => void;
  onNodeDrag?: (nodeId: string, x: number, y: number) => void;
  selectedNode?: string | null;
  selectedColor?: number | null;
}

const GraphVisualization: React.FC<GraphVisualizationProps> = ({
  graph,
  width = 800,
  height = 600,
  interactive = true,
  showColors = false,
  onNodeClick,
  onNodeDrag,
  selectedNode,
  selectedColor,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragNode, setDragNode] = useState<Node | null>(null);
  const { state } = useGame();

  const colorPalette = [
    '#3B82F6', // blue
    '#EF4444', // red
    '#10B981', // green
    '#F59E0B', // yellow
    '#8B5CF6', // purple
    '#06B6D4', // cyan
    '#F97316', // orange
    '#EC4899', // pink
  ];

  useEffect(() => {
    if (!svgRef.current || !graph.nodes.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Create zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        svg.select('.graph-group').attr('transform', event.transform);
      });

    svg.call(zoom as any);

    // Create main group for the graph
    const graphGroup = svg.append('g').attr('class', 'graph-group');

    // Create force simulation
    const simulation = d3.forceSimulation(graph.nodes)
      .force('link', d3.forceLink(graph.edges).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(30));

    // Create edges
    const edges = graphGroup.append('g')
      .attr('class', 'edges')
      .selectAll('line')
      .data(graph.edges)
      .enter()
      .append('line')
      .attr('class', 'edge')
      .style('stroke', '#64748b')
      .style('stroke-width', 2)
      .style('stroke-opacity', 0.6);

    // Create nodes
    const nodes = graphGroup.append('g')
      .attr('class', 'nodes')
      .selectAll('g')
      .data(graph.nodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .style('cursor', interactive ? 'pointer' : 'default');

    // Add circles to nodes
    nodes.append('circle')
      .attr('r', 20)
      .style('fill', (d: Node) => {
        if (showColors && d.color !== undefined) {
          return colorPalette[d.color % colorPalette.length];
        }
        if (selectedNode === d.id) {
          return '#3B82F6';
        }
        return '#475569';
      })
      .style('stroke', (d: Node) => {
        if (selectedNode === d.id) {
          return '#1D4ED8';
        }
        if (showColors && d.color !== undefined) {
          return '#1E293B';
        }
        return '#64748b';
      })
      .style('stroke-width', (d: Node) => selectedNode === d.id ? 3 : 2)
      .style('transition', 'all 0.2s ease');

    // Add labels to nodes
    nodes.append('text')
      .text((d: Node) => d.id.replace('node-', '').replace('k5-', '').replace('k33-', '').replace('planar-', ''))
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .style('fill', '#FFFFFF')
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .style('pointer-events', 'none');

    // Add interaction handlers
    if (interactive) {
      nodes
        .on('click', (event, d: Node) => {
          if (onNodeClick) {
            onNodeClick(d.id);
          }
        })
        .on('mouseover', function(event, d: Node) {
          d3.select(this).select('circle')
            .style('stroke-width', 4)
            .style('stroke', '#06B6D4');
        })
        .on('mouseout', function(event, d: Node) {
          d3.select(this).select('circle')
            .style('stroke-width', selectedNode === d.id ? 3 : 2)
            .style('stroke', selectedNode === d.id ? '#1D4ED8' : '#64748b');
        });

      // Add drag behavior
      nodes.call(d3.drag<any, Node>()
        .on('start', (event, d) => {
          if (!simulation.alphaTarget()) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
          setDragNode(d);
        })
        .on('drag', (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
          if (onNodeDrag) {
            onNodeDrag(d.id, event.x, event.y);
          }
        })
        .on('end', (event, d) => {
          if (!simulation.alphaTarget()) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
          setDragNode(null);
        }) as any);
    }

    // Update positions on simulation tick
    simulation.on('tick', () => {
      edges
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      nodes.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, [graph, width, height, interactive, showColors, selectedNode, selectedColor, onNodeClick, onNodeDrag]);

  // Update node colors when user coloring changes
  useEffect(() => {
    if (!svgRef.current || !showColors) return;

    const svg = d3.select(svgRef.current);
    const nodes = svg.selectAll('.node');

    nodes.select('circle').style('fill', (d: any) => {
      const userColor = state.userColoring.get(d.id);
      if (userColor !== undefined) {
        return colorPalette[userColor % colorPalette.length];
      }
      return '#475569';
    });
  }, [state.userColoring, showColors]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="graph-container"
      style={{ width, height }}
    >
      <svg
        ref={svgRef}
        width={width}
        height={height}
        style={{ background: 'transparent' }}
      />
      
      {/* Color palette for coloring mode */}
      {showColors && (
        <div className="absolute top-4 right-4 flex flex-wrap gap-2 max-w-32">
          {colorPalette.map((color, index) => (
            <button
              key={index}
              onClick={() => {
                if (selectedNode && selectedColor !== null) {
                  const newColoring = new Map(state.userColoring);
                  newColoring.set(selectedNode, selectedColor);
                  // Update coloring logic would go here
                }
              }}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                selectedColor === index ? 'border-white scale-110' : 'border-gray-600'
              }`}
              style={{ backgroundColor: color }}
              title={`Color ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Instructions */}
      {interactive && (
        <div className="absolute bottom-4 left-4 bg-surface border border-border rounded-lg p-3 text-sm">
          <div className="text-text-secondary">
            {showColors ? (
              <>
                <div>• Click a node to select it</div>
                <div>• Click a color to apply it</div>
                <div>• Drag nodes to rearrange</div>
              </>
            ) : (
              <>
                <div>• Drag nodes to rearrange</div>
                <div>• Scroll to zoom</div>
                <div>• Click nodes to interact</div>
              </>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GraphVisualization; 