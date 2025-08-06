import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Graph, Node, Edge } from '../lib/graph';

export interface GameState {
  currentGraph: Graph;
  score: number;
  level: number;
  gameMode: 'planarity' | 'coloring' | 'theory';
  isPlaying: boolean;
  timeElapsed: number;
  hints: number;
  maxHints: number;
  userColoring: Map<string, number>;
  selectedNode: string | null;
  selectedColor: number | null;
  showSolution: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  statistics: {
    gamesPlayed: number;
    gamesWon: number;
    averageTime: number;
    bestTime: number;
    totalScore: number;
  };
}

type GameAction =
  | { type: 'SET_GRAPH'; payload: Graph }
  | { type: 'UPDATE_SCORE'; payload: number }
  | { type: 'NEXT_LEVEL' }
  | { type: 'SET_GAME_MODE'; payload: 'planarity' | 'coloring' | 'theory' }
  | { type: 'START_GAME' }
  | { type: 'END_GAME' }
  | { type: 'UPDATE_TIME'; payload: number }
  | { type: 'USE_HINT' }
  | { type: 'SET_USER_COLORING'; payload: Map<string, number> }
  | { type: 'SELECT_NODE'; payload: string | null }
  | { type: 'SELECT_COLOR'; payload: number | null }
  | { type: 'TOGGLE_SOLUTION' }
  | { type: 'SET_DIFFICULTY'; payload: 'easy' | 'medium' | 'hard' }
  | { type: 'UPDATE_STATISTICS'; payload: Partial<GameState['statistics']> }
  | { type: 'RESET_GAME' };

const initialState: GameState = {
  currentGraph: { nodes: [], edges: [], directed: false },
  score: 0,
  level: 1,
  gameMode: 'planarity',
  isPlaying: false,
  timeElapsed: 0,
  hints: 3,
  maxHints: 3,
  userColoring: new Map(),
  selectedNode: null,
  selectedColor: null,
  showSolution: false,
  difficulty: 'easy',
  statistics: {
    gamesPlayed: 0,
    gamesWon: 0,
    averageTime: 0,
    bestTime: Infinity,
    totalScore: 0,
  },
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_GRAPH':
      return { ...state, currentGraph: action.payload };
    
    case 'UPDATE_SCORE':
      return { ...state, score: action.payload };
    
    case 'NEXT_LEVEL':
      return { ...state, level: state.level + 1, score: state.score + 100 };
    
    case 'SET_GAME_MODE':
      return { ...state, gameMode: action.payload };
    
    case 'START_GAME':
      return { 
        ...state, 
        isPlaying: true, 
        timeElapsed: 0,
        hints: state.maxHints,
        userColoring: new Map(),
        selectedNode: null,
        selectedColor: null,
        showSolution: false
      };
    
    case 'END_GAME':
      return { ...state, isPlaying: false };
    
    case 'UPDATE_TIME':
      return { ...state, timeElapsed: action.payload };
    
    case 'USE_HINT':
      return { ...state, hints: Math.max(0, state.hints - 1) };
    
    case 'SET_USER_COLORING':
      return { ...state, userColoring: action.payload };
    
    case 'SELECT_NODE':
      return { ...state, selectedNode: action.payload };
    
    case 'SELECT_COLOR':
      return { ...state, selectedColor: action.payload };
    
    case 'TOGGLE_SOLUTION':
      return { ...state, showSolution: !state.showSolution };
    
    case 'SET_DIFFICULTY':
      return { 
        ...state, 
        difficulty: action.payload,
        maxHints: action.payload === 'easy' ? 5 : action.payload === 'medium' ? 3 : 1
      };
    
    case 'UPDATE_STATISTICS':
      return { 
        ...state, 
        statistics: { ...state.statistics, ...action.payload }
      };
    
    case 'RESET_GAME':
      return {
        ...initialState,
        statistics: state.statistics,
        difficulty: state.difficulty,
        gameMode: state.gameMode
      };
    
    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
} 