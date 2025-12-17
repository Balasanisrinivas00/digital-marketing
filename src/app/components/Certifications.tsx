import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';

export function Certifications() {
  const certifications = [
    {
      name: 'Meta (Facebook) Ads Certification',
      issuer: 'Meta Blueprint',
      icon: '🎯',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Google Ads Fundamentals',
      issuer: 'Google Skillshop',
      icon: '🎓',
      color: 'from-red-500 to-orange-600'
    },
    {
      name: 'Digital Marketing Fundamentals',
      issuer: 'Google',
      icon: '📊',
      color: 'from-green-500 to-emerald-600'
    },
    {
      name: 'Prompt Engineering',
      issuer: 'DeepLearning.AI',
      icon: '🤖',
      color: 'from-purple-500 to-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Professional certifications and credentials
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-600 cursor-pointer"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-5xl mb-4 flex items-center justify-center">
                  {cert.icon}
                </div>

                {/* Badge */}
                <div className="flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>

                {/* Certification Name */}
                <h3 className="text-center mb-2 min-h-[3rem] flex items-center justify-center">
                  {cert.name}
                </h3>

                {/* Issuer */}
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  {cert.issuer}
                </p>

                {/* Hover Effect - External Link */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>

                {/* Verified Badge */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-green-600 dark:text-green-400">Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Proof Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {[
            'Meta Certified',
            'Google Ads Certified',
            'AI Marketing Expert',
            'Available for T-Hub Opportunities'
          ].map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-full"
            >
              <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
              <span className="text-sm text-blue-600 dark:text-blue-400">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
