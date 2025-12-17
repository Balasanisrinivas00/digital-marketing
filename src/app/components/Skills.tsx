import { motion } from 'motion/react';
import { TrendingUp, Sparkles, Share2, BarChart3 } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Digital Advertising',
      icon: TrendingUp,
      color: 'blue',
      skills: ['Meta Ads Manager', 'Google Ads', 'Campaign Optimization', 'A/B Testing', 'Performance Tracking']
    },
    {
      title: 'AI-Powered Marketing',
      icon: Sparkles,
      color: 'purple',
      skills: ['AI Avatar Generation', 'AI Ad Creation', 'ChatGPT for Content', 'Prompt Engineering', 'Automation']
    },
    {
      title: 'Social Media & Content',
      icon: Share2,
      color: 'green',
      skills: ['Instagram Marketing', 'Content Strategy', 'Influencer Collaboration', 'Copywriting', 'Video Editing (CapCut)']
    },
    {
      title: 'Analytics & Research',
      icon: BarChart3,
      color: 'orange',
      skills: ['Google Analytics', 'Meta Business Suite', 'Semrush', 'Competitor Analysis', 'Growth Dashboards']
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      icon: 'text-blue-600 dark:text-blue-400',
      hover: 'hover:border-blue-400 dark:hover:border-blue-600'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-200 dark:border-purple-800',
      icon: 'text-purple-600 dark:text-purple-400',
      hover: 'hover:border-purple-400 dark:hover:border-purple-600'
    },
    green: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      icon: 'text-green-600 dark:text-green-400',
      hover: 'hover:border-green-400 dark:hover:border-green-600'
    },
    orange: {
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      border: 'border-orange-200 dark:border-orange-800',
      icon: 'text-orange-600 dark:text-orange-400',
      hover: 'hover:border-orange-400 dark:hover:border-orange-600'
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive toolkit combining traditional marketing expertise with cutting-edge AI technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const colors = colorClasses[category.color as keyof typeof colorClasses];
            const Icon = category.icon;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`p-6 bg-white dark:bg-gray-900 rounded-xl border-2 ${colors.border} ${colors.hover} transition-all duration-300 shadow-lg hover:shadow-xl`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 ${colors.bg} rounded-lg`}>
                    <Icon className={`w-8 h-8 ${colors.icon}`} />
                  </div>
                  <h3 className="text-2xl">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-4 py-2 ${colors.bg} ${colors.border} border rounded-full text-sm transition-transform hover:scale-105`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-2xl text-center mb-6">Tools & Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Canva Pro', 'CapCut', 'Adobe Photoshop', 'HeyGen', 'ElevenLabs', 
              'Midjourney', 'ChatGPT', 'Google Analytics', 'Meta Business Suite', 
              'Semrush', 'Google Search Console'
            ].map((tool, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-default"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
