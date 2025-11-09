import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Agnes Mwikali",
      location: "Nairobi, Kenya",
      rating: 5,
      text: "DriveElite made buying my dream car effortless! The team was professional, transparent, and helped me secure excellent financing. Highly recommend!",
      initials: "AM",
      gradient: "from-neonBlue to-neonPurple"
    },
    {
      name: "Stephen",
      location: "CEO, kingscreation.co.ke",
      rating: 5,
      text: "Best car buying experience ever! They had an amazing selection and the trade-in process was smooth. Got my Mercedes within a week!",
      initials: "S",
      gradient: "from-neonPurple to-neonPink"
    },
    {
      name: "Linah",
      location: "Mombasa, Kenya",
      rating: 5,
      text: "Exceptional service from start to finish. The staff went above and beyond to find the perfect SUV for my family. Worth every shilling!",
      initials: "L",
      gradient: "from-neonPink to-neonOrange"
    },
    {
      name: "Fred",
      location: "Kisumu, Kenya",
      rating: 5,
      text: "I was nervous about buying my first car, but DriveElite made it easy. Great prices, honest advice, and amazing customer care!",
      initials: "F",
      gradient: "from-neonOrange to-neonYellow"
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-6 bg-gray-100 dark:bg-black transition-colors duration-300" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-4 bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink bg-clip-text text-transparent">
            CUSTOMER REVIEWS
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:to-black border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-neonBlue/20 transition-all duration-300 group"
            >
              <FontAwesomeIcon icon={faQuoteLeft} className={`bg-gradient-to-r ${testimonial.gradient} bg-clip-text text-transparent text-2xl mb-4`} />
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} className="text-neonYellow text-sm" />
                ))}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full mr-3 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-black bg-gradient-to-r ${testimonial.gradient} flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">{testimonial.initials}</span>
                </div>
                <div>
                  <h4 className="font-bold text-black dark:text-white">{testimonial.name}</h4>
                  <p className="text-gray-500 dark:text-gray-500 text-xs">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
