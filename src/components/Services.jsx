import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      title: "New & Used Cars",
      description: "Browse our extensive inventory of certified new and pre-owned vehicles from top brands.",
      image: "/mwicar1.jpeg",
      gradient: "from-neonBlue to-neonPurple"
    },
    {
      title: "Financing Options",
      description: "Flexible financing plans with competitive rates to make your dream car affordable.",
      image: "/mwicar2.jpeg",
      gradient: "from-neonPurple to-neonPink"
    },
    {
      title: "Trade-In Service",
      description: "Get the best value for your current vehicle with our hassle-free trade-in program.",
      image: "/mwicar3.jpeg",
      gradient: "from-neonPink to-neonOrange"
    }
  ];

  return (
    <section id="services" className="py-20 px-6 bg-white dark:bg-black transition-colors duration-300" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-4 bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink bg-clip-text text-transparent">
            OUR SERVICES
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need for your automotive journey, all in one place
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group overflow-hidden rounded-xl shadow-xl"
            >
              <div className="h-80 bg-cover bg-center relative" style={{backgroundImage: `url(${service.image})`}}>
                <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-all duration-300"></div>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-r ${service.gradient} p-6 text-center transform group-hover:scale-105 transition-transform duration-300`}>
                <h3 className="text-2xl font-bold text-white uppercase mb-2">{service.title}</h3>
                <p className="text-white text-sm">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
