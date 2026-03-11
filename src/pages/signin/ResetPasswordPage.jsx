import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Header } from "../../components/Header.jsx";
import { AUTH_API } from "../../config/api.js";
import { apiFetch } from "../../utils/apiClient.js";

export function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const navigate = useNavigate();

    const [form, setForm] = useState({
        newPassword: "",
        confirmPassword: ""
    });
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (form.newPassword !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await apiFetch(`${AUTH_API}/reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    token,
                    newPassword: form.newPassword
                })
            });

            const data = await response.json();
            if (response.ok) {
                setMessage(data.message);
                setTimeout(() => navigate("/sign-in"), 3000);
            } else {
                setError(data.error || "Failed to reset password.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <p className="text-red-600 mb-4">Invalid reset link. No token found.</p>
                <Link to="/sign-in" className="border-b border-black pb-0.5">Go back to Sign In</Link>
            </div>
        );
    }

    return (
        <>
            <title>Opportune</title>
            <div className="min-h-screen flex flex-col">

                <main className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md px-4 text-center">

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <input
                                id="newPassword"
                                type="password"
                                value={form.newPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border"
                                required
                                minLength={8}
                                placeholder="New Password"
                            />

                            <input
                                id="confirmPassword"
                                type="password"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border"
                                required
                                minLength={8}
                                placeholder="Confirm New Password"
                            />

                            <div className="min-h-5">
                                {message && (
                                    <p className="text-black text-sm">
                                        {message} Redirecting...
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

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Resetting..." : "Update Password"}
                            </button>
                        </form>
                    </div>
                </main>
            </div>
        </>
    );
}
