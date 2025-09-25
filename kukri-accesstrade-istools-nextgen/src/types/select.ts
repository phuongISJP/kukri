import { ReactNode, CSSProperties } from 'react';

export interface SelectOption<T = unknown> {
  value: T;
  label: string;
  disabled?: boolean;
  data?: unknown;
  icon?: ReactNode;
  description?: string;
}

export interface SelectGroup<T = unknown> {
  label: string;
  options: SelectOption<T>[];
}

export interface SelectProps<T = unknown> {
  options?: SelectOption<T>[] | SelectGroup<T>[];
  value?: T | T[];
  defaultValue?: T | T[];
  onChange?: (value: T | T[] | null) => void;
  onSearch?: (searchTerm: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;

  placeholder?: string;
  searchPlaceholder?: string;
  noOptionsMessage?: string;
  loadingMessage?: string;
  errorMessage?: string;
  
  isMulti?: boolean;
  isSearchable?: boolean;
  isClearable?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  isAsync?: boolean;
  autoComplete?: boolean;
  closeMenuOnSelect?: boolean;
  hideSelectedOptions?: boolean;
  
  loadOptions?: (inputValue: string) => Promise<SelectOption<T>[]>;
  defaultOptions?: boolean | SelectOption<T>[];
  cacheOptions?: boolean;
  
  className?: string;
  menuClassName?: string;
  optionClassName?: string;
  styles?: SelectStyles;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'filled';
  
  id?: string;
  name?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  
  maxMenuHeight?: number;
  menuPortalTarget?: HTMLElement;
  menuPosition?: 'absolute' | 'fixed';
  virtualized?: boolean;
  debounceMs?: number;
  minSearchLength?: number;
  maxSelectedItems?: number;
  
  formatOptionLabel?: (option: SelectOption<T>, context: { context: 'menu' | 'value' }) => ReactNode;
  formatGroupLabel?: (group: SelectGroup<T>) => ReactNode;
  getOptionLabel?: (option: SelectOption<T>) => string;
  getOptionValue?: (option: SelectOption<T>) => T;
  isOptionDisabled?: (option: SelectOption<T>) => boolean;
  
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

export interface SelectStyles {
  container?: CSSProperties;
  control?: CSSProperties;
  menu?: CSSProperties;
  menuList?: CSSProperties;
  option?: CSSProperties;
  placeholder?: CSSProperties;
  singleValue?: CSSProperties;
  multiValue?: CSSProperties;
  multiValueLabel?: CSSProperties;
  multiValueRemove?: CSSProperties;
  indicatorSeparator?: CSSProperties;
  indicatorsContainer?: CSSProperties;
  clearIndicator?: CSSProperties;
  dropdownIndicator?: CSSProperties;
  loadingIndicator?: CSSProperties;
  input?: CSSProperties;
  valueContainer?: CSSProperties;
  noOptionsMessage?: CSSProperties;
  loadingMessage?: CSSProperties;
}

export interface SelectState<T = unknown> {
  isOpen: boolean;
  inputValue: string;
  focusedOption: SelectOption<T> | null;
  selectedOptions: SelectOption<T>[];
  filteredOptions: SelectOption<T>[];
  isLoading: boolean;
  error: string | null;
}

export interface UseSelectProps<T = unknown> extends Omit<SelectProps<T>, 'options'> {
  options: SelectOption<T>[] | SelectGroup<T>[];
}

export interface UseSelectReturn<T = unknown> {
  state: SelectState<T>;
  actions: {
    openMenu: () => void;
    closeMenu: () => void;
    toggleMenu: () => void;
    selectOption: (option: SelectOption<T>) => void;
    removeOption: (option: SelectOption<T>) => void;
    clearSelection: () => void;
    setInputValue: (value: string) => void;
    setFocusedOption: (option: SelectOption<T> | null) => void;
    focusNextOption: () => void;
    focusPreviousOption: () => void;
  };
  refs: {
    containerRef: React.RefObject<HTMLDivElement | null>;
    inputRef: React.RefObject<HTMLInputElement | null>;
    menuRef: React.RefObject<HTMLDivElement | null>;
  };
}

export type SelectValue<T, Multi extends boolean> = Multi extends true ? T[] : T | null;
export type SelectChangeHandler<T, Multi extends boolean> = (value: SelectValue<T, Multi>) => void;
