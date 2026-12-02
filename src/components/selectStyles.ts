/**
 * Shared react-select styling for the game/venue dropdowns.
 *
 * Defined at module scope rather than inside a component so the object identity
 * is stable across renders (react-select re-computes styles when it changes).
 * All option/hover/selected color pairings meet WCAG AA/AAA contrast on our
 * architectural Brand Shade Navy & Stone palette.
 */
export const customSelectStyles = {
  control: (provided: any, state: any) => ({
    ...provided,
    backgroundColor: '#FFFFFF',
    color: '#0B1220',
    minHeight: '44px',
    borderRadius: '10px',
    borderWidth: '1.5px',
    borderColor: state.isFocused ? '#1D569E' : '#CBD5E1',
    boxShadow: state.isFocused ? '0 0 0 3px rgba(29, 86, 158, 0.16)' : 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    '&:hover': {
      borderColor: state.isFocused ? '#1D569E' : '#94A3B8',
    },
  }),
  singleValue: (provided: any) => ({
    ...provided,
    color: '#0B1220',
    fontWeight: 600,
    opacity: 1,
  }),
  placeholder: (provided: any) => ({
    ...provided,
    color: '#475569',
    fontWeight: 500,
    opacity: 1,
  }),
  dropdownIndicator: (provided: any, state: any) => ({
    ...provided,
    color: state.isFocused ? '#15437D' : '#64748B',
    '&:hover': {
      color: '#0B1F3A',
    },
  }),
  indicatorSeparator: (provided: any) => ({
    ...provided,
    backgroundColor: '#E2E8F0',
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    color: state.isDisabled ? '#64748B' : state.isSelected ? '#FFFFFF' : '#0B1220',
    backgroundColor: state.isSelected ? '#15437D' : state.isFocused ? '#F3F8FE' : '#FFFFFF',
    fontWeight: state.isSelected ? 600 : 500,
    padding: '10px 12px',
    cursor: state.isDisabled ? 'not-allowed' : 'pointer',
    opacity: 1,
    '&:hover': {
      backgroundColor: state.isSelected ? '#102F57' : '#F3F8FE',
      color: state.isDisabled ? '#64748B' : state.isSelected ? '#FFFFFF' : '#0B1220',
    },
    '&:active': {
      backgroundColor: state.isSelected ? '#0B1F3A' : '#E8F1FC',
    },
  }),
  groupHeading: (provided: any) => ({
    ...provided,
    color: '#475569',
    fontWeight: 700,
    fontSize: '0.72rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    paddingTop: '8px',
    paddingBottom: '4px',
  }),
  menu: (provided: any) => ({
    ...provided,
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    border: '1px solid #E2E8F0',
    boxShadow: '0 8px 24px -4px rgba(11, 31, 58, 0.12), 0 2px 6px rgba(11, 31, 58, 0.05)',
    overflow: 'hidden',
  }),
  menuPortal: (provided: any) => ({
    ...provided,
    zIndex: 9999,
  }),
  input: (provided: any) => ({
    ...provided,
    color: '#0B1220',
    opacity: 1,
  }),
};
