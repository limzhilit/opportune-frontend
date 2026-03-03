import Position from "./Position";
import {emptyPosition} from "../models/profileTemplates.jsx";

export default function Experience({
                                       exp,
                                       index,
                                       form,
                                       setForm,
                                       removeExperience
                                   }) {

    const handleChange = (e) => {
        const updated = [...form.experiences];
        updated[index][e.target.name] = e.target.value;
        setForm({ ...form, experiences: updated });
    };

    const addPosition = () => {
        const updated = [...form.experiences];
        updated[index].positions.push(emptyPosition);
        setForm({ ...form, experiences: updated });
    };

    return (
        <div className="border p-4 space-y-4">

            <div className="flex justify-between">
                <h3 className="font-semibold">
                    Experience #{index + 1}
                </h3>

                <button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="text-red-500"
                >
                    Remove
                </button>
            </div>

            <input
                name="organisation"
                placeholder="Organisation"
                value={exp.organisation}
                onChange={handleChange}
                className="w-full px-4 py-2 border"
            />

            <button
                type="button"
                onClick={addPosition}
                className="px-4 py-2 border"
            >
                + Add Position
            </button>

            {exp.positions.map((pos, posIndex) => (
                <Position
                    key={posIndex}
                    pos={pos}
                    expIndex={index}
                    posIndex={posIndex}
                    form={form}
                    setForm={setForm}
                />
            ))}

        </div>
    );
}