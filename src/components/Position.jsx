import Project from "./Project";

export default function Position({
                                     pos,
                                     expIndex,
                                     posIndex,
                                     form,
                                     setForm
                                 }) {

    const handleChange = (e) => {
        const updated = [...form.experiences];
        updated[expIndex].positions[posIndex][e.target.name] = e.target.value;
        setForm({ ...form, experiences: updated });
    };

    const addProject = () => {
        const updated = [...form.experiences];
        updated[expIndex].positions[posIndex].projects.push(emptyProject);
        setForm({ ...form, experiences: updated });
    };

    return (
        <div className="border p-4 space-y-4 mt-4">

            <input
                name="title"
                placeholder="Position Title"
                value={pos.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

            <textarea
                name="description"
                placeholder="Position Description"
                value={pos.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

            <button
                type="button"
                onClick={addProject}
                className="px-4 py-2 border"
            >
                + Add Project
            </button>

            {pos.projects.map((proj, projIndex) => (
                <Project
                    key={projIndex}
                    proj={proj}
                    expIndex={expIndex}
                    posIndex={posIndex}
                    projIndex={projIndex}
                    form={form}
                    setForm={setForm}
                />
            ))}

        </div>
    );
}