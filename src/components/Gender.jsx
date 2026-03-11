
export function Gender({ form, setForm, onKeyDown }) {
  const handleInternalKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      setForm({ ...form, gender: "male" });
    } else if (e.key === "ArrowRight") {
      setForm({ ...form, gender: "female" });
    } else if (e.key === "Enter") {
      if (onKeyDown) onKeyDown(e);
    }
  };

  return (
    <div
      tabIndex="0"
      onKeyDown={handleInternalKeyDown}
      className="flex border border-black overflow-hidden outline-none transition-all cursor-pointer"
    >
      <label className="flex-1 cursor-pointer" onClick={() => setForm({ ...form, gender: "male" })}>
        <input
          type="radio"
          name="gender"
          value="male"
          checked={form.gender === "male"}
          onChange={() => { }}
          className="hidden"
        />
        <div className={`py-2 text-center transition-colors ${form.gender === "male"
          ? "bg-black text-white"
          : "bg-white text-black"
          }`}>
          Male
        </div>
      </label>

      <label className="flex-1 border-l border-black cursor-pointer" onClick={() => setForm({ ...form, gender: "female" })}>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={form.gender === "female"}
          onChange={() => { }}
          className="hidden"
        />
        <div className={`py-2 text-center transition-colors ${form.gender === "female"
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