import React, { useState } from 'react';
import AsyncSelect from 'react-select/async';
import { focusNextElement } from '../utils/handleEnterKey.jsx';

const LocationSelector = ({ value, onChange, onKeyDown, placeholder = "Location" }) => {
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch suggestions from Photon API
  const loadOptions = async (inputValue) => {
    const query = inputValue || searchQuery || value;
    if (!query) return [];

    try {
      const response = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5`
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

  const handleFocus = (e) => {
    if (value) {
      setSearchQuery(value);
      const input = e.target;
      setTimeout(() => {
        if (input && input.setSelectionRange) {
          input.setSelectionRange(value.length, value.length);
        }
      }, 0);
    }
  };

  return (
    <AsyncSelect
      cacheOptions
      loadOptions={loadOptions}
      defaultOptions={[]}
      value={value ? { label: value, value: value } : null}
      inputValue={searchQuery}
      onInputChange={(val, { action }) => {
        if (action === "input-change") setSearchQuery(val);
        else if (action === "menu-close" || action === "input-blur") setSearchQuery("");
      }}
      onFocus={handleFocus}
      onChange={(selected, action) => {
        if (selected) {
          onChange(selected.value, selected.country);
        } else {
          onChange("", "");
        }

        if (action.action === 'select-option') {
          setTimeout(() => {
            const active = document.activeElement;
            if (active) focusNextElement(active);
          }, 50);
        }
      }}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      classNamePrefix="react-select"
      className="w-full"
      openMenuOnFocus={true}
      noOptionsMessage={({ inputValue }) =>
        !inputValue ? "Type to search..." : "No locations found"
      }
    />
  );
};

export default LocationSelector;
