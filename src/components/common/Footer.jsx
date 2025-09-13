// src/components/common/Footer.jsx
import { useState } from "react";
import { 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub, 
  FaHeart, FaRocket, FaArrowUp, FaEnvelope 
} from "react-icons/fa";
import { 
  FiHome, FiInfo, FiBook, FiMail, FiFileText, 
  FiCalendar, FiHelpCircle, FiHeadphones 
} from "react-icons/fi";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Simulation d'abonnement
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-20 relative">
      {/* Bouton de retour en haut */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center"
        aria-label="Retour en haut"
      >
        <FaArrowUp className="text-lg" />
      </button>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Logo + description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <FaRocket className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-white">TechFuturists</h2>
            </div>
            <p className="mt-3 text-sm mb-6 max-w-md">
              Une communauté dédiée à l'apprentissage et à l'innovation dans le
              monde du développement. Rejoignez-nous pour accéder à des ressources exclusives.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Restez informé</h3>
              {subscribed ? (
                <div className="bg-green-100 text-green-700 px-4 py-3 rounded-md text-sm">
                  Merci pour votre abonnement !
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre email"
                    className="px-4 py-2 bg-gray-800 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                  >
                    <FaEnvelope className="mr-2" />
                    S'abonner
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <FiHome className="mr-2 text-blue-400" />
              Navigation
            </h3>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiHome className="mr-2" /> Accueil</a></li>
              <li><a href="/about" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiInfo className="mr-2" /> À propos</a></li>
              <li><a href="/resources" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiBook className="mr-2" /> Ressources</a></li>
              <li><a href="/contact" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiMail className="mr-2" /> Contact</a></li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <FiBook className="mr-2 text-blue-400" />
              Ressources
            </h3>
            <ul className="space-y-3">
              <li><a href="/blog" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiFileText className="mr-2" /> Blog</a></li>
              <li><a href="/events" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiCalendar className="mr-2" /> Événements</a></li>
              <li><a href="/faq" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiHelpCircle className="mr-2" /> FAQ</a></li>
              <li><a href="/support" className="hover:text-blue-400 transition-colors duration-200 flex items-center"><FiHeadphones className="mr-2" /> Support</a></li>
            </ul>
          </div>

          {/* Réseaux sociaux & Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Suivez-nous</h3>
            <div className="flex space-x-4 mb-6">
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-colors duration-300 transform hover:-translate-y-1"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-lg" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-400 transition-colors duration-300 transform hover:-translate-y-1"
                aria-label="Twitter"
              >
                <FaTwitter className="text-lg" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-700 transition-colors duration-300 transform hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors duration-300 transform hover:-translate-y-1"
                aria-label="GitHub"
              >
                <FaGithub className="text-lg" />
              </a>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <address className="not-italic text-sm">
                <p className="mb-2">contact@techfuturists.fr</p>
                <p className="mb-2">+33 1 23 45 67 89</p>
                <p>Paris, France</p>
              </address>
            </div>
          </div>
        </div>

        {/* Ligne du bas */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm">
          <p className="flex items-center justify-center">
            © {new Date().getFullYear()} TechFuturists. Tous droits réservés. 
            <span className="mx-2">Fait avec</span> 
            <FaHeart className="text-red-500 mx-1" /> 
            <span>par la communauté</span>
          </p>
          <div className="mt-2 flex justify-center space-x-6">
            <a href="/privacy" className="hover:text-blue-400 transition-colors duration-200">Confidentialité</a>
            <a href="/terms" className="hover:text-blue-400 transition-colors duration-200">Conditions d'utilisation</a>
            <a href="/cookies" className="hover:text-blue-400 transition-colors duration-200">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}