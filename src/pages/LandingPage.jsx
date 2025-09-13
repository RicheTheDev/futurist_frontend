// src/pages/LandingPage.jsx
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { resources } from "./data/resources";
import { testimonials } from "./data/testimonials";
import Footer from "../components/common/Footer";

// Import correct des icônes React Icons
import { 
  FiHome, FiBook, FiCalendar, FiUsers, FiLogIn, FiMenu, FiX, 
  FiArrowRight, FiStar, FiBookOpen, FiFileText, FiVideo, FiTool,
  FiArrowUpRight, FiMessageSquare, FiShare2
} from "react-icons/fi";

import { 
  FaRocket, FaStar, FaStarHalfAlt, FaRegStar, FaQuoteLeft, 
  FaBook, FaUserFriends, FaCalendarAlt
} from "react-icons/fa";

// Import des icônes manquantes depuis d'autres ensembles si nécessaire
import { MdOutlineEventNote } from "react-icons/md";
import { HiUserGroup } from "react-icons/hi";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const sectionRefs = useRef({});

  // Animation d'entrée
  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Fermer le menu mobile quand on change de section
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Observer les sections pour la navigation active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      Object.values(sectionRefs.current).forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  // Gestion du menu actif
  const handleNavClick = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    sectionRefs.current[section]?.scrollIntoView({ behavior: 'smooth' });
  };

  // Fonction pour faire défiler vers le haut
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={scrollToTop}>
              <div className="bg-blue-600 p-2 rounded-lg">
                <FaRocket className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold text-gray-900">TechFuturists</span>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center space-x-1">
              <NavLink 
                href="#accueil" 
                isActive={activeSection === "accueil"} 
                onClick={() => handleNavClick("accueil")}
                icon={<FiHome className="h-5 w-5" />}
              >
                Accueil
              </NavLink>
              <NavLink 
                href="#ressources" 
                isActive={activeSection === "ressources"} 
                onClick={() => handleNavClick("ressources")}
                icon={<FiBook className="h-5 w-5" />}
              >
                Ressources
              </NavLink>
              <NavLink 
                href="#evenements" 
                isActive={activeSection === "evenements"} 
                onClick={() => handleNavClick("evenements")}
                icon={<FiCalendar className="h-5 w-5" />}
              >
                Événements
              </NavLink>
              <NavLink 
                href="#communaute" 
                isActive={activeSection === "communaute"} 
                onClick={() => handleNavClick("communaute")}
                icon={<FiUsers className="h-5 w-5" />}
              >
                Communauté
              </NavLink>
              <Link 
                to="/auth/login" 
                className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center ml-4 group"
              >
                <FiLogIn className="h-5 w-5 mr-2 transition-transform group-hover:translate-x-0.5" />
                Connexion
              </Link>
            </div>

            {/* Mobile toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-3 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none transition-colors duration-200"
                aria-expanded="false"
              >
                {!mobileMenuOpen ? (
                  <FiMenu className="h-6 w-6" />
                ) : (
                  <FiX className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-xl px-4 pt-3 pb-5 space-y-1 animate-fadeIn">
            <MobileNavLink 
              href="#accueil" 
              isActive={activeSection === "accueil"} 
              onClick={() => handleNavClick("accueil")}
              icon={<FiHome className="h-5 w-5" />}
            >
              Accueil
            </MobileNavLink>
            <MobileNavLink 
              href="#ressources" 
              isActive={activeSection === "ressources"} 
              onClick={() => handleNavClick("ressources")}
              icon={<FiBook className="h-5 w-5" />}
            >
              Ressources
            </MobileNavLink>
            <MobileNavLink 
              href="#evenements" 
              isActive={activeSection === "evenements"} 
              onClick={() => handleNavClick("evenements")}
              icon={<FiCalendar className="h-5 w-5" />}
            >
              Événements
            </MobileNavLink>
            <MobileNavLink 
              href="#communaute" 
              isActive={activeSection === "communaute"} 
              onClick={() => handleNavClick("communaute")}
              icon={<FiUsers className="h-5 w-5" />}
            >
              Communauté
            </MobileNavLink>
            <Link 
              to="/auth/login" 
              className="flex items-center justify-center w-full bg-blue-600 text-white px-4 py-3 rounded-lg text-base font-medium mt-2 hover:bg-blue-700 transition-colors duration-200 shadow-md"
            >
              <FiLogIn className="h-5 w-5 mr-2" />
              Connexion
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="accueil" 
        ref={el => sectionRefs.current.accueil = el}
        className={`bg-gradient-to-r from-blue-600 to-indigo-700 text-white transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fadeInUp">
              Partagez et découvrez des <span className="text-blue-200">ressources</span> technologiques
            </h1>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-lg animate-fadeInUp delay-100">
              Rejoignez notre communauté de passionnés de technologie et accédez à des ressources exclusives pour booster vos compétences.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-fadeInUp delay-200">
              <a 
                href="#ressources" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 text-center shadow-lg hover:shadow-xl flex items-center justify-center group"
              >
                <FiBookOpen className="h-5 w-5 mr-2 transition-transform group-hover:scale-110" />
                Explorer les ressources
              </a>
              <Link 
                to="/auth/register" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 text-center flex items-center justify-center group"
              >
                <FiUsers className="h-5 w-5 mr-2 transition-transform group-hover:scale-110" />
                Rejoindre la communauté
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center animate-fadeInRight">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-500 rounded-2xl rotate-3 opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Tech collaboration"
                className="relative rounded-2xl shadow-2xl max-w-full h-auto md:max-w-md transform transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir TechFuturists ?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Notre plateforme offre des outils puissants pour faciliter l'apprentissage et le partage des connaissances technologiques.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard
              color="blue"
              icon={<FaBook className="h-8 w-8" />}
              title="Ressources variées"
              description="Accédez à des tutoriels, articles, vidéos et outils soigneusement sélectionnés par notre communauté d'experts."
            />
            <FeatureCard
              color="green"
              icon={<FaUserFriends className="h-8 w-8" />}
              title="Communauté active"
              description="Échangez avec d'autres passionnés, posez vos questions et partagez vos connaissances dans un environnement bienveillant."
            />
            <FeatureCard
              color="purple"
              icon={<FaCalendarAlt className="h-8 w-8" />}
              title="Événements exclusifs"
              description="Participez à des webinaires, ateliers et conférences avec des leaders d'opinion du monde technologique."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="5K+" label="Membres actifs" icon={<FiUsers className="h-8 w-8" />} />
            <StatCard number="1.2K+" label="Ressources" icon={<FiBook className="h-8 w-8" />} />
            <StatCard number="200+" label="Événements" icon={<FiCalendar className="h-8 w-8" />} />
            <StatCard number="98%" label="Satisfaction" icon={<FiStar className="h-8 w-8" />} />
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section 
        id="ressources" 
        ref={el => sectionRefs.current.ressources = el}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-0">Ressources récentes</h2>
            <a href="#" className="text-blue-600 font-medium hover:text-blue-700 flex items-center transition-colors duration-200 group">
              Voir toutes les ressources 
              <FiArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((res, index) => (
              <ResourceCard key={res.id} resource={res} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos membres</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez comment TechFuturists a aidé des passionnés de technologie à progresser dans leur parcours.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <TestimonialCard key={test.id} testimonial={test} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 bg-opacity-20 backdrop-blur-lg rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Prêt à rejoindre l'aventure TechFuturists ?</h2>
            <p className="text-blue-100 mb-10 text-lg max-w-3xl mx-auto">
              Inscrivez-vous dès maintenant pour accéder à toutes nos ressources et faire partie d'une communauté dynamique de passionnés de technologie.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/register" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
              >
                <FiUsers className="h-5 w-5 mr-2 transition-transform group-hover:scale-110" />
                S'inscrire gratuitement
              </Link>
              <a 
                href="#features" 
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center group"
              >
                <FiMessageSquare className="h-5 w-5 mr-2 transition-transform group-hover:scale-110" />
                En savoir plus
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

// Navigation Link Component
function NavLink({ href, isActive, onClick, icon, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive 
          ? 'bg-blue-100 text-blue-700 shadow-inner' 
          : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="ml-2">{children}</span>
    </a>
  );
}

// Mobile Navigation Link Component
function MobileNavLink({ href, isActive, onClick, icon, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
        isActive 
          ? 'bg-blue-100 text-blue-700' 
          : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
      }`}
    >
      {icon}
      <span className="ml-3">{children}</span>
    </a>
  );
}

// Feature Card Component
function FeatureCard({ color, icon, title, description }) {
  const colorClasses = {
    blue: 'bg-blue-500 text-blue-500',
    green: 'bg-green-500 text-green-500',
    purple: 'bg-purple-500 text-purple-500'
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:transform hover:-translate-y-2">
      <div className={`w-16 h-16 ${colorClasses[color].split(' ')[0]} bg-opacity-10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <div className={colorClasses[color].split(' ')[1]}>
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

// Stat Card Component
function StatCard({ number, label, icon }) {
  return (
    <div className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="text-blue-600 mb-3 flex justify-center">
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-2">{number}</div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
}

// Resource Card Component
function ResourceCard({ resource, index }) {
  const colorClasses = {
    blue: 'from-blue-400 to-blue-600',
    green: 'from-green-400 to-green-600',
    purple: 'from-purple-400 to-purple-600',
    red: 'from-red-400 to-red-600',
    yellow: 'from-yellow-400 to-yellow-600'
  };
  
  const badgeColorClasses = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    purple: 'bg-purple-100 text-purple-800',
    red: 'bg-red-100 text-red-800',
    yellow: 'bg-yellow-100 text-yellow-800'
  };

  const iconComponents = {
    book: <FiBookOpen className="text-5xl" />,
    file: <FiFileText className="text-5xl" />,
    video: <FiVideo className="text-5xl" />,
    tool: <FiTool className="text-5xl" />
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group">
      <div className={`h-48 bg-gradient-to-r ${colorClasses[resource.color]} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        <div className="transform group-hover:scale-110 transition-transform duration-300">
          {iconComponents[resource.icon] || <FiBookOpen className="text-5xl" />}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center mb-4">
          <span className={`${badgeColorClasses[resource.color]} text-xs font-semibold px-3 py-1 rounded-full`}>
            {resource.category}
          </span>
          <span className="text-gray-500 text-sm ml-auto">{resource.date}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{resource.title}</h3>
        <p className="text-gray-600 mb-5 leading-relaxed">{resource.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src={resource.avatar} alt={resource.author} className="w-10 h-10 rounded-full mr-3 shadow-md" />
            <span className="text-sm font-medium text-gray-700">{resource.author}</span>
          </div>
          <button className="text-blue-600 hover:text-blue-700 transition-colors duration-200">
            <FiArrowUpRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Testimonial Card Component
function TestimonialCard({ testimonial, index }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300 group">
      <div className="flex items-center mb-6">
        <div className="relative">
          <img src={testimonial.avatar} alt={testimonial.name} className="w-16 h-16 rounded-full mr-5 shadow-md group-hover:shadow-lg transition-shadow duration-300" />
          <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center">
            <FaQuoteLeft className="text-white text-xs" />
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-lg text-gray-900">{testimonial.name}</h4>
          <p className="text-gray-500">{testimonial.role}</p>
        </div>
      </div>
      <p className="text-gray-700 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
      <div className="text-yellow-400 flex">
        {Array.from({ length: 5 }, (_, i) => {
          if (testimonial.stars - i >= 1) return <FaStar key={i} className="inline mr-1" />;
          if (testimonial.stars - i === 0.5) return <FaStarHalfAlt key={i} className="inline mr-1" />;
          return <FaRegStar key={i} className="inline mr-1" />;
        })}
      </div>
    </div>
  );
}