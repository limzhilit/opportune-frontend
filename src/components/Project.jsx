export default function Project({
                                    proj,
                                    expIndex,
                                    posIndex,
                                    projIndex,
                                    form,
                                    setForm
                                }) {

    const handleChange = (e) => {
        const updated = [...form.experiences];
        updated[expIndex]
            .positions[posIndex]
            .projects[projIndex][e.target.name] = e.target.value;

        setForm({ ...form, experiences: updated });
    };

    return (
        <div className="border p-4 space-y-4 mt-4">

            <input
                name="name"
                placeholder="Project Name"
                value={proj.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

            <input
                name="location"
                placeholder="Location"
                value={proj.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

            <textarea
                name="description"
                maxLength="300"
                placeholder="Description"
                value={proj.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

        </div>
    );
}