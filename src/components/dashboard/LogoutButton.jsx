import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const handleLogout = () => {
    // TODO: Appeler AuthContext.logout()
    console.log("Déconnexion...");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center w-full px-4 py-2 rounded-lg text-red-600 hover:bg-red-100 transition"
    >
      <LogOut className="h-5 w-5 mr-2" />
      Déconnexion
    </button>
  );
}
