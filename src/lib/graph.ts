export interface Node {
  id: string;
  x: number;
  y: number;
  color?: number;
  degree: number;
}

export interface Edge {
  source: string;
  target: string;
  id: string;
}

export interface Graph {
  nodes: Node[];
  edges: Edge[];
  directed: boolean;
}

export class GraphTheory {
  // Planarity Testing using Kuratowski's Theorem
  static isPlanar(graph: Graph): boolean {
    // Check for K5 and K3,3 subgraphs
    if (this.containsK5(graph) || this.containsK33(graph)) {
      return false;
    }
    
    // Check Euler's formula: V - E + F = 2 for planar graphs
    const V = graph.nodes.length;
    const E = graph.edges.length;
    
    // For a simple planar graph: E ≤ 3V - 6
    if (E > 3 * V - 6) {
      return false;
    }
    
    return true;
  }

  private static containsK5(graph: Graph): boolean {
    // Check for complete graph K5 (5 vertices, each connected to all others)
    const nodeIds = graph.nodes.map(n => n.id);
    
    for (let i = 0; i < nodeIds.length - 4; i++) {
      for (let j = i + 1; j < nodeIds.length - 3; j++) {
        for (let k = j + 1; k < nodeIds.length - 2; k++) {
          for (let l = k + 1; l < nodeIds.length - 1; l++) {
            for (let m = l + 1; m < nodeIds.length; m++) {
              const vertices = [nodeIds[i], nodeIds[j], nodeIds[k], nodeIds[l], nodeIds[m]];
              if (this.isCompleteSubgraph(graph, vertices)) {
                return true;
              }
            }
          }
        }
      }
    }
    return false;
  }

  private static containsK33(graph: Graph): boolean {
    // Check for complete bipartite graph K3,3
    const nodeIds = graph.nodes.map(n => n.id);
    
    for (let i = 0; i < nodeIds.length - 5; i++) {
      for (let j = i + 1; j < nodeIds.length - 4; j++) {
        for (let k = j + 1; k < nodeIds.length - 3; k++) {
          for (let l = k + 1; l < nodeIds.length - 2; l++) {
            for (let m = l + 1; m < nodeIds.length - 1; m++) {
              for (let n = m + 1; n < nodeIds.length; n++) {
                const partition1 = [nodeIds[i], nodeIds[j], nodeIds[k]];
                const partition2 = [nodeIds[l], nodeIds[m], nodeIds[n]];
                if (this.isCompleteBipartite(graph, partition1, partition2)) {
                  return true;
                }
              }
            }
          }
        }
      }
    }
    return false;
  }

  private static isCompleteSubgraph(graph: Graph, vertices: string[]): boolean {
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        if (!this.hasEdge(graph, vertices[i], vertices[j])) {
          return false;
        }
      }
    }
    return true;
  }

  private static isCompleteBipartite(graph: Graph, partition1: string[], partition2: string[]): boolean {
    // Check that partition1 and partition2 are independent sets
    if (!this.isIndependentSet(graph, partition1) || !this.isIndependentSet(graph, partition2)) {
      return false;
    }
    
    // Check that every vertex in partition1 is connected to every vertex in partition2
    for (const v1 of partition1) {
      for (const v2 of partition2) {
        if (!this.hasEdge(graph, v1, v2)) {
          return false;
        }
      }
    }
    
    return true;
  }

  private static isIndependentSet(graph: Graph, vertices: string[]): boolean {
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        if (this.hasEdge(graph, vertices[i], vertices[j])) {
          return false;
        }
      }
    }
    return true;
  }

  private static hasEdge(graph: Graph, source: string, target: string): boolean {
    return graph.edges.some(edge => 
      (edge.source === source && edge.target === target) ||
      (edge.source === target && edge.target === source)
    );
  }

  // Graph Coloring using Greedy Algorithm
  static greedyColoring(graph: Graph): Map<string, number> {
    const colors = new Map<string, number>();
    const available = new Set<number>();
    
    // Sort nodes by degree (largest first) for better coloring
    const sortedNodes = [...graph.nodes].sort((a, b) => b.degree - a.degree);
    
    for (const node of sortedNodes) {
      // Find available colors for this node
      available.clear();
      for (let i = 0; i < graph.nodes.length; i++) {
        available.add(i);
      }
      
      // Remove colors used by adjacent nodes
      const adjacentNodes = this.getAdjacentNodes(graph, node.id);
      for (const adjNode of adjacentNodes) {
        const adjColor = colors.get(adjNode);
        if (adjColor !== undefined) {
          available.delete(adjColor);
        }
      }
      
      // Assign the smallest available color
      const color = Math.min(...available);
      colors.set(node.id, color);
    }
    
    return colors;
  }

  // Welsh-Powell Algorithm for Graph Coloring
  static welshPowellColoring(graph: Graph): Map<string, number> {
    const colors = new Map<string, number>();
    const sortedNodes = [...graph.nodes].sort((a, b) => b.degree - a.degree);
    let currentColor = 0;
    
    while (sortedNodes.length > 0) {
      const uncolored = sortedNodes.filter(node => !colors.has(node.id));
      if (uncolored.length === 0) break;
      
      // Color the first uncolored node with current color
      colors.set(uncolored[0].id, currentColor);
      
      // Try to color other uncolored nodes with the same color
      for (let i = 1; i < uncolored.length; i++) {
        const node = uncolored[i];
        const adjacentNodes = this.getAdjacentNodes(graph, node.id);
        const canColor = !adjacentNodes.some(adjNode => 
          colors.get(adjNode) === currentColor
        );
        
        if (canColor) {
          colors.set(node.id, currentColor);
        }
      }
      
      currentColor++;
    }
    
    return colors;
  }

  // Get chromatic number (minimum number of colors needed)
  static getChromaticNumber(graph: Graph): number {
    const colors = this.welshPowellColoring(graph);
    return Math.max(...colors.values()) + 1;
  }

  // Check if coloring is valid
  static isValidColoring(graph: Graph, colors: Map<string, number>): boolean {
    for (const edge of graph.edges) {
      const sourceColor = colors.get(edge.source);
      const targetColor = colors.get(edge.target);
      
      if (sourceColor === undefined || targetColor === undefined) {
        return false;
      }
      
      if (sourceColor === targetColor) {
        return false;
      }
    }
    return true;
  }

  private static getAdjacentNodes(graph: Graph, nodeId: string): string[] {
    const adjacent: string[] = [];
    for (const edge of graph.edges) {
      if (edge.source === nodeId) {
        adjacent.push(edge.target);
      } else if (edge.target === nodeId) {
        adjacent.push(edge.source);
      }
    }
    return adjacent;
  }

  // Generate random graph
  static generateRandomGraph(numNodes: number, edgeProbability: number): Graph {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    
    // Create nodes
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        id: `node-${i}`,
        x: Math.random() * 800 + 100,
        y: Math.random() * 600 + 100,
        degree: 0
      });
    }
    
    // Create edges
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        if (Math.random() < edgeProbability) {
          const edgeId = `edge-${i}-${j}`;
          edges.push({
            source: `node-${i}`,
            target: `node-${j}`,
            id: edgeId
          });
          nodes[i].degree++;
          nodes[j].degree++;
        }
      }
    }
    
    return { nodes, edges, directed: false };
  }

  // Generate specific graph types for educational purposes
  static generateK5(): Graph {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    
    // Create 5 nodes in a pentagon
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5;
      nodes.push({
        id: `k5-${i}`,
        x: 400 + 150 * Math.cos(angle),
        y: 300 + 150 * Math.sin(angle),
        degree: 4
      });
    }
    
    // Connect every node to every other node
    for (let i = 0; i < 5; i++) {
      for (let j = i + 1; j < 5; j++) {
        edges.push({
          source: `k5-${i}`,
          target: `k5-${j}`,
          id: `k5-edge-${i}-${j}`
        });
      }
    }
    
    return { nodes, edges, directed: false };
  }

  static generateK33(): Graph {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    
    // Create 6 nodes (3 in each partition)
    const positions = [
      { x: 200, y: 200 }, { x: 200, y: 300 }, { x: 200, y: 400 },
      { x: 600, y: 200 }, { x: 600, y: 300 }, { x: 600, y: 400 }
    ];
    
    for (let i = 0; i < 6; i++) {
      nodes.push({
        id: `k33-${i}`,
        x: positions[i].x,
        y: positions[i].y,
        degree: 3
      });
    }
    
    // Connect partition 1 to partition 2
    for (let i = 0; i < 3; i++) {
      for (let j = 3; j < 6; j++) {
        edges.push({
          source: `k33-${i}`,
          target: `k33-${j}`,
          id: `k33-edge-${i}-${j}`
        });
      }
    }
    
    return { nodes, edges, directed: false };
  }

  static generatePlanarGraph(): Graph {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    
    // Create a simple planar graph (triangle with internal node)
    const positions = [
      { x: 300, y: 200 }, { x: 500, y: 200 }, { x: 400, y: 400 },
      { x: 400, y: 300 } // internal node
    ];
    
    for (let i = 0; i < 4; i++) {
      nodes.push({
        id: `planar-${i}`,
        x: positions[i].x,
        y: positions[i].y,
        degree: 0
      });
    }
    
    // Create edges to form a planar graph
    const edgeConnections = [
      [0, 1], [1, 2], [2, 0], // outer triangle
      [0, 3], [1, 3], [2, 3]  // connections to internal node
    ];
    
    for (const [i, j] of edgeConnections) {
      edges.push({
        source: `planar-${i}`,
        target: `planar-${j}`,
        id: `planar-edge-${i}-${j}`
      });
      nodes[i].degree++;
      nodes[j].degree++;
    }
    
    return { nodes, edges, directed: false };
  }
} 