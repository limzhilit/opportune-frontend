import Select from "react-select";
import { countryCodes } from "../models/countryOptions";

export function PhoneInput({ countryCode, phone, onCountryCodeChange, onPhoneChange, onKeyDown }) {
    return (
        <div className="col-span-1 w-full grid grid-cols-10 gap-4">
            <div className="col-span-3">
                <Select
                    options={countryCodes}
                    value={countryCodes.find(c => c.code === countryCode)}
                    onChange={(selected) => onCountryCodeChange(selected.code)}
                    onKeyDown={onKeyDown}
                    getOptionLabel={(option) => `${option.name} (${option.code})`}
                    getOptionValue={(option) => option.code}
                    formatOptionLabel={(option, { context }) =>
                        context === 'value' ? option.code : `${option.name} (${option.code})`
                    }
                    classNamePrefix="react-select"
                    isSearchable={true}
                />
            </div>
            <input
                name="phone"
                placeholder="Phone"
                value={phone}
                onChange={(e) => onPhoneChange(e.target.value)}
                onKeyDown={onKeyDown}
                className="col-span-7"
            />
        </div>
    );
}
