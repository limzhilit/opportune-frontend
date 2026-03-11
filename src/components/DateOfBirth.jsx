import Select from "react-select";
import { days, months, years } from "../models/dateOptions";
import { focusNextElement } from "../utils/handleEnterKey.jsx";

/**
 * DateOfBirth Component
 *
 * Controlled component using react-select.
 */
export default function DateOfBirth({ dateOfBirth, setDateOfBirth, onKeyDown }) {

    const maxDay =
        dateOfBirth.month
            ? new Date(
                dateOfBirth.year || new Date().getFullYear(),
                dateOfBirth.month,
                0
            ).getDate()
            : 31;

    const filteredDays = days
        .filter((d) => d <= maxDay)
        .map(d => ({ value: d, label: d.toString() }));

    const monthOptions = months.map((m, i) => ({ value: i + 1, label: m }));
    const yearOptions = years.map(y => ({ value: y, label: y.toString() }));

    const handleChange = (field, selected, action) => {
        const value = selected ? selected.value : "";
        const updated = {
            ...dateOfBirth,
            [field]: value,
        };

        const recalculatedMax =
            updated.month && updated.year
                ? new Date(updated.year, updated.month, 0).getDate()
                : 31;

        if (updated.day > recalculatedMax) {
            updated.day = "";
        }

        setDateOfBirth(updated);

        if (action?.action === 'select-option') {
            setTimeout(() => {
                const active = document.activeElement;
                if (active) focusNextElement(active);
            }, 50);
        }
    };

    return (
        <div className="grid grid-cols-10 gap-4 w-full">
            <div className="col-span-3">
                <Select
                    value={filteredDays.find(d => d.value === dateOfBirth.day) || null}
                    onChange={(selected, action) => handleChange("day", selected, action)}
                    onKeyDown={onKeyDown}
                    options={filteredDays}
                    placeholder="Day"
                    classNamePrefix="react-select"
                    isSearchable={true}
                    openMenuOnFocus={true}
                />
            </div>

            <div className="col-span-4">
                <Select
                    value={monthOptions.find(m => m.value === dateOfBirth.month) || null}
                    onChange={(selected, action) => handleChange("month", selected, action)}
                    onKeyDown={onKeyDown}
                    options={monthOptions}
                    placeholder="Month"
                    classNamePrefix="react-select"
                    isSearchable={true}
                    openMenuOnFocus={true}
                />
            </div>

            <div className="col-span-3">
                <Select
                    value={yearOptions.find(y => y.value === dateOfBirth.year) || null}
                    onChange={(selected, action) => handleChange("year", selected, action)}
                    onKeyDown={onKeyDown}
                    options={yearOptions}
                    placeholder="Year"
                    classNamePrefix="react-select"
                    isSearchable={true}
                    openMenuOnFocus={true}
                />
            </div>
        </div>
    );
}