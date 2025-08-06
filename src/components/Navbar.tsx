import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Gamepad2, 
  Palette, 
  BookOpen, 
  Info, 
  Menu, 
  X,
  Trophy,
  Brain
} from 'lucide-react';
import { useGame } from '../context/GameContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { state } = useGame();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/planarity', label: 'Planarity', icon: Gamepad2 },
    { path: '/coloring', label: 'Coloring', icon: Palette },
    { path: '/theory', label: 'Theory', icon: BookOpen },
    { path: '/research', label: 'Research', icon: Brain },
    { path: '/about', label: 'About', icon: Info },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="text-xl font-bold text-text">Graph Theory</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-text-secondary hover:text-text hover:bg-surface-light'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Game Stats */}
          <div className="hidden md:flex items-center space-x-4">
            {state.isPlaying && (
              <div className="flex items-center space-x-3 bg-surface-light rounded-lg px-3 py-2">
                <Trophy className="text-warning" size={16} />
                <span className="text-text-secondary text-sm font-medium">Score: {state.score}</span>
                <span className="text-text-secondary text-sm font-medium">Level: {state.level}</span>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text hover:bg-surface-light transition-all"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-surface"
          >
            <div className="py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive(item.path)
                        ? 'bg-primary text-white shadow-lg'
                        : 'text-text-secondary hover:text-text hover:bg-surface-light'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
              
              {state.isPlaying && (
                <div className="px-4 py-3 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Trophy className="text-warning" size={16} />
                      <span className="text-text-secondary font-medium">Score: {state.score}</span>
                    </div>
                    <div className="text-text-secondary font-medium">
                      Level: {state.level}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 