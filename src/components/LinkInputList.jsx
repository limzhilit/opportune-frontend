export function LinkInputList({ links, onChange, onKeyDown }) {
    const handleLinkChange = (index, field, value) => {
        let currentLinks = [...links];
        currentLinks[index] = { ...currentLinks[index], [field]: value };

        // Filter out completely empty entries
        let filteredLinks = currentLinks.filter(l => l.label.trim() !== "" || l.url.trim() !== "");

        // Only enforce uniqueness if we have content
        // In case of Map backend, uniqueness of labels is technically required, 
        // but let's just make sure we don't have empty rows at the bottom except one.

        if (filteredLinks.length < 5) {
            // Check if the last item is empty, if not add an empty one
            const lastItem = currentLinks[currentLinks.length - 1];
            if (lastItem && (lastItem.label.trim() !== "" || lastItem.url.trim() !== "")) {
                currentLinks.push({ label: "", url: "" });
            }
        } else if (currentLinks.length > 5) {
            currentLinks = currentLinks.slice(0, 5);
        }

        onChange(currentLinks);
    };

    return (
        <div className="space-y-3">
            {links.map((link, index) => (
                <div key={index} className="grid grid-cols-2 gap-4">
                    <input
                        name={`link-label-${index}`}
                        placeholder="Label (e.g. LinkedIn)"
                        value={link.label}
                        onChange={(e) => handleLinkChange(index, 'label', e.target.value)}
                        onKeyDown={onKeyDown}
                        maxLength={50}
                        className="col-span-1"
                    />
                    <input
                        name={`link-url-${index}`}
                        placeholder="URL"
                        value={link.url}
                        onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                        onKeyDown={onKeyDown}
                        maxLength={200}
                        className="col-span-1"
                    />
                </div>
            ))}
        </div>
    );
}
