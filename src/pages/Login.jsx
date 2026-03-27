import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()

        try {

            await signInWithEmailAndPassword(auth, email, password)

            alert("Login Successful")

            navigate("/dashboard")

        } catch (error) {

            console.log(error)

            alert("Invalid Email or Password")
            navigate("/signup")

        }

    }

    return (

        <div className="flex justify-center bg-gray-50 items-center h-screen">

            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-xl w-80 
            animate__animated animate__zoomInUp">

                <h2 className="text-2xl font-bold mb-4">Login</h2>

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

                <button className="bg-black text-white w-full py-2 rounded animate__animated
                 animate__zoomInRight animate__delay-1s cursor-pointer hover:bg-gray-900">
                    Login
                </button>

                <p className="mt-3 text-center">
                    Don't have an account?
                    <Link to="/signup" className="text-purple-500"> Register</Link>
                </p>
            </form>

        </div>
    )
}

export default Login