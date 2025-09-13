import { useState, useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import {
  FaEnvelopeOpenText, FaCheckCircle,
  FaSpinner, FaArrowLeft, FaRedo, FaEnvelope
} from "react-icons/fa";

export default function VerifyEmail() {
  const { verifyEmail, resendOtp } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (!emailParam) {
      navigate("/auth/login");
    } else {
      setEmail(emailParam);
    }
  }, [searchParams, navigate]);

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setCode([...code.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const codeValue = code.join("");

    if (codeValue.length !== 6) {
      toast.error("Veuillez entrer un code complet de 6 chiffres");
      return;
    }

    setLoading(true);

    try {
      const res = await verifyEmail({ email, code: codeValue });
      toast.success(res.message || "✅ Email vérifié avec succès !");
      setTimeout(() => navigate("/auth/login"), 2000);
    } catch (err) {
      console.error("Erreur backend:", err.response?.data || err);
      toast.error(err.response?.data?.message || "❌ Code OTP invalide ou expiré");
      setCode(["", "", "", "", "", ""]);
      document.getElementById("otp-0").focus();
    }    
  };

  const handleResend = async () => {
    if (countdown > 0) return;

    setResendLoading(true);
    try {
      await resendOtp(email);
      toast.success("✅ Nouveau code envoyé ! Vérifiez votre boîte mail.");
      setCountdown(60); // 60 seconds countdown
    } catch (err) {
      toast.error(
        err.response?.data?.message || "❌ Impossible de renvoyer le code"
      );
    } finally {
      setResendLoading(false);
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
            background: "#363636",
            color: "#fff",
          },
        }}
      />

      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-md transform transition-all duration-300 hover:shadow-xl">
        <div className="p-10">
          {/* Bouton de retour */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors mb-6 text-sm"
          >
            <FaArrowLeft className="mr-2" />
            Retour
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-2xl inline-block mb-4 shadow-md">
              <FaEnvelopeOpenText className="text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Vérification d'email
            </h2>
            <p className="text-gray-600 mb-4">
              Un code de vérification a été envoyé à
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 inline-block">
              <span className="font-medium text-blue-700 break-all">
                {email}
              </span>
            </div>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700 mb-3"
              >
                Code de vérification (6 chiffres)
              </label>

              <div className="flex justify-center space-x-3 mb-3">
                {code.map((data, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    value={data}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onFocus={(e) => e.target.select()}
                    className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-xl 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                      hover:border-blue-300 transition-all duration-200"
                    required
                  />
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center">
                Vérifiez votre boîte de réception et le dossier spam
              </p>
            </div>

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
                  Vérification...
                </>
              ) : (
                <>
                  <FaCheckCircle className="mr-2" />
                  Vérifier le code
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-3">
              Vous n'avez pas reçu le code ?
            </p>
            <button
              onClick={handleResend}
              disabled={resendLoading || countdown > 0}
              className="text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors 
                disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
            >
              {resendLoading ? (
                <FaSpinner className="animate-spin mr-2" />
              ) : (
                <FaRedo className="mr-2" />
              )}
              {countdown > 0
                ? `Renvoyer (${countdown}s)`
                : "Renvoyer le code"}
            </button>
          </div>

          {/* Information supplémentaire */}
          <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex items-start">
              <FaEnvelope className="text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-1">
                  Conseil
                </h4>
                <p className="text-xs text-gray-600">
                  Le code de vérification expire après 15 minutes. Si vous ne le
                  recevez pas, vérifiez vos courriers indésirables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
