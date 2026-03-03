import { useState } from "react";
import { Header } from "../../components/Header.jsx";
import DateOfBirth from "../../components/DateOfBirth.jsx";
import LocationSelector from "../../components/LocationSelector.jsx";
import { useEffect } from "react";
import { PhoneInput } from "../../components/PhoneInput.jsx";
import { LinkInputList } from "../../components/LinkInputList.jsx";
import { countryCodes } from "../../models/countryOptions.js";
import Select from "react-select";
import Gender from "../../components/Gender.jsx";
import { ethnicityOptions } from "../../models/ethnicityOptions.jsx";
import { handleEnterKey } from "../../utils/handleEnterKey.jsx";
import { useNavigate } from "react-router-dom";
import { JOBSEEKER_API } from "../../config/api.js";


export function EditJobseekerProfilePage() {

    // In EditJobseekerProfilePage.jsx
    const [form, setForm] = useState({
        name: "",
        dob: {
            day: "",
            month: "",
            year: ""
        },
        location: "", // Ensure location is in the state
        countryCode: "+353", // Default to Ireland or let auto-detect handle it
        phone: "",
        gender: "male",
        ethnicity: "",
        links: [""]
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${JOBSEEKER_API}/createProfile`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify(form)
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Failed to save profile:", errorData);
                alert("Failed to save profile. Check console for details.");
                return;
            }

            const text = await response.text();
            const data = text ? JSON.parse(text) : null;
            console.log("Profile saved successfully:", data);

            navigate("/jobseeker-profile");
        } catch (err) {
            console.error("Error sending profile:", err);
            alert("An error occurred. See console for details.");
        }
    };

    useEffect(() => {
        const detectLocation = async () => {
            try {
                // Try ipapi.co first (provides country_calling_code)
                const res = await fetch('https://ipapi.co/json/');
                if (!res.ok) throw new Error("ipapi.co failed");
                const data = await res.json();

                setForm(prev => ({
                    ...prev,
                    countryCode: data.country_calling_code || prev.countryCode,
                    location: prev.location || (data.city && data.country_name ? `${data.city}, ${data.country_name}` : prev.location)
                }));
            } catch (err) {
                console.warn("Primary geo detection failed, trying fallback...", err);
                try {
                    // Fallback to ip-api.com (reliable for city/country)
                    const res = await fetch('http://ip-api.com/json/');
                    const data = await res.json();

                    if (data.status === 'success') {
                        setForm(prev => ({
                            ...prev,
                            // Note: ip-api doesn't give calling code, so we keep default or prev
                            location: prev.location || (data.city && data.country ? `${data.city}, ${data.country}` : prev.location)
                        }));
                    }
                } catch (fallbackErr) {
                    console.error("All geo detection attempts failed", fallbackErr);
                }
            }
        };

        detectLocation();
    }, []);

    const handleBasicChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLocationChange = (location, countryName) => {
        let updates = { location };

        if (countryName) {
            const countryMatch = countryCodes.find(c =>
                c.name.toLowerCase() === countryName.toLowerCase()
            );
            if (countryMatch) {
                updates.countryCode = countryMatch.code;
            }
        }

        setForm({ ...form, ...updates });
    };



    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 flex flex-col pt-30 pb-12 items-center">
                <form onSubmit={handleSubmit} className="w-full max-w-4xl px-4 space-y-4">

                    {/* BASIC INFO */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Name */}
                        <input
                            name="name"
                            placeholder="Name"
                            value={form.name}
                            onChange={handleBasicChange}
                            onKeyDown={handleEnterKey}
                            autoFocus
                            className="col-span-1 w-full"
                        />

                        <div className="col-span-1 w-full">
                            <DateOfBirth
                                dateOfBirth={form.dob}
                                setDateOfBirth={(updatedDob) =>
                                    setForm({ ...form, dob: updatedDob })
                                }
                                onKeyDown={handleEnterKey}
                            />
                        </div>
                    </div>

                    {/* PERSONAL INFO (Gender & Ethnicity) */}
                    <div className="grid grid-cols-2 gap-4">
                        <Gender form={form} setForm={setForm} />

                        <div className="col-span-1 w-full">
                            <Select
                                options={ethnicityOptions}
                                value={ethnicityOptions.find(o => o.value === form.ethnicity)}
                                onChange={(selected) => setForm({ ...form, ethnicity: selected ? selected.value : "" })}
                                onKeyDown={handleEnterKey}
                                placeholder="Ethnicity"
                                classNamePrefix="react-select"
                                isSearchable={true}
                            />
                        </div>
                    </div>


                    <div className="grid grid-cols-2 gap-4">

                        <div className="col-span-1 w-full">
                            <LocationSelector
                                value={form.location}
                                onChange={handleLocationChange}
                                onKeyDown={handleEnterKey}
                                placeholder="Location"
                            />
                        </div>

                        <PhoneInput
                            countryCode={form.countryCode}
                            phone={form.phone}
                            onCountryCodeChange={(code) => setForm({ ...form, countryCode: code })}
                            onPhoneChange={(phone) => setForm({ ...form, phone })}
                            onKeyDown={handleEnterKey}
                        />
                    </div>

                    <LinkInputList
                        links={form.links}
                        onChange={(links) => setForm({ ...form, links })}
                        onKeyDown={handleEnterKey}
                    />

                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full"
                        >
                            Save Profile
                        </button>
                    </div>

                </form>
            </main>
        </div>
    );
}

export default EditJobseekerProfilePage;

