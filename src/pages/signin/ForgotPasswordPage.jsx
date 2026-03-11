import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "../../components/Header.jsx";
import { AUTH_API } from "../../config/api.js";
import { apiFetch } from "../../utils/apiClient.js";

export function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await apiFetch(`${AUTH_API}/forgot-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            const data = await response.json();
            if (response.ok) {
                setMessage(data.message);
            } else {
                setError(data.error || "Failed to request reset link.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border"
                                required
                                placeholder="Email"
                            />


                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Sending..." : "Request Reset Link"}
                            </button>

                            <div className="min-h-5">
                                {message && (
                                    <p className="text-black text-sm">
                                        {message}
                                    </p>
                                )}
                                {error && (
                                    <p className="text-red-500 text-sm">
                                        {error}
                                    </p>
                                )}
                                {!message && !error && (
                                    <p className="text-sm opacity-0">placeholder</p>
                                )}
                            </div>


                            <div className="flex justify-center">
                                <Link to="/sign-in" className="text-sm border-b border-white hover:border-black transition-colors">
                                    Back to Sign In
                                </Link>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </>
    );
}
