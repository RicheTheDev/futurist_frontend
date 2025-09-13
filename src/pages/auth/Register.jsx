import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../validation/authValidation";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { 
  FaUser, FaEnvelope, FaLock, FaUserPlus, FaRocket, 
  FaSpinner, FaCheck, FaArrowLeft, FaEye, FaEyeSlash 
} from "react-icons/fa";
import { FiCheck } from "react-icons/fi";

export default function Register() {
  const { register: registerUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const password = watch("password", "");

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const payload = {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        password: data.password,
        password_confirmation: data.password_confirmation,
      };
         

      await registerUser(payload);

      toast.success("Inscription réussie ! Vérifiez votre email pour confirmer.");
      setTimeout(() => {
        navigate(`/auth/verify-email?email=${encodeURIComponent(data.email)}`);
      }, 1500);
    } catch (err) {
      console.error("Erreur d'inscription:", err);
      toast.error(
        err.response?.data?.message ||
          "Erreur lors de l'inscription. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  };

  const PasswordStrengthIndicator = ({ password }) => {
    if (!password) return null;
    
    const strength = {
      0: "Très faible",
      1: "Faible",
      2: "Moyen",
      3: "Fort",
      4: "Très fort"
    };
    
    const getStrength = (password) => {
      let score = 0;
      if (password.length >= 8) score++;
      if (/[A-Z]/.test(password)) score++;
      if (/[0-9]/.test(password)) score++;
      if (/[^A-Za-z0-9]/.test(password)) score++;
      return score;
    };
    
    const score = getStrength(password);
    const width = `${(score / 4) * 100}%`;
    const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-emerald-500"];
    
    return (
      <div className="mt-2">
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div 
            className={`h-1.5 rounded-full ${colors[score]}`} 
            style={{ width }}
          ></div>
        </div>
        <p className="text-xs mt-1 text-gray-500">
          Force du mot de passe: <span className={`font-medium ${score > 2 ? 'text-green-600' : 'text-orange-500'}`}>
            {strength[score]}
          </span>
        </p>
      </div>
    );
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
              Bienvenue chez TechFuturists
            </h3>
            <p className="mb-8 opacity-90 text-lg max-w-xs mx-auto leading-relaxed">
              Rejoignez notre communauté d'innovateurs et de visionnaires technologiques.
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
              <FaUserPlus className="text-white text-2xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Créer un compte</h2>
            <p className="text-gray-600">
              Rejoignez notre communauté d'innovateurs et de visionnaires technologiques
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Nom */}
            <div className="md:col-span-1">
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">
                Nom
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaUser className="text-sm" />
                </div>
                <input
                  type="text"
                  id="last_name"
                  {...register("last_name")}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  hover:border-blue-300 transition-all duration-200"
                  placeholder="Votre nom"
                />
              </div>
              {errors.last_name && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                  {errors.last_name.message}
                </p>
              )}
            </div>

            {/* Prénom */}
            <div className="md:col-span-1">
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">
                Prénom
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaUser className="text-sm" />
                </div>
                <input
                  type="text"
                  id="first_name"
                  {...register("first_name")}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  hover:border-blue-300 transition-all duration-200"
                  placeholder="Votre prénom"
                />
              </div>
              {errors.first_name && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                  {errors.first_name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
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
                  {...register("email")}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  hover:border-blue-300 transition-all duration-200"
                  placeholder="votre@email.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Mot de passe */}
            <div className="md:col-span-1">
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
                  {...register("password")}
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
              <PasswordStrengthIndicator password={password} />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirmation */}
            <div className="md:col-span-1">
              <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaLock className="text-sm" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="password_confirmation"
                  {...register("password_confirmation")}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  hover:border-blue-300 transition-all duration-200"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password_confirmation && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                  {errors.password_confirmation.message}
                </p>
              )}
            </div>

            {/* Conditions */}
            <div className="md:col-span-2 flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  {...register("terms")}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <label htmlFor="terms" className="ml-3 block text-sm text-gray-700">
                J'accepte les{" "}
                <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline font-medium">conditions d'utilisation</a> 
                {" "}et la{" "}
                <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline font-medium">politique de confidentialité</a>
              </label>
            </div>
            {errors.terms && (
              <p className="text-red-500 text-xs mt-1 md:col-span-2 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                {errors.terms.message}
              </p>
            )}

            {/* Bouton */}
            <div className="md:col-span-2">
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
                    Inscription...
                  </>
                ) : (
                  <>
                    <FaUserPlus className="mr-2" />
                    Créer mon compte
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Lien connexion */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Vous avez déjà un compte ?{" "}
              <Link 
                to="/auth/login" 
                className="text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors"
              >
                Connectez-vous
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