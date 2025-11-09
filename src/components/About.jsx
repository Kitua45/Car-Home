import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-6 bg-white" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gray-300 h-96 rounded-sm overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800')] bg-cover bg-center"></div>
            </div>
          </motion.div>
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8 text-black uppercase leading-tight">
              YOUR DREAM CAR <span className="block text-red-600">AWAITS</span>
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              At DriveElite, we don't just sell cars—we deliver dreams. With over 15 years of experience in the automotive industry, we've helped thousands of customers find their perfect vehicle.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              From luxury sedans to powerful SUVs, our carefully curated inventory features only the finest vehicles. Every car undergoes rigorous inspection and comes with our comprehensive warranty. Your satisfaction is our guarantee.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-10 uppercase tracking-wider transition-all duration-300"
            >
              EXPLORE COLLECTION
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
