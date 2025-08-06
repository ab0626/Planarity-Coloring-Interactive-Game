import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  RotateCcw, 
  Check, 
  Palette, 
  Lightbulb, 
  Timer, 
  Trophy,
  Info,
  BookOpen,
  Target,
  Eye,
  EyeOff,
  Zap
} from 'lucide-react';
import GraphVisualization from '../components/GraphVisualization';
import { GraphTheory } from '../lib/graph';
import { useGame } from '../context/GameContext';

const ColoringGame: React.FC = () => {
  const { state, dispatch } = useGame();
  const [currentGraph, setCurrentGraph] = useState(GraphTheory.generateRandomGraph(6, 0.5));
  const [userColoring, setUserColoring] = useState(new Map<string, number>());
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [timeStarted, setTimeStarted] = useState(false);
  const [gameTimer, setGameTimer] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [optimalColoring, setOptimalColoring] = useState(new Map<string, number>());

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
    let interval: NodeJS.Timeout;
    if (timeStarted && !showResult) {
      interval = setInterval(() => {
        setGameTimer(prev => prev + 1);
        dispatch({ type: 'UPDATE_TIME', payload: gameTimer + 1 });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timeStarted, showResult, gameTimer, dispatch]);

  useEffect(() => {
    // Calculate optimal coloring when graph changes
    const optimal = GraphTheory.welshPowellColoring(currentGraph);
    setOptimalColoring(optimal);
  }, [currentGraph]);

  const startNewGame = () => {
    const newGraph = GraphTheory.generateRandomGraph(6, 0.5);
    setCurrentGraph(newGraph);
    setUserColoring(new Map());
    setSelectedNode(null);
    setSelectedColor(null);
    setShowResult(false);
    setIsValid(false);
    setTimeStarted(true);
    setGameTimer(0);
    setShowSolution(false);
    dispatch({ type: 'START_GAME' });
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(nodeId);
  };

  const handleColorSelect = (colorIndex: number) => {
    if (selectedNode) {
      const newColoring = new Map(userColoring);
      newColoring.set(selectedNode, colorIndex);
      setUserColoring(newColoring);
      setSelectedNode(null);
    }
    setSelectedColor(colorIndex);
  };

  const checkColoring = () => {
    const valid = GraphTheory.isValidColoring(currentGraph, userColoring);
    setIsValid(valid);
    setShowResult(true);
    setTimeStarted(false);

    if (valid) {
      const colorsUsed = new Set(userColoring.values()).size;
      const optimalColors = new Set(optimalColoring.values()).size;
      const efficiency = Math.max(0, optimalColors - colorsUsed) * 50;
      const timeBonus = Math.max(0, 120 - gameTimer) * 2;
      const newScore = state.score + 100 + efficiency + timeBonus;
      dispatch({ type: 'UPDATE_SCORE', payload: newScore });
      dispatch({ type: 'NEXT_LEVEL' });
    }
  };

  const useHint = () => {
    if (state.hints > 0) {
      dispatch({ type: 'USE_HINT' });
      
      // Find an uncolored node or suggest a color
      const uncoloredNodes = currentGraph.nodes.filter(node => !userColoring.has(node.id));
      if (uncoloredNodes.length > 0) {
        const node = uncoloredNodes[0];
        const optimalColor = optimalColoring.get(node.id);
        alert(`Hint: Try coloring node ${node.id.replace('node-', '')} with color ${optimalColor !== undefined ? optimalColor + 1 : 1}`);
      } else {
        alert("Hint: All nodes are colored! Check if adjacent nodes have different colors.");
      }
    }
  };

  const clearColoring = () => {
    setUserColoring(new Map());
    setSelectedNode(null);
    setSelectedColor(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getChromaticNumber = () => {
    return new Set(optimalColoring.values()).size;
  };

  const getColorsUsed = () => {
    return new Set(userColoring.values()).size;
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-text mb-4">Graph Coloring Game</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Color the vertices of a graph so that no adjacent vertices have the same color. 
            Find the minimum number of colors needed!
          </p>
        </motion.div>

        {/* Game Stats */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Trophy className="text-warning" size={20} />
              <span className="text-lg font-bold text-text">Score: {state.score}</span>
            </div>
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Target className="text-primary" size={20} />
              <span className="text-lg font-bold text-text">Level: {state.level}</span>
            </div>
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Timer className="text-accent" size={20} />
              <span className="text-lg font-bold text-text">{formatTime(gameTimer)}</span>
            </div>
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Palette className="text-secondary" size={20} />
              <span className="text-lg font-bold text-text">Used: {getColorsUsed()}</span>
            </div>
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Lightbulb className="text-success" size={20} />
              <span className="text-lg font-bold text-text">Optimal: {getChromaticNumber()}</span>
            </div>
          </div>
        </div>

        {/* Game Area */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Graph Visualization */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-text">Color the Graph</h2>
                <div className="flex gap-2">
                  <button
                    onClick={useHint}
                    disabled={state.hints === 0}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <Lightbulb size={16} />
                    Hint ({state.hints})
                  </button>
                  <button
                    onClick={() => setShowSolution(!showSolution)}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    {showSolution ? <EyeOff size={16} /> : <Eye size={16} />}
                    {showSolution ? 'Hide' : 'Show'} Solution
                  </button>
                  <button
                    onClick={startNewGame}
                    className="btn btn-primary flex items-center gap-2"
                  >
                    <RotateCcw size={16} />
                    New Graph
                  </button>
                </div>
              </div>
              
              <GraphVisualization
                graph={currentGraph}
                width={800}
                height={500}
                interactive={true}
                showColors={true}
                onNodeClick={handleNodeClick}
                selectedNode={selectedNode}
                selectedColor={selectedColor}
              />
            </div>
          </div>

          {/* Game Controls */}
          <div className="space-y-6">
            {/* Color Palette */}
            <div className="card">
              <h3 className="text-xl font-bold text-text mb-4">Color Palette</h3>
              
              <div className="grid grid-cols-4 gap-2 mb-4">
                {colorPalette.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => handleColorSelect(index)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === index ? 'border-white scale-110' : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: color }}
                    title={`Color ${index + 1}`}
                  />
                ))}
              </div>

              <div className="space-y-3">
                <button
                  onClick={clearColoring}
                  className="btn btn-secondary w-full flex items-center justify-center gap-2"
                >
                  <RotateCcw size={16} />
                  Clear All Colors
                </button>

                <button
                  onClick={checkColoring}
                  disabled={userColoring.size === 0}
                  className="btn btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Check size={16} />
                  Check Coloring
                </button>
              </div>
            </div>

            {/* Instructions */}
            <div className="card">
              <h3 className="text-xl font-bold text-text mb-4">How to Play</h3>
              
              <div className="space-y-3 text-sm text-text-secondary">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click on a node to select it</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Click a color to apply it to the selected node</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                  <span>Ensure no adjacent nodes have the same color</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                  <span>Try to use the minimum number of colors</span>
                </div>
              </div>
            </div>

            {/* Result Section */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card"
              >
                <h3 className="text-xl font-bold text-text mb-4">Result</h3>
                
                <div className={`text-center p-4 rounded-lg mb-4 ${
                  isValid ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                }`}>
                  <div className="text-2xl font-bold mb-2">
                    {isValid ? 'Valid Coloring!' : 'Invalid Coloring'}
                  </div>
                  <p className="text-sm">
                    {isValid 
                      ? `You used ${getColorsUsed()} colors. Optimal: ${getChromaticNumber()}`
                      : 'Adjacent vertices have the same color!'
                    }
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Colors used:</span>
                    <span className="font-semibold">{getColorsUsed()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Optimal:</span>
                    <span className="font-semibold">{getChromaticNumber()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Time taken:</span>
                    <span className="font-semibold">{formatTime(gameTimer)}</span>
                  </div>
                </div>

                <button
                  onClick={startNewGame}
                  className="btn btn-primary w-full mt-4 flex items-center justify-center gap-2"
                >
                  <Play size={16} />
                  Next Graph
                </button>
              </motion.div>
            )}

            {/* Educational Info */}
            <div className="card">
              <h3 className="text-xl font-bold text-text mb-4 flex items-center gap-2">
                <BookOpen size={20} />
                Graph Coloring Theory
              </h3>
              
              <div className="space-y-3 text-sm text-text-secondary">
                <p>
                  The chromatic number χ(G) is the minimum number of colors needed to color a graph.
                </p>
                <div className="bg-surface-light p-3 rounded-lg">
                  <div className="font-semibold text-text mb-2">Key Algorithms:</div>
                  <ul className="space-y-1">
                    <li>• Greedy: Color vertices in order</li>
                    <li>• Welsh-Powell: Sort by degree</li>
                    <li>• Backtracking: Find optimal solution</li>
                    <li>• Δ+1 bound: χ(G) ≤ Δ(G) + 1</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Algorithm Visualization */}
        {showSolution && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <div className="card">
              <h3 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
                <Zap size={24} />
                Optimal Coloring (Welsh-Powell Algorithm)
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-text mb-3">Algorithm Steps:</h4>
                  <ol className="space-y-2 text-sm text-text-secondary">
                    <li>1. Sort vertices by degree (descending)</li>
                    <li>2. Assign color 0 to first vertex</li>
                    <li>3. For each remaining vertex:</li>
                    <li>   • Find smallest available color</li>
                    <li>   • Ensure no adjacent vertices have same color</li>
                    <li>4. Repeat until all vertices are colored</li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-text mb-3">Current Graph Analysis:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Vertices:</span>
                      <span className="font-semibold">{currentGraph.nodes.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Edges:</span>
                      <span className="font-semibold">{currentGraph.edges.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Max degree:</span>
                      <span className="font-semibold">
                        {Math.max(...currentGraph.nodes.map(n => n.degree))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Chromatic number:</span>
                      <span className="font-semibold">{getChromaticNumber()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <div className="card">
            <h3 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
              <Info size={24} />
              Coloring Strategies
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-text mb-3">Heuristic Approach</h4>
                <ul className="space-y-2 text-text-secondary">
                  <li>• Start with highest degree vertices</li>
                  <li>• Use the same color for non-adjacent vertices</li>
                  <li>• Look for independent sets</li>
                  <li>• Consider the graph's structure</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-text mb-3">Theoretical Bounds</h4>
                <ul className="space-y-2 text-text-secondary">
                  <li>• χ(G) ≤ Δ(G) + 1 (Brooks' theorem)</li>
                  <li>• χ(G) ≥ ω(G) (clique number)</li>
                  <li>• χ(G) ≥ |V|/α(G) (independence number)</li>
                  <li>• Planar graphs: χ(G) ≤ 4 (Four Color Theorem)</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ColoringGame; 