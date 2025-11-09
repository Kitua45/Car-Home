import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink text-white py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-8">
          {/* Services */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">SERVICES</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#services" className="hover:underline hover:opacity-100 transition">Car Sales</a></li>
              <li><a href="#services" className="hover:underline hover:opacity-100 transition">Car Rentals</a></li>
              <li><a href="#services" className="hover:underline hover:opacity-100 transition">Maintenance</a></li>
              <li><a href="#services" className="hover:underline hover:opacity-100 transition">Repair Services</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">COMPANY</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#home" className="hover:underline hover:opacity-100 transition">About Us</a></li>
              <li><a href="#contact" className="hover:underline hover:opacity-100 transition">Contact</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Careers</a></li>
              <li><a href="#testimonials" className="hover:underline hover:opacity-100 transition">Reviews</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">LEGAL</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Warranty Info</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">SOCIAL</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Twitter</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Instagram</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Facebook</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">YouTube</a></li>
            </ul>
          </div>

          {/* Inventory */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">INVENTORY</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:underline hover:opacity-100 transition">New Cars</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Used Cars</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Luxury Cars</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">SUVs & Trucks</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-sm uppercase mb-4">SUPPORT</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:underline hover:opacity-100 transition">FAQ</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Financing</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Trade-In</a></li>
              <li><a href="#" className="hover:underline hover:opacity-100 transition">Test Drive</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/30 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} DriveElite. All rights reserved. | Designed by Agnes Mwikali
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faTwitter} className="text-2xl" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faYoutube} className="text-2xl" />
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faLinkedin} className="text-2xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
