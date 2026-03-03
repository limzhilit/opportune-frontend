import {days, months, years} from "../../models/dateOptions.jsx";

export function BasicInfo() {
    {/* BASIC INFO */}
    <div className="space-y-4">

        <div className="grid grid-cols-6 gap-4">
            {/* Name */}
            <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleBasicChange}
                className="col-span-3 w-full px-4 py-2 border text-lg "
            />

            {/* Day */}
            <select
                value={form.dob.day}
                onChange={(e) => setForm({ ...form, dob: { ...form.dob, day: e.target.value } })}
                className="col-span-1 "
            >
                <option value="">DD</option>
                {days.map(d => (
                    <option key={d} value={d}>{d}</option>
                ))}
            </select>

            {/* Month */}
            <select
                value={form.dob.month}
                onChange={(e) => setForm({ ...form, dob: { ...form.dob, month: e.target.value } })}
                className="col-span-1 "
            >
                <option value="">MM</option>
                {months.map((m, i) => (
                    <option key={i} value={i + 1}>{m}</option>
                ))}
            </select>

            {/* Year */}
            <select
                value={form.dob.year}
                onChange={(e) => setForm({ ...form, dob: { ...form.dob, year: e.target.value } })}
                className="col-span-1"
            >
                <option value="">YYYY</option>
                {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                ))}
            </select>
        </div>

        <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleBasicChange}
            className="w-full "
        />

        <input
            name="links"
            placeholder="Links"
            value={form.links}
            onChange={handleBasicChange}
            className="w-full "
        />

    </div>
}