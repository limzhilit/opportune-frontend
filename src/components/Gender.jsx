
export function Gender({ form, setForm }) {
  return (
    <div className="flex border overflow-hidden">
      <label className="flex-1">
        <input
          type="radio"
          name="gender"
          value="male"
          checked={form.gender === "male"}
          onChange={() => setForm({ ...form, gender: "male" })}
          className="hidden"
        />
        <div className={`py-2 text-center ${form.gender === "male"
          ? "bg-black text-white"
          : "bg-white text-black"
          }`}>
          Male
        </div>
      </label>

      <label className="flex-1 border-l">
        <input
          type="radio"
          name="gender"
          value="female"
          checked={form.gender === "female"}
          onChange={() => setForm({ ...form, gender: "female" })}
          className="hidden"
        />
        <div className={`py-2 text-center ${form.gender === "female"
          ? "bg-black text-white"
          : "bg-white text-black"
          }`}>
          Female
        </div>
      </label>
    </div>
  );
}
export default Gender;