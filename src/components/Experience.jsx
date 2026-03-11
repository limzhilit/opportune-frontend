import { useNavigate } from "react-router-dom";
import Position from "./Position";
import { emptyPosition } from "../models/profileTemplates.jsx";
import { JOBSEEKER_API } from "../config/api.js";
import { apiFetch } from "../utils/apiClient.js";

export default function Experience({
    exp,
    index,
    form,
    setForm,
    removeExperience,
    hideButtons = false,
    onKeyDown
}) {
    // ... logic remains same
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newExperiences = [...form.experiences];
        newExperiences[index] = { ...newExperiences[index], [name]: value };
        setForm({ ...form, experiences: newExperiences });
    };

    const addPosition = () => {
        const newExperiences = [...form.experiences];
        const newPositions = [...(newExperiences[index].positions || []), emptyPosition()];
        newExperiences[index] = { ...newExperiences[index], positions: newPositions };
        setForm({ ...form, experiences: newExperiences });
    };

    const handleSaveInternal = async () => {
        const isNew = !exp.id;
        const method = isNew ? "POST" : "PUT";
        const url = isNew
            ? `${JOBSEEKER_API}/experience`
            : `${JOBSEEKER_API}/experience/${exp.id}`;

        try {
            const response = await apiFetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(exp)
            });

            if (response.ok) {
                const savedExp = await response.json();
                const updated = [...form.experiences];
                updated[index] = savedExp;
                setForm({ ...form, experiences: updated });
                alert("Saved successfully");
            } else {
                alert("Failed to save");
            }
        } catch (err) {
            console.error("Save error:", err);
        }
    };

    const handleDeleteInternal = async () => {
        if (!exp.id) {
            removeExperience(index);
            return;
        }

        if (window.confirm("Are you sure you want to delete this experience?")) {
            try {
                const response = await apiFetch(`${JOBSEEKER_API}/experience/${exp.id}`, {
                    method: "DELETE"
                });
                if (response.ok) {
                    removeExperience(index);
                } else {
                    alert("Failed to delete");
                }
            } catch (err) {
                console.error("Delete error:", err);
            }
        }
    };

    return (
        <div className="space-y-6 pt-6 first:pt-0">

            <div className="flex gap-4 items-center">
                <input
                    name="organisation"
                    placeholder="Company / Organisation"
                    value={exp.organisation}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                    className="w-full"
                />

                <button
                    type="button"
                    onClick={() => navigate("/jobseeker-profile")}
                >
                    Cancel
                </button>

                {!hideButtons && (
                    <>
                        <button
                            type="button"
                            onClick={handleSaveInternal}
                        >
                            {exp.id ? "Update" : "Save"}
                        </button>

                        <button
                            type="button"
                            onClick={handleDeleteInternal}
                        >
                            Remove
                        </button>
                    </>
                )}
            </div>

            <div className="space-y-4 pl-4 border-l border-black">
                {exp.positions.map((pos, posIndex) => (
                    <Position
                        key={posIndex}
                        pos={pos}
                        expIndex={index}
                        posIndex={posIndex}
                        form={form}
                        setForm={setForm}
                        isFirst={posIndex === 0}
                        onKeyDown={onKeyDown}
                    />
                ))}

                <button
                    type="button"
                    onClick={addPosition}
                >
                    + Add Role
                </button>
            </div>
        </div>
    );
}