import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-black dark:text-white shadow-lg transition-colors duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold uppercase tracking-wider bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink bg-clip-text text-transparent">
          DRIVEELITE
        </h1>
        <ul className="hidden md:flex space-x-8 items-center uppercase text-sm font-medium">
          <li><a href="#home" className="hover:text-neonPurple transition duration-300">Home</a></li>
          <li><a href="#services" className="hover:text-neonPurple transition duration-300">Services</a></li>
          <li><a href="#testimonials" className="hover:text-neonPurple transition duration-300">Reviews</a></li>
          <li><a href="#contact" className="hover:text-neonPurple transition duration-300">Contact</a></li>
          <li>
            <button 
              onClick={toggleTheme}
              className="ml-4 p-2 rounded-full bg-gradient-to-r from-neonBlue to-neonPurple hover:from-neonPurple hover:to-neonPink transition-all duration-300"
              aria-label="Toggle theme"
            >
              <FontAwesomeIcon icon={isDark ? faSun : faMoon} className="text-white" />
            </button>
          </li>
        </ul>
        <button className="md:hidden">
          <FontAwesomeIcon icon={faBars} className="text-xl" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
