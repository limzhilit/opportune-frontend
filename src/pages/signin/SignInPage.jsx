import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AUTH_API } from "../../config/api.js";
import { apiFetch } from "../../utils/apiClient.js";



export function SignInPage() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [info, setInfo] = useState("");

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const refreshToken = params.get("refreshToken");
        const activated = params.get("activated");

        if (!token && !activated) return;

        const handleActivation = async () => {
            if (activated) setInfo("Account activated!");

            if (token) {
                localStorage.setItem("token", token);
                if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

                try {
                    const res = await apiFetch(`${AUTH_API}/me`);

                    if (!res.ok) throw new Error("Token invalid");

                    const data = await res.json();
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
                } catch {
                    if (!activated) {
                        setError("Activation token invalid or expired. Please sign in manually.");
                    }
                }
            }
        };

        handleActivation();
    }, [navigate]);

    const handleChange = (e) => {
        const { id, value } = e.target;

        setForm(prevForm => ({
            ...prevForm,
            [id]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setInfo("");

        try {
            const response = await apiFetch(`${AUTH_API}/sign-in`, {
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
                if (data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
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

                            <div className="flex justify-end">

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