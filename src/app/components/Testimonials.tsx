import { motion } from 'motion/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      quote: "Srinivas delivered exceptional results for our Instagram campaign. His use of AI tools and data-driven approach helped us achieve 40% higher engagement within just 2 months.",
      author: "Rajesh Kumar",
      role: "Local Business Owner",
      company: "E-commerce Startup"
    },
    {
      quote: "Working with Srinivas on our college tech fest was amazing. He managed everything from content creation to performance tracking, reaching over 10,000 students successfully.",
      author: "Priya Sharma",
      role: "Event Coordinator",
      company: "College Cultural Committee"
    },
    {
      quote: "His SEO optimization improved our website traffic by 25%. He's professional, responsive, and truly understands digital marketing strategy.",
      author: "Amit Patel",
      role: "Marketing Manager",
      company: "Local Service Business"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: false,
    customPaging: () => (
      <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors" />
    ),
    dotsClass: "slick-dots !bottom-[-40px]"
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl mb-4">Client Testimonials</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-300">
            What clients say about working with me
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="pb-12"
        >
          <Slider {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-xl">
                  <Quote className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-6" />
                  
                  <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-gray-900 dark:text-white">{testimonial.author}</div>
                      <div className="text-gray-600 dark:text-gray-400 text-sm">{testimonial.role}</div>
                      <div className="text-blue-600 dark:text-blue-400 text-sm">{testimonial.company}</div>
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex gap-1 mt-6">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>
    </section>
  );
}
