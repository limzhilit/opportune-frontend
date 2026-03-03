export const handleEnterKey = (e) => {
  if (e.key === "Enter") {
    const isMenuOpen = e.target.getAttribute("aria-expanded") === "true";
    const hasFocusedOption = !!e.target.getAttribute("aria-activedescendant");

    const formElement = e.target.form;
    if (!formElement) return;

    const focusable = "input:not([type='hidden']), select, button, [tabindex='0']";
    const elements = Array.from(formElement.querySelectorAll(focusable)).filter(
      (el) => !el.disabled && (el.offsetWidth > 0 || el.offsetHeight > 0)
    );

    const index = elements.indexOf(e.target);

    if (index > -1 && index < elements.length - 1) {
      // Only let react-select handle Enter if the menu is open AND has a focused option.
      // If the menu is open but no option matches, prevent default to avoid form submission.
      if (!isMenuOpen || !hasFocusedOption) {
        e.preventDefault();
      }

      setTimeout(() => {
        elements[index + 1].focus();
      }, 0);
    }
  }
};