import AsyncSelect from 'react-select/async';

const LocationSelector = ({ value, onChange, onKeyDown, placeholder = "Location" }) => {

  // Fetch suggestions from Photon API
  const loadOptions = async (inputValue) => {
    if (!inputValue) return [];

    try {
      const response = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(inputValue)}&limit=5`
      );
      const data = await response.json();

      return data.features.map((feature) => {
        const city = feature.properties.city || feature.properties.name || "";
        const country = feature.properties.country || "";

        // Build a clean label: City, Country
        const label = [city, country]
          .filter(Boolean)
          .join(", ");

        return {
          label: label,
          value: label, // Store the full string as value
          country: country // Pass country for sync
        };
      });
    } catch (error) {
      console.error("Error fetching locations:", error);
      return [];
    }
  };

  return (
    <AsyncSelect
      cacheOptions
      loadOptions={loadOptions}
      defaultOptions={[]}
      value={value ? { label: value, value: value } : null}
      onChange={(selected) => {
        if (selected) {
          onChange(selected.value, selected.country);
        } else {
          onChange("", "");
        }
      }}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      classNamePrefix="react-select"
      className="w-full"
      noOptionsMessage={({ inputValue }) =>
        !inputValue ? "Type to search..." : "No locations found"
      }
    />
  );
};

export default LocationSelector;
