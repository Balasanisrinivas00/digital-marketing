import { motion } from 'motion/react';
import { TrendingUp, Target, Zap, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import profileImage from '@/assets/images/profile.png';

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const CountUpNumber = ({ end, suffix = '' }: { end: number; suffix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [isVisible, end]);

    return <span>{count}{suffix}</span>;
  };

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl rotate-6" />
              <img
                src={profileImage}
                alt="Srinivas Balasani - Digital Marketer"
                className="relative w-full h-full object-cover object-top rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Results-driven digital marketer with hands-on experience combining creativity and AI-powered efficiency to deliver measurable outcomes. Increased social media engagement by 40% and organic traffic by 25% through strategic content creation and SEO optimization.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I leverage AI tools (ChatGPT, Canva AI, automation platforms) to accelerate campaign execution and enhance content quality. Experienced in competitor analysis, weekly growth reporting, and influencer collaboration.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Startup-ready professional comfortable with fast-paced environments, data-driven decision making, and wearing multiple hats to drive brand growth.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              {[
                { icon: TrendingUp, value: 40, suffix: '%', label: 'Engagement Increase' },
                { icon: Target, value: 25, suffix: '%', label: 'Traffic Growth' },
                { icon: Zap, value: 15, suffix: '+', label: 'Campaigns' },
                { icon: Users, value: 10, suffix: 'K+', label: 'Reach' }
              ].map((metric, index) => (
                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <metric.icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
                  <div className="text-3xl text-blue-600 dark:text-blue-400">
                    {isVisible && <CountUpNumber end={metric.value} suffix={metric.suffix} />}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
