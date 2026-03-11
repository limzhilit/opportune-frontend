import {Link, useNavigate} from "react-router-dom";
import {useState, useEffect} from "react";


export function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLogout, setShowLogout] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setShowLogout(false);
        navigate("/");
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white ">
            <div className="mx-8 my-4 flex items-center justify-between">
                <Link to={isLoggedIn ? "/jobseeker-profile" : "/"}>
                    <p className="text-black text-4xl ">Opportune</p>
                </Link>

                {isLoggedIn && (
                    <div 
                        className="relative"
                        onMouseEnter={() => setShowLogout(true)}
                        onMouseLeave={() => setShowLogout(false)}
                    >
                        {/* User Icon - Triggers hover and links to profile */}
                        <Link 
                            to="/jobseeker-profile"
                            className="w-10 h-10 border border-black flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                            <svg 
                                width="24" 
                                height="24" 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="1.5"
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                            >
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </Link>
                        
                        {showLogout && (
                            <div className="absolute top-10 right-0 pt-2 flex flex-col">
                                <Link 
                                    to="/jobseeker-profile"
                                    onClick={() => setShowLogout(false)}
                                    className="bg-white border border-black border-b-0 px-6 py-2 hover:bg-black hover:text-white transition-colors whitespace-nowrap min-w-[140px] text-center"
                                >
                                    Profile
                                </Link>
                                <button 
                                    onClick={handleLogout}
                                    className="bg-white border border-black px-6 py-2 hover:bg-black hover:text-white transition-colors whitespace-nowrap min-w-[140px]"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
}