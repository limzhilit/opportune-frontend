// Project Template
export const emptyProject = () => ({
    name: "",
    location: "",
    description: "",
    yearStart: "",
    yearEnd: "",
    skills: [""],          // max 5 skills (backend constraint)
    managedHeadCount: 0,   // @PositiveOrZero
    projectValue: 0        // @PositiveOrZero
});


// Position Template
export const emptyPosition = () => ({
    title: "",
    description: "",
    projects: [emptyProject()]
});


// Experience Template
export const emptyExperience = () => ({
    organisation: "",
    positions: [emptyPosition()]
});


// Full Profile Template (optional but recommended)
export const emptyProfile = () => ({
    name: "",
    age: "",
    phone: "",
    links: [""],            // max 5 links
    experiences: []         // max 20 experiences
});