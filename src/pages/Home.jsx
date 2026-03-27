import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";

function Home() {
    return (
        <div className="min-h-screen bg-gray-50">

            {/*  HEADER */}
            <header className="flex justify-between items-center px-4 sm:px-6
             md:px-10 lg:px-16 py-4 bg-white shadow">

                <Link to="/" className="group flex items-center gap-2 cursor-pointer
                 animate__animated animate__flip">
                    <div className="bg-black p-2 rounded-full shadow-xl transform
                     group-hover:-translate-y-1 transition duration-300">
                        <Wallet className="text-purple-600 w-7 h-7" />
                    </div>

                    <h1 className="text-2xl font-bold text-purple-600">
                        Expense Tracker
                    </h1>
                </Link>

                <Link to="/Login" className="bg-black text-white px-4 py-2 animate__animated
                 animate__pulse animate__infinite animate__slow rounded hover:bg-gray-800">
                    Login </Link>
            </header>

            {/*  HERO SECTION */}
            <section className="text-center px-6 py-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Simplifying Financial Oversight with Advanced <br></br>
                    Expense Tracking and Management
                </h2>

                <p className="text-gray-600 max-w-xl mx-auto mb-6">
                    Track your income and expenses easily. Stay organized and take full
                    control of your finances with our simple and powerful tool.
                </p>

                <div className="flex justify-center gap-4">
                    <Link to="/signup" className="bg-purple-500 text-white px-6 py-3 
                    animate__animated animate__lightSpeedInLeft rounded hover:bg-purple-600">
                        Register </Link>

                    <Link to="/Login" className="bg-gray-200 px-6 py-3 animate__animated
                     animate__lightSpeedInRight rounded hover:bg-gray-300"> Login </Link>
                </div>
            </section>

            {/*  PRICING SECTION */}
            <section className="px-6 py-12 animate__animated animate__bounceInUp animate__delay-2s">
                <h1 className="text-4xl font-bold text-center mb-10">
                    Pricing Plans
                </h1>

                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">

                    {/*  BASIC */}
                    <div className="bg-white p-6 rounded shadow hover:shadow-lg transition
                     border-2 border-purple-500 hover:border-black">
                        <h3 className="text-xl font-bold mb-2">Basic</h3>
                        <p className="text-gray-500 mb-4">
                            Free forever with limits.
                        </p>

                        <h2 className="text-4xl font-bold mb-4">$0</h2>
                        <p className="text-gray-500 mb-6">per year</p>

                        <ul className="space-y-2 mb-6 text-left">
                            <li>✔ Trend visualisation with charts</li>
                            <li>✔ Add up to 200 entries</li>
                            <li>✔ Track subscription billing dates</li>
                            <li>✔ Choose preferred currency</li>
                            <li>✔ Email support available</li>
                        </ul>

                        <Link to="/signup">
                            <button className="w-full bg-purple-500 text-white py-2 rounded 
                            cursor-pointer hover:bg-black">
                                Start for free
                            </button>
                        </Link>
                    </div>

                    {/*  PREMIUM */}
                    <div className="bg-white p-6 rounded shadow hover:shadow-lg transition
                     border-2 border-purple-500 hover:border-black">
                        <h3 className="text-xl font-bold mb-2">Premium</h3>
                        <p className="text-gray-500 mb-4">
                            Access to all premium features.
                        </p>

                        <h2 className="text-4xl font-bold mb-4">$50</h2>
                        <p className="text-gray-500 mb-6">per year</p>

                        <ul className="space-y-2 mb-6 text-left">
                            <li>✔ Everything in Basic plan</li>
                            <li>✔ Add up to 1000 entries</li>
                            <li>✔ Advanced charts</li>
                            <li>✔ Export data as CSV</li>
                            <li>✔ Priority support</li>
                        </ul>

                        <Link to="/signup">
                            <button className="w-full bg-purple-500 text-white py-2 rounded 
                            cursor-pointer hover:bg-black">
                                Get started
                            </button>
                        </Link>
                    </div>

                </div>
            </section>
        </div>
    );
}

export default Home;