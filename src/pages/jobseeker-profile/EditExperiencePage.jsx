import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { JOBSEEKER_API } from "../../config/api.js";
import Experience from "../../components/Experience.jsx";
import { emptyExperience } from "../../models/profileTemplates.jsx";
import { apiFetch } from "../../utils/apiClient.js";

import { handleEnterKey } from "../../utils/handleEnterKey.jsx";

export function EditExperiencePage() {
    const navigate = useNavigate();
    const location = useLocation();

    // Get initial data from location state (for editing) or use empty (for adding)
    const [experience, setExperience] = useState(location.state?.initialData || emptyExperience());
    const [saving, setSaving] = useState(false);

    const handleSave = async (e) => {
        if (e) e.preventDefault();
        setSaving(true);
        // ... logic remains same
        const isNew = !experience.id;
        const method = isNew ? "POST" : "PUT";
        const url = isNew
            ? `${JOBSEEKER_API}/experience`
            : `${JOBSEEKER_API}/experience/${experience.id}`;

        try {
            const response = await apiFetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(experience)
            });

            if (response.ok) {
                navigate("/jobseeker-profile");
            } else {
                alert("Failed to save experience");
            }
        } catch (err) {
            console.error("Save error:", err);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col pt-30 pb-12 items-center">
            <form onSubmit={handleSave} className="w-full max-w-4xl px-8 space-y-12">
                <div className="space-y-12">
                    <Experience
                        exp={experience}
                        index={0}
                        form={{ experiences: [experience] }}
                        setForm={(newForm) => setExperience(newForm.experiences[0])}
                        removeExperience={() => navigate("/jobseeker-profile")}
                        hideButtons={true}
                        onKeyDown={handleEnterKey}
                    />

                    <div className="flex flex-col pt-8">
                        <button
                            type="submit"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : (experience.id ? "Update Experience" : "Save Experience")}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
