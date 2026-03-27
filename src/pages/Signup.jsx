import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Created");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

    return (

        <div className="flex justify-center bg-gray-50 items-center h-screen">

            <form onSubmit={handleSignup} className="bg-white p-8 rounded-xl shadow-xl w-80 
            animate__animated animate__rotateIn">

                <h2 className="text-2xl font-bold mb-4">Register</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 w-full mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 w-full mb-3"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="bg-purple-500 text-white w-full py-2 rounded animate__animated 
                animate__zoomInLeft animate__delay-1s cursor-pointer hover:bg-purple-600">
                    Register
                </button>

                <p className="mt-3 text-center">
                    Already registered?
                    <Link to="/Login" className="text-blue-500"> Login </Link>to your account.
                </p>

            </form>
        </div>

    )

}

export default Signup