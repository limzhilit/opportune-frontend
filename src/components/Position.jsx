import Project from "./Project";
import { emptyProject } from "../models/profileTemplates";

export default function Position({
    pos,
    expIndex,
    posIndex,
    form,
    setForm,
    isFirst,
    onKeyDown
}) {
    // ... logic remains same
    const handleChange = (e) => {
        const { name, value } = e.target;
        const newExperiences = [...form.experiences];
        const newPositions = [...newExperiences[expIndex].positions];
        newPositions[posIndex] = { ...newPositions[posIndex], [name]: value };
        newExperiences[expIndex] = { ...newExperiences[expIndex], positions: newPositions };
        setForm({ ...form, experiences: newExperiences });
    };

    const addProject = () => {
        const newExperiences = [...form.experiences];
        const newPositions = [...newExperiences[expIndex].positions];
        const newProjects = [...(newPositions[posIndex].projects || []), emptyProject()];
        newPositions[posIndex] = { ...newPositions[posIndex], projects: newProjects };
        newExperiences[expIndex] = { ...newExperiences[expIndex], positions: newPositions };
        setForm({ ...form, experiences: newExperiences });
    };

    const removePosition = () => {
        const newExperiences = [...form.experiences];
        const newPositions = newExperiences[expIndex].positions.filter((_, i) => i !== posIndex);
        newExperiences[expIndex] = { ...newExperiences[expIndex], positions: newPositions };
        setForm({ ...form, experiences: newExperiences });
    };

    return (
        <div className={`space-y-4 ${!isFirst ? "pt-10 mt-10 border-t border-gray-100" : ""}`}>
            <div className="flex gap-4 items-center">
                <input
                    name="title"
                    placeholder="Position"
                    value={pos.title}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                    className="flex-grow"
                />

                <input
                    type="number"
                    name="yearStart"
                    placeholder="Start Year"
                    value={pos.yearStart || ""}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                    className="w-24"
                />
                <input
                    type="number"
                    name="yearEnd"
                    placeholder="End Year"
                    value={pos.yearEnd || ""}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                    className="w-24"
                />

                <button
                    type="button"
                    onClick={removePosition}
                >
                    Remove
                </button>
            </div>

            <textarea
                name="description"
                placeholder="Description"
                value={pos.description}
                onChange={handleChange}
                onKeyDown={onKeyDown}
                className="w-full"
            />

            <div className="space-y-4 pl-4 border-l border-black">
                {pos.projects.map((proj, projIndex) => (
                    <Project
                        key={projIndex}
                        proj={proj}
                        expIndex={expIndex}
                        posIndex={posIndex}
                        projIndex={projIndex}
                        form={form}
                        setForm={setForm}
                        isFirst={projIndex === 0}
                        onKeyDown={onKeyDown}
                    />
                ))}

                <button
                    type="button"
                    onClick={addProject}
                >
                    + Add Project
                </button>
            </div>
        </div>
    );
}