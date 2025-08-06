import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Palette, 
  BookOpen, 
  Trophy, 
  Brain, 
  Target,
  ArrowRight,
  Play,
  BookMarked,
  Users
} from 'lucide-react';
import { useGame } from '../context/GameContext';

const Home: React.FC = () => {
  const { state } = useGame();

  const gameModes = [
    {
      title: 'Planarity Game',
      description: 'Test your ability to determine if a graph can be drawn in the plane without edge crossings.',
      icon: Gamepad2,
      path: '/planarity',
      color: 'from-blue-500 to-cyan-500',
      features: ['Kuratowski\'s Theorem', 'Interactive Graph Manipulation', 'Real-time Planarity Testing']
    },
    {
      title: 'Graph Coloring',
      description: 'Learn about vertex coloring and find the minimum number of colors needed for a graph.',
      icon: Palette,
      path: '/coloring',
      color: 'from-purple-500 to-pink-500',
      features: ['Greedy Algorithm', 'Welsh-Powell Method', 'Chromatic Number Calculation']
    },
    {
      title: 'Theory Explorer',
      description: 'Dive deep into graph theory concepts with interactive examples and proofs.',
      icon: BookOpen,
      path: '/theory',
      color: 'from-green-500 to-emerald-500',
      features: ['Interactive Proofs', 'Algorithm Visualization', 'Mathematical Concepts']
    }
  ];

  const stats = [
    { label: 'Games Played', value: state.statistics.gamesPlayed, icon: Play },
    { label: 'Games Won', value: state.statistics.gamesWon, icon: Trophy },
    { label: 'Best Time', value: state.statistics.bestTime === Infinity ? 'N/A' : `${state.statistics.bestTime}s`, icon: Target },
    { label: 'Total Score', value: state.statistics.totalScore, icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-text mb-6">
              Interactive
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {' '}Graph Theory
              </span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              Master planarity and graph coloring through interactive games and visualizations. 
              Based on Robin J. Wilson's Introduction to Graph Theory.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                to="/planarity"
                className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <Play size={24} />
                Start Playing
              </Link>
              <Link
                to="/theory"
                className="btn btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <BookMarked size={24} />
                Learn Theory
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 -z-10 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
        </div>
      </section>

      {/* Game Modes Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-text mb-4">Choose Your Challenge</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Explore different aspects of graph theory through interactive games and visualizations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {gameModes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <motion.div
                  key={mode.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="card group"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${mode.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-text mb-4">{mode.title}</h3>
                  <p className="text-text-secondary mb-6">{mode.description}</p>
                  
                  <ul className="space-y-2 mb-8">
                    {mode.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={mode.path}
                    className="btn btn-primary w-full flex items-center justify-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Start Learning
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-text mb-4">Your Progress</h2>
            <p className="text-lg text-text-secondary">
              Track your learning journey and achievements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-text mb-2">{stat.value}</div>
                  <div className="text-text-secondary">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-text mb-4">Why Choose This Platform?</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Designed specifically for students and researchers in graph theory
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Research-Focused',
                description: 'Aligned with current research in graph theory and computational complexity',
                icon: Brain
              },
              {
                title: 'Interactive Learning',
                description: 'Hands-on experience with real-time graph manipulation and algorithm visualization',
                icon: Target
              },
              {
                title: 'Academic Preparation',
                description: 'Perfect preparation for undergraduate research and graduate studies',
                icon: Users
              },
              {
                title: 'Algorithm Implementation',
                description: 'Real implementations of planarity testing and graph coloring algorithms',
                icon: BookOpen
              },
              {
                title: 'Visual Understanding',
                description: 'Intuitive visual representations of complex mathematical concepts',
                icon: Palette
              },
              {
                title: 'Progressive Difficulty',
                description: 'Structured learning path from basic concepts to advanced applications',
                icon: Trophy
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="card"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3">{feature.title}</h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-text mb-6">
              Ready to Master Graph Theory?
            </h2>
            <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Start your journey towards becoming a graph theory researcher. 
              Perfect for students aiming at top universities like ETH Zurich, Tsinghua, or T50 schools.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                to="/planarity"
                className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <Play size={24} />
                Begin Your Journey
              </Link>
              <Link
                to="/research"
                className="btn btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <Brain size={24} />
                View Research Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home; 