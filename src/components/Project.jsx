export default function Project({
    proj,
    expIndex,
    posIndex,
    projIndex,
    form,
    setForm,
    isFirst,
    onKeyDown
}) {
    // ... logic remains same
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        let finalValue = value;

        if (name === 'skills') {
            finalValue = value.split(',').map(s => s.trim());
        } else if (type === 'number') {
            finalValue = parseInt(value, 10) || 0;
        }

        const newExperiences = [...form.experiences];
        const newPositions = [...newExperiences[expIndex].positions];
        const newProjects = [...newPositions[posIndex].projects];
        
        newProjects[projIndex] = { ...newProjects[projIndex], [name]: finalValue };
        newPositions[posIndex] = { ...newPositions[posIndex], projects: newProjects };
        newExperiences[expIndex] = { ...newExperiences[expIndex], positions: newPositions };
        
        setForm({ ...form, experiences: newExperiences });
    };

    const removeProject = () => {
        const newExperiences = [...form.experiences];
        const newPositions = [...newExperiences[expIndex].positions];
        const newProjects = newPositions[posIndex].projects.filter((_, i) => i !== projIndex);
        
        newPositions[posIndex] = { ...newPositions[posIndex], projects: newProjects };
        newExperiences[expIndex] = { ...newExperiences[expIndex], positions: newPositions };
        
        setForm({ ...form, experiences: newExperiences });
    };

    return (
        <div className="space-y-4 pt-4 border-t border-gray-100 first:border-0 first:pt-0">
            <div className="flex gap-4 items-center">
                <input
                    name="name"
                    placeholder="Project Name"
                    value={proj.name}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                    className="w-full"
                />
                <button
                    type="button"
                    onClick={removeProject}
                >
                    Remove
                </button>
            </div>

            <input
                name="location"
                placeholder="Location"
                value={proj.location}
                onChange={handleChange}
                onKeyDown={onKeyDown}
                className="w-full"
            />


            <textarea
                name="description"
                maxLength="300"
                placeholder="Description"
                value={proj.description}
                onChange={handleChange}
                onKeyDown={onKeyDown}
                className="w-full"
            />

            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <input
                        type="number"
                        name="managedHeadCount"
                        placeholder="Team Size"
                        value={proj.managedHeadCount || ""}
                        onChange={handleChange}
                        onKeyDown={onKeyDown}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <input
                        type="number"
                        name="projectValue"
                        placeholder="Project Value ($k)"
                        value={proj.projectValue || ""}
                        onChange={handleChange}
                        onKeyDown={onKeyDown}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <input
                    name="skills"
                    placeholder="Key Skills (comma separated)"
                    value={proj.skills?.join(", ") || ""}
                    onChange={handleChange}
                    onKeyDown={onKeyDown}
                />
            </div>
        </div>
    );
}