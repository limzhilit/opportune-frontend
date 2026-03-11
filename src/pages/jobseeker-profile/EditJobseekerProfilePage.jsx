import { useState } from "react";
import DateOfBirth from "../../components/DateOfBirth.jsx";
import LocationSelector from "../../components/LocationSelector.jsx";
import { useEffect } from "react";
import { PhoneInput } from "../../components/PhoneInput.jsx";
import { LinkInputList } from "../../components/LinkInputList.jsx";
import { countryCodes } from "../../models/countryOptions.js";
import Select from "react-select";
import Gender from "../../components/Gender.jsx";
import { ethnicityOptions } from "../../models/ethnicityOptions.jsx";
import { handleEnterKey, focusNextElement } from "../../utils/handleEnterKey.jsx";
import { useNavigate } from "react-router-dom";
import { JOBSEEKER_API } from "../../config/api.js";
import { apiFetch } from "../../utils/apiClient.js";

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
        phone: {
            countryCode: "+353", // Default to Ireland or let auto-detect handle it
            number: "",
        },
        gender: "male",
        ethnicity: "",
        links: [{ label: "", url: "" }]
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { day, month, year } = form.dob;

        const formattedDob =
            day && month && year
                ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                : null;

        const linksMap = {};
        form.links.forEach(l => {
            if (l.label.trim() && l.url.trim()) {
                linksMap[l.label.trim()] = l.url.trim();
            }
        });

        const payload = {
            ...form,
            dob: formattedDob,
            links: linksMap
        };
        console.log("Submitting profile with data:", payload);
        try {
            const response = await apiFetch(`${JOBSEEKER_API}/upsertJobseeker`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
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
        const fetchData = async () => {
            const token = localStorage.getItem("token");
            let hasExistingProfile = false;

            // 1. Fetch existing profile from backend
            if (token) {
                try {
                    const response = await apiFetch(`${JOBSEEKER_API}/getJobseeker`);

                    if (response.ok) {
                        const data = await response.json();
                        if (data) {
                            hasExistingProfile = true;

                            // Map backend data to form state
                            let dobObj = { day: "", month: "", year: "" };
                            if (data.dob) {
                                const [y, m, d] = data.dob.split("-");
                                dobObj = {
                                    day: parseInt(d, 10) || "",
                                    month: parseInt(m, 10) || "",
                                    year: parseInt(y, 10) || ""
                                };
                            }

                            setForm({
                                name: data.name || "",
                                dob: dobObj,
                                location: data.location || "",
                                phone: data.phone || { countryCode: "+353", number: "" },
                                gender: data.gender || "male",
                                ethnicity: data.ethnicity || "",
                                links: data.links && Object.keys(data.links).length > 0
                                    ? Object.entries(data.links).map(([label, url]) => ({ label, url }))
                                    : [{ label: "", url: "" }]
                            });
                            // Ensure at least one empty link field if under limit
                            setForm(prev => {
                                if (prev.links.length < 5 && prev.links[prev.links.length - 1].label !== "") {
                                    return { ...prev, links: [...prev.links, { label: "", url: "" }] };
                                }
                                return prev;
                            });
                        }
                    }
                } catch (err) {
                    console.error("Error fetching jobseeker profile:", err);
                }
            }

            // 2. Only detect location if no profile was found or location is empty
            if (!hasExistingProfile) {
                try {
                    const res = await fetch('https://ipapi.co/json/');
                    if (!res.ok) throw new Error("ipapi.co failed");
                    const data = await res.json();

                    setForm(prev => ({
                        ...prev,
                        phone: {
                            ...prev.phone,
                            countryCode: data.country_calling_code || prev.phone.countryCode
                        },
                        location: prev.location || (data.city && data.country_name ? `${data.city}, ${data.country_name}` : prev.location)
                    }));
                } catch (err) {
                    console.warn("Primary geo detection failed, trying fallback...", err);
                    try {
                        const res = await fetch('http://ip-api.com/json/');
                        const data = await res.json();

                        if (data.status === 'success') {
                            setForm(prev => ({
                                ...prev,
                                location: prev.location || (data.city && data.country ? `${data.city}, ${data.country}` : prev.location)
                            }));
                        }
                    } catch (fallbackErr) {
                        console.error("All geo detection attempts failed", fallbackErr);
                    }
                }
            }
        };

        fetchData();
    }, []);

    const handleBasicChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLocationChange = (location, countryName) => {
        setForm(prev => {
            let updates = { ...prev, location };

            if (countryName) {
                const countryMatch = countryCodes.find(c =>
                    c.name.toLowerCase() === countryName.toLowerCase()
                );
                if (countryMatch) {
                    updates.phone = {
                        ...prev.phone,
                        countryCode: countryMatch.code
                    };
                }
            }
            return updates;
        });
    };

    return (
        <div className="min-h-screen flex flex-col">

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
                        <Gender form={form} setForm={setForm} onKeyDown={handleEnterKey} />

                        <div className="col-span-1 w-full">
                            <Select
                                options={ethnicityOptions}
                                value={ethnicityOptions.find(o => o.value === form.ethnicity)}
                                onChange={(selected, action) => {
                                    setForm({ ...form, ethnicity: selected ? selected.value : "" });
                                    if (action.action === 'select-option') {
                                        // Use a slight timeout to ensure react-select's internal blur/focus logic doesn't conflict
                                        setTimeout(() => {
                                            const explorer = document.activeElement;
                                            if (explorer) focusNextElement(explorer);
                                        }, 50);
                                    }
                                }}
                                onKeyDown={handleEnterKey}
                                placeholder="Ethnicity"
                                classNamePrefix="react-select"
                                isSearchable={true}
                                openMenuOnFocus={true}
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
                            countryCode={form.phone.countryCode}
                            number={form.phone.number}
                            onCountryCodeChange={(code) =>
                                setForm(prev => ({
                                    ...prev,
                                    phone: {
                                        ...prev.phone,
                                        countryCode: code
                                    }
                                }))
                            }
                            onPhoneChange={(number) =>
                                setForm(prev => ({
                                    ...prev,
                                    phone: {
                                        ...prev.phone,
                                        number: number
                                    }
                                }))
                            }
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
