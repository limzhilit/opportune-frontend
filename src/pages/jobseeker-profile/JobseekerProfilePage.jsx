import { useEffect, useState } from "react";
import { JOBSEEKER_API } from "../../config/api.js";
import { Link } from "react-router-dom";
import { apiFetch } from "../../utils/apiClient.js";
import { formatValue } from "../../utils/formatValue.js";

export function JobseekerProfilePage() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            setError("");
            try {
                // Fetch profile and experiences in parallel
                const [profileRes, expRes] = await Promise.all([
                    apiFetch(`${JOBSEEKER_API}/getJobseeker`),
                    apiFetch(`${JOBSEEKER_API}/experience`)
                ]);

                if (!profileRes.ok) {
                    if (profileRes.status === 404) {
                        setProfile(null);
                        return;
                    }
                    throw new Error(`Profile fetch failed: ${profileRes.status}`);
                }

                const profileData = await profileRes.json();
                let experiences = [];

                if (expRes.ok) {
                    experiences = await expRes.json();
                    
                    // Helper to get a numeric value for yearEnd to allow sorting (Present = infinity)
                    const getSortYear = (y) => (y ? parseInt(y, 10) : 9999);

                    // 1. Sort positions within EACH experience (recent first)
                    experiences.forEach(exp => {
                        if (exp.positions) {
                            exp.positions.sort((a, b) => {
                                const endA = getSortYear(a.yearEnd);
                                const endB = getSortYear(b.yearEnd);
                                if (endA !== endB) return endB - endA;
                                return (parseInt(b.yearStart, 10) || 0) - (parseInt(a.yearStart, 10) || 0);
                            });
                        }
                    });

                    // 2. Sort experiences by their most recent position
                    experiences.sort((a, b) => {
                        const maxA = Math.max(...(a.positions?.map(p => getSortYear(p.yearEnd)) || [0]));
                        const maxB = Math.max(...(b.positions?.map(p => getSortYear(p.yearEnd)) || [0]));
                        return maxB - maxA;
                    });
                }

                setProfile({
                    ...profileData,
                    experiences: experiences
                });
            } catch (err) {
                console.error("Error fetching profile details:", err);
                setError(err.message || "Failed to load profile.");
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span>Loading...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                <span className="text-red-500">{error}</span>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                <span>No profile found. Let's create one!</span>
                <Link to="/edit-jobseeker-profile">
                    <button>Create Profile</button>
                </Link>
            </div>
        );
    }

    const calculateAge = (dobString) => {
        if (!dobString) return null;
        const birthDate = new Date(dobString);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const age = calculateAge(profile.dob);

    const handleDeleteExperience = async (id) => {
        if (!window.confirm("Delete this experience?")) return;
        try {
            const res = await apiFetch(`${JOBSEEKER_API}/experience/${id}`, {
                method: "DELETE"
            });
            if (res.ok) {
                setProfile(prev => ({
                    ...prev,
                    experiences: prev.experiences.filter(e => e.id !== id)
                }));
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="min-h-screen flex flex-col pt-32 pb-24 items-center">
            <div className="w-full max-w-5xl px-8 space-y-16">
                {/* Header Section */}
                <div className="flex flex-row items-center justify-between border-b border-black pb-8 ">
                    <h1 className="m-0 text-4xl font-medium tracking-tight flex-shrink-0">
                        {profile.name}
                    </h1>

                    <div className="flex-grow px-12 flex justify-between text-sm tracking-wide">
                        <div className="flex flex-col gap-1">
                            <span>{age ? `${age} years` : "Age N/A"}</span>
                            <span>{profile.location || "No Location"}</span>
                            <span className="capitalize">{profile.gender} / {profile.ethnicity || "Ethnicity N/A"}</span>
                            <span>{profile.phone?.countryCode} {profile.phone?.number}</span>
                        </div>

                        {profile.links && Object.keys(profile.links).length > 0 && (
                            <div className="flex flex-col gap-1 text-right">
                                {Object.entries(profile.links).map(([label, url], idx) => (
                                    <a
                                        key={idx}
                                        href={url.startsWith('http') ? url : `https://${url}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        <span>{label}</span>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    <Link to="/edit-jobseeker-profile" className="flex-shrink-0">
                        <button>
                            Edit
                        </button>
                    </Link>
                </div>

                {/* Experience Section */}
                {profile.experiences && profile.experiences.length > 0 && (
                    <div className="space-y-8">
                        <div className="space-y-10">
                            {profile.experiences.map((exp, idx) => (
                                <div key={idx} className="space-y-4 ">
                                    <div className="flex justify-between items-center">
                                        <h2>{exp.organisation}</h2>
                                        <div className="space-x-4">
                                            <Link
                                                to="/edit-experience"
                                                state={{ initialData: exp }}
                                            >
                                                <button>
                                                    Edit
                                                </button>
                                            </Link>
                                            <button
                                                onClick={() => handleDeleteExperience(exp.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-6 pl-4 border-l border-gray-100">
                                        {exp.positions?.map((pos, pIdx) => (
                                            <div key={pIdx} className="space-y-2">
                                                <div className="flex items-baseline gap-3">
                                                    <span className="font-medium">{pos.title}</span>
                                                    {(pos.yearStart || pos.yearEnd) && (
                                                        <span className="text-xs text-gray-400 tracking-wide">
                                                            ({pos.yearStart} — {pos.yearEnd || "Present"})
                                                        </span>
                                                    )}
                                                </div>
                                                <span className="text-sm text-gray-600 block">{pos.description}</span>
                                                {pos.projects?.map((proj, prIdx) => (
                                                    <div key={prIdx} className="pl-4 mt-2 text-sm border-l border-gray-100">
                                                        <span className="italic block">{proj.name}{proj.location ? ` — ${proj.location}` : ""}</span>
                                                        <span className="text-gray-500 block">{proj.description}</span>
                                                        <div className="text-xs text-gray-400 tracking-wide space-x-3 mt-1">
                                                            <span>{proj.skills?.join(", ")}</span>
                                                            {proj.managedHeadCount > 0 && (
                                                                <span>• Team: {proj.managedHeadCount}</span>
                                                            )}
                                                            {proj.projectValue > 0 && (
                                                                <span>• Value: ${formatValue(proj.projectValue)}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}




                <Link to="/edit-experience">
                    <button className="text-sm">
                        Add Experience +
                    </button>
                </Link>
            </div>
        </div >
    );
}
