import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Target, 
  Users, 
  Code, 
  GraduationCap,
  Globe,
  Heart,
  Star,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Educational Foundation',
      description: 'Based on Robin J. Wilson\'s Introduction to Graph Theory, providing a solid mathematical foundation.'
    },
    {
      icon: Target,
      title: 'Research Preparation',
      description: 'Designed to prepare students for undergraduate research and graduate studies in graph theory.'
    },
    {
      icon: Code,
      title: 'Interactive Learning',
      description: 'Hands-on experience with real implementations of graph algorithms and visualizations.'
    },
    {
      icon: Users,
      title: 'Academic Focus',
      description: 'Tailored for students aiming at top universities and research institutions worldwide.'
    }
  ];

  const universities = [
    { name: 'ETH Zurich', country: 'Switzerland', focus: 'Theoretical Computer Science' },
    { name: 'Tsinghua University', country: 'China', focus: 'Algorithm Design' },
    { name: 'MIT', country: 'USA', focus: 'Computational Complexity' },
    { name: 'University of Oxford', country: 'UK', focus: 'Mathematical Logic' },
    { name: 'University of Tokyo', country: 'Japan', focus: 'Discrete Mathematics' },
    { name: 'Stanford University', country: 'USA', focus: 'Algorithm Analysis' }
  ];

  const careerPaths = [
    {
      title: 'Quantitative Research',
      description: 'Apply graph theory to financial modeling and algorithmic trading.',
      skills: ['Algorithm Design', 'Mathematical Modeling', 'Statistical Analysis']
    },
    {
      title: 'Quantitative Development',
      description: 'Build high-performance systems for financial and scientific applications.',
      skills: ['High-Performance Computing', 'Algorithm Optimization', 'System Design']
    },
    {
      title: 'Graph Theory Research',
      description: 'Contribute to theoretical advances in discrete mathematics and algorithms.',
      skills: ['Mathematical Proofs', 'Algorithm Analysis', 'Research Methodology']
    },
    {
      title: 'Academic Research',
      description: 'Pursue PhD and contribute to the academic community.',
      skills: ['Research Design', 'Publication', 'Teaching']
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
          <h1 className="text-4xl font-bold text-text mb-4">About This Project</h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            An interactive graph theory learning platform designed to prepare students for research 
            and academic excellence in discrete mathematics and computer science.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <div className="card text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-text mb-6 flex items-center justify-center gap-2">
                <Target size={32} />
                Our Mission
              </h2>
              <p className="text-xl text-text-secondary leading-relaxed mb-6">
                To bridge the gap between theoretical graph theory and practical implementation, 
                providing students with the tools and knowledge needed to excel in research and academia.
              </p>
              <p className="text-lg text-text-secondary">
                This platform serves as a stepping stone for students aiming to break into 
                undergraduate research roles at top universities and eventually pursue careers 
                in quantitative research, algorithm development, or academic research.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-text mb-8 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="card hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text mb-2">{feature.title}</h3>
                      <p className="text-text-secondary">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Target Universities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="card">
            <h2 className="text-3xl font-bold text-text mb-8 text-center flex items-center justify-center gap-2">
              <Globe size={32} />
              Target Universities
            </h2>
            <p className="text-center text-text-secondary mb-8 max-w-2xl mx-auto">
              This platform is designed to prepare students for research opportunities at leading 
              institutions worldwide, with a focus on graph theory and computational complexity.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {universities.map((university, index) => (
                <motion.div
                  key={university.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-surface-light rounded-lg p-4 hover:shadow-md transition-all"
                >
                  <h3 className="text-lg font-bold text-text mb-2">{university.name}</h3>
                  <p className="text-sm text-text-secondary mb-1">{university.country}</p>
                  <p className="text-sm text-primary font-medium">{university.focus}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Career Paths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="card">
            <h2 className="text-3xl font-bold text-text mb-8 text-center flex items-center justify-center gap-2">
              <GraduationCap size={32} />
              Career Paths
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {careerPaths.map((career, index) => (
                <motion.div
                  key={career.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="bg-surface-light rounded-lg p-6"
                >
                  <h3 className="text-xl font-bold text-text mb-3">{career.title}</h3>
                  <p className="text-text-secondary mb-4">{career.description}</p>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-text mb-2">Key Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {career.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Research Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <div className="card">
            <h2 className="text-3xl font-bold text-text mb-8 text-center flex items-center justify-center gap-2">
              <Star size={32} />
              Research Goals
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Short-term Goals</h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Secure undergraduate research position at T50 school</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Complete first research project in graph theory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Build strong foundation in discrete mathematics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Develop programming skills for algorithm implementation</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-text mb-4">Long-term Goals</h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Publish first research paper in graph theory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Gain admission to top graduate programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Contribute to theoretical advances in the field</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Establish career in quantitative research or academia</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center"
        >
          <div className="card bg-gradient-to-r from-primary/10 to-secondary/10">
            <h2 className="text-3xl font-bold text-text mb-6 flex items-center justify-center gap-2">
              <Heart size={32} />
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Begin your path towards becoming a graph theory researcher. 
              This platform provides the foundation you need to succeed in academia and industry.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/planarity"
                className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <ArrowRight size={24} />
                Start Learning
              </a>
              <a
                href="/theory"
                className="btn btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <BookOpen size={24} />
                Explore Theory
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About; 