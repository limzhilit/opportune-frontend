import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "../../components/Header.jsx";
import { AUTH_API } from "../../config/api.js";



export function SignInPage() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
        rememberMe: false
    });

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const activated = params.get("activated");

        if (activated) setInfo("Account activated!");

        if (token) {
            // Auto-login
            localStorage.setItem("token", token);

            // Fetch user profile info to decide redirect
            fetch(`${AUTH_API}/me`, {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then(res => {
                    if (!res.ok) {
                        throw new Error("Token invalid or user not found");
                    }
                    return res.json();
                })
                .then(data => {
                    const lastRole = data.lastActiveRole || "CANDIDATE";
                    if (data.hasCandidateProfile && data.hasEmployerProfile) {
                        navigate(lastRole === "EMPLOYER" ? "/employer-dashboard" : "/jobseeker-profile");
                    } else if (data.hasCandidateProfile) {
                        navigate("/jobseeker-profile");
                    } else if (data.hasEmployerProfile) {
                        navigate("/employer-dashboard");
                    } else {
                        navigate("/onboarding");
                    }
                })
                .catch(() => {
                    // token invalid or expired → show sign-in
                    setError("Activation token invalid or expired. Please sign in manually.");
                });
        }
    }, []);

    const [error, setError] = useState("");
    const [info, setInfo] = useState("");

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setForm({
            ...form,
            [id]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setInfo("");

        try {
            const response = await fetch(`${AUTH_API}/sign-in`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            const text = await response.text();
            const data = text ? JSON.parse(text) : {};

            if (!response.ok) {
                console.error("Sign-in error details:", data);
                setError(data.error || data.message || "Email or password is incorrect.");
                return;
            }

            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("lastActiveRole", data.lastActiveRole || "CANDIDATE");

                const navigateTo = data.hasEmployerProfile && data.lastActiveRole === "EMPLOYER"
                    ? "/employer-dashboard"
                    : data.hasCandidateProfile
                        ? "/jobseeker-profile"
                        : "/onboarding";

                navigate(navigateTo);
            } else if (data.message) {
                // Show activation email message
                setInfo(data.message);
            }

        } catch (err) {
            console.error("Fetch error:", err);
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <>
            <title>Opportune</title>
            <div className="min-h-screen flex flex-col">
                <Header />

                <main className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md px-4 text-center">

                        <form className="space-y-4" onSubmit={handleSubmit}>

                            <input
                                id="email"
                                type="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border"
                                required
                            />

                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border"
                                minLength={8}
                                required
                            />


                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 gap-1 text-left">
                                    <input
                                        id="rememberMe"
                                        type="checkbox"
                                        checked={form.rememberMe}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="rememberMe" className="text-sm select-none">
                                        Remember me
                                    </label>
                                </div>
                                <Link to="/forgot-password" title="Forgot password"
                                    className="text-sm border-b border-white hover:border-black transition-colors">
                                    Forgot Password
                                </Link>
                            </div>

                            <button
                                type="submit"
                                className="w-full px-4 py-2 border"
                            >
                                Sign In
                            </button>

                            <div className="min-h-5">
                                {error && (
                                    <p className="text-red-500 text-sm">
                                        {error}
                                    </p>
                                )}
                                {info && (
                                    <p className="text-black text-sm">
                                        {info}
                                    </p>
                                )}
                                {!error && !info && (
                                    <p className="text-sm opacity-0">placeholder</p>
                                )}
                            </div>


                        </form>

                    </div>
                </main>
            </div>
        </>
    );
}