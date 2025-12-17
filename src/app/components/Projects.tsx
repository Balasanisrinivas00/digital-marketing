import { motion } from 'motion/react';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: 'Instagram Growth Campaign',
      category: 'Social Media',
      description: 'Developed comprehensive Instagram strategy with reels, carousels, and stories',
      results: '40% engagement increase, 500+ followers gained',
      tools: ['Canva Pro', 'CapCut', 'Instagram Insights', 'ChatGPT'],
      gradient: 'from-pink-500 to-purple-600'
    },
    {
      title: 'College Tech Fest Digital Campaign',
      category: 'Event Marketing',
      description: 'Multi-platform digital marketing campaign for major college event',
      results: '10,000+ reach, 30% registration increase',
      tools: ['Meta Ads Manager', 'Canva', 'Google Analytics'],
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Local Business SEO Optimization',
      category: 'SEO',
      description: 'Complete SEO audit and optimization for small business website',
      results: '25% organic traffic increase, improved keyword rankings',
      tools: ['Semrush', 'Google Search Console', 'Google Analytics'],
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      title: 'AI-Powered Content Creation Suite',
      category: 'AI Content',
      description: 'Leveraged AI tools to create scalable marketing content',
      results: '3x faster production, 15+ campaigns delivered',
      tools: ['HeyGen', 'Midjourney', 'ChatGPT', 'ElevenLabs'],
      gradient: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Meta Ads Campaign for E-commerce',
      category: 'Paid Ads',
      description: 'Created and optimized Meta Ads campaigns with A/B testing',
      results: '35% cost per lead reduction, improved ROAS',
      tools: ['Meta Ads Manager', 'Canva', 'Google Analytics'],
      gradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'Influencer Marketing Campaign',
      category: 'Social Media',
      description: 'Collaborated with micro-influencers for brand awareness',
      results: 'Brand reach expanded by 5000+ users organically',
      tools: ['Instagram', 'Content Calendar', 'Influencer Outreach'],
      gradient: 'from-yellow-500 to-orange-600'
    }
  ];

  const filters = ['All', 'Social Media', 'Paid Ads', 'SEO', 'AI Content', 'Event Marketing'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4">Featured Work</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A showcase of successful campaigns and projects that delivered measurable results
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient Header */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <div className="text-white text-center p-6">
                    <h3 className="text-2xl mb-2">{project.title}</h3>
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <div className="text-blue-600 dark:text-blue-400">
                    {project.results}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs text-gray-600 dark:text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
