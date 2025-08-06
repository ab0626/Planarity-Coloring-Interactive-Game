import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  RotateCcw, 
  Check, 
  X, 
  Lightbulb, 
  Timer, 
  Trophy,
  Info,
  BookOpen,
  Target
} from 'lucide-react';
import GraphVisualization from '../components/GraphVisualization';
import { GraphTheory } from '../lib/graph';
import { useGame } from '../context/GameContext';

const PlanarityGame: React.FC = () => {
  const { state, dispatch } = useGame();
  const [currentGraph, setCurrentGraph] = useState(GraphTheory.generatePlanarGraph());
  const [userAnswer, setUserAnswer] = useState<'planar' | 'non-planar' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeStarted, setTimeStarted] = useState(false);
  const [gameTimer, setGameTimer] = useState(0);

  const graphTypes = [
    { name: 'Random Graph', generator: () => GraphTheory.generateRandomGraph(6, 0.4) },
    { name: 'K5 (Non-planar)', generator: () => GraphTheory.generateK5() },
    { name: 'K3,3 (Non-planar)', generator: () => GraphTheory.generateK33() },
    { name: 'Planar Graph', generator: () => GraphTheory.generatePlanarGraph() },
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

  const startNewGame = () => {
    const randomType = graphTypes[Math.floor(Math.random() * graphTypes.length)];
    const newGraph = randomType.generator();
    setCurrentGraph(newGraph);
    setUserAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setTimeStarted(true);
    setGameTimer(0);
    dispatch({ type: 'START_GAME' });
  };

  const checkAnswer = () => {
    if (!userAnswer) return;

    const isPlanar = GraphTheory.isPlanar(currentGraph);
    const correct = (userAnswer === 'planar' && isPlanar) || (userAnswer === 'non-planar' && !isPlanar);
    
    setIsCorrect(correct);
    setShowResult(true);
    setTimeStarted(false);

    if (correct) {
      const timeBonus = Math.max(0, 60 - gameTimer) * 2;
      const newScore = state.score + 100 + timeBonus;
      dispatch({ type: 'UPDATE_SCORE', payload: newScore });
      dispatch({ type: 'NEXT_LEVEL' });
    }
  };

  const useHint = () => {
    if (state.hints > 0) {
      dispatch({ type: 'USE_HINT' });
      // Show a hint about the graph
      const isPlanar = GraphTheory.isPlanar(currentGraph);
      const hint = isPlanar 
        ? "This graph can be drawn without edge crossings. Try rearranging the nodes!"
        : "This graph contains a forbidden minor (K5 or K3,3). Look for complete subgraphs!";
      alert(hint);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
          <h1 className="text-4xl font-bold text-text mb-4">Planarity Game</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Determine if a graph can be drawn in the plane without edge crossings. 
            Use Kuratowski's theorem and your intuition!
          </p>
        </motion.div>

        {/* Game Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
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
              <Lightbulb className="text-secondary" size={20} />
              <span className="text-lg font-bold text-text">Hints: {state.hints}</span>
            </div>
          </div>
        </div>

        {/* Game Area */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Graph Visualization */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-text">Current Graph</h2>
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
              />
            </div>
          </div>

          {/* Game Controls */}
          <div className="space-y-6">
            {/* Answer Section */}
            <div className="card">
              <h3 className="text-xl font-bold text-text mb-4">Is this graph planar?</h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => setUserAnswer('planar')}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    userAnswer === 'planar'
                      ? 'border-success bg-success/10 text-success'
                      : 'border-border hover:border-success/50'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Check size={20} />
                    <span className="font-semibold">Planar</span>
                  </div>
                  <p className="text-sm mt-1 opacity-80">
                    Can be drawn without edge crossings
                  </p>
                </button>

                <button
                  onClick={() => setUserAnswer('non-planar')}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    userAnswer === 'non-planar'
                      ? 'border-error bg-error/10 text-error'
                      : 'border-border hover:border-error/50'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <X size={20} />
                    <span className="font-semibold">Non-planar</span>
                  </div>
                  <p className="text-sm mt-1 opacity-80">
                    Contains K5 or K3,3 as a minor
                  </p>
                </button>
              </div>

              <button
                onClick={checkAnswer}
                disabled={!userAnswer || showResult}
                className="btn btn-primary w-full mt-4 flex items-center justify-center gap-2"
              >
                <Check size={20} />
                Check Answer
              </button>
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
                  isCorrect ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                }`}>
                  <div className="text-2xl font-bold mb-2">
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </div>
                  <p className="text-sm">
                    {isCorrect 
                      ? `Great job! You earned ${100 + Math.max(0, 60 - gameTimer) * 2} points.`
                      : 'Try again with a different approach.'
                    }
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Actual result:</span>
                    <span className="font-semibold">
                      {GraphTheory.isPlanar(currentGraph) ? 'Planar' : 'Non-planar'}
                    </span>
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
                Kuratowski's Theorem
              </h3>
              
              <div className="space-y-3 text-sm text-text-secondary">
                <p>
                  A graph is planar if and only if it does not contain K5 or K3,3 as a minor.
                </p>
                <div className="bg-surface-light p-3 rounded-lg">
                  <div className="font-semibold text-text mb-2">Key Concepts:</div>
                  <ul className="space-y-1">
                    <li>• K5: Complete graph with 5 vertices</li>
                    <li>• K3,3: Complete bipartite graph</li>
                    <li>• Minor: Graph obtained by edge/vertex deletion</li>
                    <li>• Euler's formula: V - E + F = 2</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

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
              Tips for Planarity Testing
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-text mb-3">Visual Approach</h4>
                <ul className="space-y-2 text-text-secondary">
                  <li>• Try to draw the graph without crossings</li>
                  <li>• Look for obvious edge intersections</li>
                  <li>• Consider the graph's structure</li>
                  <li>• Use the drag feature to rearrange nodes</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-text mb-3">Theoretical Approach</h4>
                <ul className="space-y-2 text-text-secondary">
                  <li>• Check for K5 subgraphs (5 vertices, all connected)</li>
                  <li>• Look for K3,3 subgraphs (bipartite structure)</li>
                  <li>• Apply Euler's formula: E ≤ 3V - 6</li>
                  <li>• Consider the graph's connectivity</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlanarityGame; 