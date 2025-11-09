import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      title: "SHOWROOM ADDRESS",
      content: "123 Auto Plaza Drive\nNairobi, Kenya\nOpen Mon-Sat: 9AM - 7PM",
      gradient: "from-neonBlue to-neonPurple"
    },
    {
      icon: faEnvelope,
      title: "EMAIL US",
      content: "sales@driveelite.com\ninfo@driveelite.com\nResponse within 24 hours",
      gradient: "from-neonPurple to-neonPink"
    },
    {
      icon: faPhone,
      title: "CALL US NOW",
      content: "+254 700 000 000\n+254 711 111 111\nAvailable 24/7",
      gradient: "from-neonPink to-neonOrange"
    }
  ];

  return (
    <section id="contact" className="relative py-20 px-6 bg-white dark:bg-black text-black dark:text-white transition-colors duration-300" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/mwicar2.jpeg')] bg-cover bg-center opacity-10 dark:opacity-20"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-4 bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink bg-clip-text text-transparent">
            GET IN TOUCH
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Visit our showroom or reach out to us. We're here to help you find your perfect car.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:to-black border border-gray-200 dark:border-gray-800 p-8 rounded-xl hover:shadow-2xl hover:shadow-neonBlue/20 transition-all duration-300"
            >
              <div className={`bg-gradient-to-r ${item.gradient} w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <FontAwesomeIcon 
                  icon={item.icon} 
                  className="text-white text-2xl" 
                />
              </div>
              <h3 className="text-xl font-bold uppercase mb-3 text-black dark:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
