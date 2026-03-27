import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <nav className="bg-white text-white p-4 flex justify-between items-center
     px-4 sm:px-6 md:px-10 lg:px-16 py-4 shadow-xl">

      <Link to="/" className="group flex items-center gap-2 cursor-pointer animate__animated animate__flip">
        <div className="bg-black p-2 rounded-full shadow-xl transform
         group-hover:-translate-y-1 transition duration-300">
          <Wallet className="text-purple-600 w-7 h-7" />
        </div>

        <h1 className="text-2xl font-bold text-purple-600">
          Expense Tracker
        </h1>
      </Link>

      <button
        onClick={handleLogout}
        className="bg-black px-3 py-1 rounded animate__animated animate__pulse
         animate__infinite animate__slow cursor-pointer hover:bg-gray-600"
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;