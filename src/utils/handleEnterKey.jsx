/**
 * Functional utility to find and focus the next element in the form.
 * @param {HTMLElement} currentTarget - the element currently holding focus.
 */
export const focusNextElement = (currentTarget) => {
  const form = currentTarget.closest("form");
  if (!form) return;

  const focusableSelector = 'input:not([type="hidden"]), select, textarea, button, [tabindex="0"]';
  const allElements = Array.from(form.querySelectorAll(focusableSelector));

  const visibleFocusable = allElements.filter((el) => {
    if (el.disabled || el.tabIndex < 0) return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    
    // Force inclusions of react-select inputs which might have 0 offset but are functional
    const isRS = el.id?.includes("react-select") || el.classList?.contains("react-select__input") || el.name?.includes("react-select");
    if (isRS) return true;
    
    return el.offsetWidth > 0 || el.offsetHeight > 0;
  });

  const currentIndex = visibleFocusable.indexOf(currentTarget);
  console.log("Enter Navigation:", {
    current: currentTarget.name || currentTarget.id || currentTarget.tagName,
    index: currentIndex,
    totalVisible: visibleFocusable.length
  });

  if (currentIndex > -1 && currentIndex < visibleFocusable.length - 1) {
    const nextElement = visibleFocusable[currentIndex + 1];
    console.log("Next element to focus:", nextElement.name || nextElement.id || nextElement.tagName);
    
    nextElement.focus();
    
    // If it's a container or something wrapping a select, try to focus the inner input
    if (nextElement.tagName !== "INPUT" && nextElement.querySelector) {
       const innerRS = nextElement.querySelector('input[id*="react-select"], .react-select__input');
       if (innerRS) innerRS.focus();
    }
  } else {
    console.log("No next element found or at end of form");
  }
};

/**
 * Utility to enable Enter-key navigation between form fields.
 */
export const handleEnterKey = (e) => {
  if (e.key !== "Enter") return;

  const target = e.target;
  
  if (target.tagName === "BUTTON") return;
  if (target.tagName === "TEXTAREA" && !e.shiftKey) return;

  const isMenuOpen = target.getAttribute("aria-expanded") === "true";
  const isRSInput = target.id?.includes("react-select") || 
                    target.classList?.contains("react-select__input") ||
                    target.getAttribute("role") === "combobox";

  if (isRSInput && isMenuOpen) {
    // 1. Check aria attribute (standard way)
    const activeDesc = target.getAttribute("aria-activedescendant");
    const hasAriaActive = activeDesc && activeDesc !== "";
    
    // 2. Check CSS class (failsafe way)
    const hasFocusedOption = !!document.body.querySelector('.react-select__option--is-focused');
    
    // 3. Check for 'No options' message
    const hasNoOptionsMessage = !!document.body.querySelector('.react-select__no-options-message');

    console.log("RS Enter Debug:", { hasAriaActive, hasFocusedOption, hasNoOptionsMessage });

    // If there's an actual option highlighted, DON'T jump (let RS select)
    if (hasAriaActive || hasFocusedOption) {
      return;
    }
    
    // Otherwise, if the menu is open but empty (No options message), we CAN jump
    if (!hasNoOptionsMessage) {
      // If we're not sure, return early to be safe
      return;
    }
  }

  e.preventDefault();
  focusNextElement(target);
};