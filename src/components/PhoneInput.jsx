import Select from "react-select";
import { countryCodes } from "../models/countryOptions";
import { focusNextElement } from "../utils/handleEnterKey.jsx";

export function PhoneInput({ countryCode, number, onCountryCodeChange, onPhoneChange, onKeyDown }) {
    return (
        <div className="col-span-1 w-full grid grid-cols-10 gap-4">
            <div className="col-span-3">
                <Select
                    options={countryCodes}
                    value={countryCodes.find(c => c.code === countryCode)}
                    onChange={(selected, action) => {
                        onCountryCodeChange(selected.code);
                        if (action.action === 'select-option') {
                            setTimeout(() => {
                                const active = document.activeElement;
                                if (active) focusNextElement(active);
                            }, 50);
                        }
                    }}
                    onKeyDown={onKeyDown}
                    getOptionLabel={(option) => `${option.name} (${option.code})`}
                    getOptionValue={(option) => option.code}
                    formatOptionLabel={(option, { context }) =>
                        context === 'value' ? option.code : `${option.name} (${option.code})`
                    }
                    classNamePrefix="react-select"
                    isSearchable={true}
                    openMenuOnFocus={true}
                />
            </div>
            <input
                name="number"
                placeholder="Number"
                value={number}
                onChange={(e) => onPhoneChange(e.target.value)}
                onKeyDown={onKeyDown}
                className="col-span-7"
            />
        </div>
    );
}
