/**
 * Shared react-select styling for the game/venue dropdowns.
 *
 * Defined at module scope rather than inside a component so the object identity
 * is stable across renders (react-select re-computes styles when it changes).
 * All option/hover/selected color pairings meet WCAG AA (4.5:1+ contrast).
 */
export const customSelectStyles = {
  control: (provided: any) => ({
    ...provided,
    backgroundColor: '#ffffff',
    color: '#111827',
    minHeight: '44px',
  }),
  singleValue: (provided: any) => ({
    ...provided,
    color: '#111827',
    fontWeight: 600,
    opacity: 1,
  }),
  placeholder: (provided: any) => ({
    ...provided,
    color: '#595959',
    fontWeight: 500,
    opacity: 1,
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    color: state.isDisabled ? '#595959' : state.isSelected ? '#ffffff' : '#111827',
    backgroundColor: state.isSelected ? '#1a237e' : state.isFocused ? '#e6f1fb' : '#ffffff',
    fontWeight: state.isSelected ? 600 : 500,
    opacity: 1,
    '&:hover': {
      backgroundColor: state.isSelected ? '#1a237e' : '#e6f1fb',
      color: state.isDisabled ? '#595959' : state.isSelected ? '#ffffff' : '#111827',
    },
    '&:active': {
      backgroundColor: state.isSelected ? '#1a237e' : '#dbeafe',
    },
  }),
  menu: (provided: any) => ({
    ...provided,
    backgroundColor: '#ffffff',
  }),
  menuPortal: (provided: any) => ({
    ...provided,
    zIndex: 9999,
  }),
  input: (provided: any) => ({
    ...provided,
    color: '#111827',
    opacity: 1,
  }),
};
