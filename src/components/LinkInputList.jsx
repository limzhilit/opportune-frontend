export function LinkInputList({ links, onChange, onKeyDown }) {
    const handleLinkChange = (index, value) => {
        let currentLinks = [...links];
        currentLinks[index] = value;

        // Remove empty strings and enforce uniqueness
        let uniqueLinks = Array.from(new Set(currentLinks.filter(l => l.trim() !== "")));

        // Ensure there's exactly one empty field at the bottom (max 5)
        if (uniqueLinks.length < 5) {
            uniqueLinks.push("");
        }

        // Always have at least one input
        if (uniqueLinks.length === 0) uniqueLinks.push("");

        onChange(uniqueLinks);
    };

    return (
        <div className="space-y-4">
            {links.map((link, index) => (
                <input
                    key={index}
                    name={`link-${index}`}
                    placeholder={index === 0 ? "Portfolio / LinkedIn" : "Additional Link"}
                    value={link}
                    onChange={(e) => handleLinkChange(index, e.target.value)}
                    onKeyDown={onKeyDown}
                    className="w-full"
                />
            ))}
        </div>
    );
}
