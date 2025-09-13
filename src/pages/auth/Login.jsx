import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import {
  FaEnvelope, FaLock, FaSignInAlt, FaSpinner,
  FaRocket, FaGoogle, FaMicrosoft, FaEye, FaEyeSlash,
  FaArrowLeft
} from "react-icons/fa";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email, password, remember });
      toast.success("✅ Connexion réussie !");
      navigate("/dashboard/participant");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "❌ Email ou mot de passe incorrect"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Toaster 
        position="top-right" 
        reverseOrder={false} 
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-5xl md:flex transform transition-all duration-300 hover:shadow-xl">
        {/* Illustration */}
        <div className="hidden md:block md:w-2/5 bg-gradient-to-br from-blue-600 to-indigo-700 p-10 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10% left-10% w-48 h-48 bg-white rounded-full"></div>
            <div className="absolute bottom-10% right-10% w-64 h-64 bg-white rounded-full"></div>
          </div>
          
          <div className="text-center text-white relative z-10 flex flex-col items-center justify-center h-full">
            <div className="flex justify-center mb-8">
              <div className="bg-white/20 p-5 rounded-2xl backdrop-blur-sm">
                <FaRocket className="text-5xl text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 max-w-xs mx-auto leading-tight">
              Content de vous revoir !
            </h3>
            <p className="mb-8 opacity-90 text-lg max-w-xs mx-auto leading-relaxed">
              Heureux de vous revoir parmi notre communauté de TechFuturists.
            </p>
            <div className="animate-float mt-4">
              <div className="bg-white/10 p-4 rounded-full inline-block backdrop-blur-sm">
                <FaRocket className="text-3xl" />
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6">
            <button 
              onClick={() => navigate(-1)}
              className="text-white/80 hover:text-white transition-colors flex items-center text-sm"
            >
              <FaArrowLeft className="mr-2" />
              Retour
            </button>
          </div>
        </div>

        {/* Formulaire */}
        <div className="w-full md:w-3/5 p-10">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl inline-block mb-4 shadow-md">
              <FaSignInAlt className="text-white text-2xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Connexion</h2>
            <p className="text-gray-600">Connectez-vous à votre espace personnel</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaEnvelope className="text-sm" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                    hover:border-blue-300 transition-all duration-200"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaLock className="text-sm" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                    hover:border-blue-300 transition-all duration-200"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 text-gray-600">Se souvenir de moi</label>
              </div>
              <Link 
                to="/forgot-password" 
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 
                text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg 
                flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  Connexion...
                </>
              ) : (
                <>
                  <FaSignInAlt className="mr-2" />
                  Se connecter
                </>
              )}
            </button>
          </form>

          {/* Auth sociale */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-gray-500">Ou connectez-vous avec</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <a 
                href="#" 
                className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-xl 
                shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200 
                hover:shadow-md transform hover:-translate-y-0.5"
              >
                <FaGoogle className="text-red-500 mr-2 text-lg" />
                Google
              </a>
              <a 
                href="#" 
                className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-xl 
                shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200 
                hover:shadow-md transform hover:-translate-y-0.5"
              >
                <FaMicrosoft className="text-blue-600 mr-2 text-lg" />
                Microsoft
              </a>
            </div>
          </div>

          {/* Lien inscription */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Vous n'avez pas encore de compte ?{" "}
              <Link 
                to="/auth/register" 
                className="text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors"
              >
                Inscrivez-vous
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}