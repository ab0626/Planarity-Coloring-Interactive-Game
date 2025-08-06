import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Code, 
  Calculator, 
  Lightbulb, 
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Play,
  Target
} from 'lucide-react';
import GraphVisualization from '../components/GraphVisualization';
import { GraphTheory } from '../lib/graph';

const Theory: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['planarity']));

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const theorySections = [
    {
      id: 'planarity',
      title: 'Planarity Theory',
      icon: Target,
      content: {
        overview: 'Planarity is a fundamental concept in graph theory that determines whether a graph can be drawn in the plane without edge crossings.',
        concepts: [
          {
            title: 'Kuratowski\'s Theorem',
            description: 'A graph is planar if and only if it does not contain K5 or K3,3 as a minor.',
            details: 'This theorem provides a complete characterization of planar graphs. K5 is the complete graph on 5 vertices, and K3,3 is the complete bipartite graph with 3 vertices in each partition.',
            example: GraphTheory.generateK5()
          },
          {
            title: 'Euler\'s Formula',
            description: 'For a connected planar graph: V - E + F = 2',
            details: 'Where V is the number of vertices, E is the number of edges, and F is the number of faces. This formula provides a necessary condition for planarity.',
            example: GraphTheory.generatePlanarGraph()
          },
          {
            title: 'Planarity Testing',
            description: 'Algorithms to determine if a graph is planar.',
            details: 'Modern planarity testing algorithms run in linear time. The most famous is the Hopcroft-Tarjan algorithm, which uses depth-first search and maintains a planar embedding.',
            example: GraphTheory.generateRandomGraph(6, 0.4)
          }
        ]
      }
    },
    {
      id: 'coloring',
      title: 'Graph Coloring',
      icon: Calculator,
      content: {
        overview: 'Graph coloring assigns colors to vertices so that no adjacent vertices have the same color. The minimum number of colors needed is called the chromatic number.',
        concepts: [
          {
            title: 'Chromatic Number',
            description: 'The minimum number of colors needed to color a graph.',
            details: 'Denoted by χ(G), the chromatic number is one of the most important graph parameters. Computing it exactly is NP-hard, but many bounds and heuristics exist.',
            example: GraphTheory.generateRandomGraph(5, 0.6)
          },
          {
            title: 'Greedy Algorithm',
            description: 'A simple heuristic for graph coloring.',
            details: 'Color vertices in some order, assigning the smallest available color to each vertex. The quality depends on the ordering chosen.',
            example: GraphTheory.generateRandomGraph(6, 0.5)
          },
          {
            title: 'Welsh-Powell Algorithm',
            description: 'An improved greedy algorithm that sorts vertices by degree.',
            details: 'Sort vertices by degree in descending order, then apply the greedy coloring. This often produces better results than arbitrary ordering.',
            example: GraphTheory.generateRandomGraph(7, 0.4)
          },
          {
            title: 'Four Color Theorem',
            description: 'Every planar graph can be colored with at most 4 colors.',
            details: 'This famous theorem was proved in 1976 using computer assistance. It\'s one of the most celebrated results in graph theory.',
            example: GraphTheory.generatePlanarGraph()
          }
        ]
      }
    },
    {
      id: 'algorithms',
      title: 'Algorithms & Complexity',
      icon: Code,
      content: {
        overview: 'Understanding the computational complexity of graph problems is crucial for algorithm design and analysis.',
        concepts: [
          {
            title: 'P vs NP',
            description: 'The fundamental question of computational complexity.',
            details: 'Many graph problems, including finding the chromatic number exactly, are NP-hard. This means no known polynomial-time algorithm exists unless P = NP.',
            example: GraphTheory.generateRandomGraph(8, 0.3)
          },
          {
            title: 'Approximation Algorithms',
            description: 'Algorithms that find near-optimal solutions efficiently.',
            details: 'For NP-hard problems like graph coloring, we often use approximation algorithms that guarantee solutions within a factor of the optimal.',
            example: GraphTheory.generateRandomGraph(6, 0.5)
          },
          {
            title: 'Heuristic Methods',
            description: 'Practical algorithms that work well in practice.',
            details: 'Methods like genetic algorithms, simulated annealing, and local search can find good colorings for large graphs.',
            example: GraphTheory.generateRandomGraph(10, 0.3)
          }
        ]
      }
    },
    {
      id: 'applications',
      title: 'Real-World Applications',
      icon: Lightbulb,
      content: {
        overview: 'Graph theory has numerous applications in computer science, operations research, and other fields.',
        concepts: [
          {
            title: 'Scheduling Problems',
            description: 'Using graph coloring for resource allocation.',
            details: 'In scheduling, vertices represent tasks and edges represent conflicts. The chromatic number gives the minimum time slots needed.',
            example: GraphTheory.generateRandomGraph(5, 0.7)
          },
          {
            title: 'Register Allocation',
            description: 'Compiler optimization using graph coloring.',
            details: 'Variables are vertices, and edges represent variables that cannot share registers. This is a classic application in compiler design.',
            example: GraphTheory.generateRandomGraph(6, 0.6)
          },
          {
            title: 'Frequency Assignment',
            description: 'Radio frequency allocation in wireless networks.',
            details: 'Transmitters are vertices, and edges represent interference. The goal is to assign frequencies (colors) to minimize interference.',
            example: GraphTheory.generateRandomGraph(8, 0.4)
          },
          {
            title: 'Map Coloring',
            description: 'The original motivation for the Four Color Theorem.',
            details: 'Countries are vertices, and edges represent shared borders. The Four Color Theorem guarantees that any map can be colored with 4 colors.',
            example: GraphTheory.generatePlanarGraph()
          }
        ]
      }
    }
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-text mb-4">Graph Theory Concepts</h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Deep dive into the mathematical foundations, algorithms, and applications of graph theory. 
            Based on Robin J. Wilson's Introduction to Graph Theory and current research.
          </p>
        </motion.div>

        {/* Theory Sections */}
        <div className="space-y-6">
          {theorySections.map((section, index) => {
            const Icon = section.icon;
            const isExpanded = expandedSections.has(section.id);
            
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-text">{section.title}</h2>
                      <p className="text-text-secondary">{section.content.overview}</p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronDown size={24} /> : <ChevronRight size={24} />}
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 space-y-6"
                  >
                    {section.content.concepts.map((concept, conceptIndex) => (
                      <div key={conceptIndex} className="border-l-4 border-primary/20 pl-6">
                        <h3 className="text-xl font-bold text-text mb-2">{concept.title}</h3>
                        <p className="text-text-secondary mb-3">{concept.description}</p>
                        
                        <div className="grid lg:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-lg font-semibold text-text mb-2">Details</h4>
                            <p className="text-sm text-text-secondary leading-relaxed">
                              {concept.details}
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="text-lg font-semibold text-text mb-2">Example</h4>
                            <div className="bg-surface rounded-lg p-4">
                              <GraphVisualization
                                graph={concept.example}
                                width={300}
                                height={200}
                                interactive={false}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Research Connections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="card">
            <h2 className="text-3xl font-bold text-text mb-6 flex items-center gap-2">
              <Play size={28} />
              Research Connections
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Current Research Areas</h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Parameterized complexity of graph problems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Approximation algorithms for NP-hard problems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                    <span>Graph algorithms for big data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>Quantum algorithms for graph problems</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Academic Preparation</h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Undergraduate research opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Graduate school applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                    <span>Publication opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>Industry research positions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Further Reading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <div className="card">
            <h2 className="text-3xl font-bold text-text mb-6">Further Reading</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Textbooks</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">Wilson, R.J. "Introduction to Graph Theory"</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">Bondy, J.A. & Murty, U.S.R. "Graph Theory"</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">Diestel, R. "Graph Theory"</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Research Papers</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">Recent papers on arXiv</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">SIGACT/SIGGRAPH proceedings</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ExternalLink size={16} className="text-primary" />
                    <span className="text-text-secondary">Journal of Graph Theory</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Theory; 