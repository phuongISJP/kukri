import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { SelectOption, SelectGroup, UseSelectProps, UseSelectReturn, SelectState } from '@/types/select';

function isGroup<T>(item: SelectOption<T> | SelectGroup<T>): item is SelectGroup<T> {
  return 'options' in item;
}

function flattenOptions<T>(options: (SelectOption<T> | SelectGroup<T>)[]): SelectOption<T>[] {
  return options.reduce<SelectOption<T>[]>((acc, item) => {
    if (isGroup(item)) {
      return [...acc, ...item.options];
    }
    return [...acc, item];
  }, []);
}

export function useSelect<T = unknown>(props: UseSelectProps<T>): UseSelectReturn<T> {
  const {
    options = [],
    value,
    defaultValue,
    onChange,
    onSearch,
    onFocus,
    onBlur,
    isMulti = false,
    isSearchable = true,
    isDisabled = false,
    isLoading = false,
    isAsync = false,
    closeMenuOnSelect = !isMulti,
    hideSelectedOptions = false,
    loadOptions,
    debounceMs = 300,
    minSearchLength = 0,
    maxSelectedItems,
    getOptionLabel = (option) => option.label,
    getOptionValue = (option) => option.value,
    isOptionDisabled = (option) => option.disabled || false,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const flatOptions = useMemo(() => flattenOptions(options), [options]);

  const getInitialSelectedOptions = useCallback((): SelectOption<T>[] => {
    const initialValue = value !== undefined ? value : defaultValue;
    if (!initialValue) return [];

    if (isMulti && Array.isArray(initialValue)) {
      return flatOptions.filter(option =>
        initialValue.some(val => getOptionValue(option) === val)
      );
    } else if (!isMulti && !Array.isArray(initialValue)) {
      const foundOption = flatOptions.find(option => getOptionValue(option) === initialValue);
      return foundOption ? [foundOption] : [];
    }
    return [];
  }, [value, defaultValue, isMulti, flatOptions, getOptionValue]);

  const [state, setState] = useState<SelectState<T>>({
    isOpen: false,
    inputValue: '',
    focusedOption: null,
    selectedOptions: getInitialSelectedOptions(),
    filteredOptions: flatOptions,
    isLoading: false,
    error: null,
  });

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedOptionValues = useMemo(() =>
    new Set(state.selectedOptions.map(getOptionValue)),
    [state.selectedOptions, getOptionValue]
  );

  const performSearch = useCallback(async (searchTerm: string) => {
    if (isAsync && loadOptions) {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      try {
        const asyncOptions = await loadOptions(searchTerm);
        setState(prev => ({
          ...prev,
          filteredOptions: asyncOptions,
          isLoading: false,
        }));
      } catch (error) {
        setState(prev => ({
          ...prev,
          error: error instanceof Error ? error.message : 'Failed to load options',
          isLoading: false,
        }));
      }
    } else {
      const filtered = flatOptions.filter(option => {
        if (hideSelectedOptions && selectedOptionValues.has(getOptionValue(option))) {
          return false;
        }

        if (searchTerm.length < minSearchLength) return true;

        return getOptionLabel(option).toLowerCase().includes(searchTerm.toLowerCase());
      });

      setState(prev => ({ ...prev, filteredOptions: filtered }));
    }

    onSearch?.(searchTerm);
  }, [isAsync, loadOptions, flatOptions, hideSelectedOptions, selectedOptionValues,
      minSearchLength, getOptionLabel, getOptionValue, onSearch]);

  const debouncedSearch = useCallback((searchTerm: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      performSearch(searchTerm);
    }, debounceMs);
  }, [performSearch, debounceMs]);

  useEffect(() => {
    setState(prev => ({ ...prev, filteredOptions: flatOptions }));
  }, [flatOptions]);

  useEffect(() => {
    if (isSearchable && state.inputValue.length >= minSearchLength) {
      debouncedSearch(state.inputValue);
    } else if (state.inputValue === '') {
      performSearch('');
    }
  }, [state.inputValue, isSearchable, debouncedSearch, performSearch, minSearchLength]);

  useEffect(() => {
    if (hideSelectedOptions) {
      const filtered = flatOptions.filter(option =>
        !selectedOptionValues.has(getOptionValue(option))
      );
      setState(prev => {
        if (prev.filteredOptions.length !== filtered.length) {
          return { ...prev, filteredOptions: filtered };
        }
        return prev;
      });
    } else if (!isSearchable || state.inputValue === '') {
      setState(prev => {
        if (prev.filteredOptions.length !== flatOptions.length) {
          return { ...prev, filteredOptions: flatOptions };
        }
        return prev;
      });
    }
  }, [selectedOptionValues, hideSelectedOptions, flatOptions, isSearchable, state.inputValue, getOptionValue]);

  useEffect(() => {
    if (value !== undefined) {
      const newSelectedOptions = getInitialSelectedOptions();
      setState(prev => {
        const currentValues = prev.selectedOptions.map(o => o.value);
        const newValues = newSelectedOptions.map(o => o.value);
        if (JSON.stringify(currentValues.sort()) !== JSON.stringify(newValues.sort())) {
          return { ...prev, selectedOptions: newSelectedOptions };
        }
        return prev;
      });
    }
  }, [value, getInitialSelectedOptions]);

  const openMenu = useCallback(() => {
    if (isDisabled) return;
    setState(prev => ({
      ...prev,
      isOpen: true,
      inputValue: isSearchable ? '' : prev.inputValue
    }));
    onFocus?.();
  }, [isDisabled, isSearchable, onFocus]);

  const closeMenu = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      isOpen: false, 
      focusedOption: null,
      inputValue: isSearchable ? '' : prev.inputValue 
    }));
    onBlur?.();
  }, [isSearchable, onBlur]);

  const toggleMenu = useCallback(() => {
    if (state.isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [state.isOpen, openMenu, closeMenu]);

  const selectOption = useCallback((option: SelectOption<T>) => {
    if (isOptionDisabled(option)) return;
    
    let newSelectedOptions: SelectOption<T>[];
    
    if (isMulti) {
      const isAlreadySelected = state.selectedOptions.some(selected => 
        getOptionValue(selected) === getOptionValue(option)
      );
      
      if (isAlreadySelected) {
        newSelectedOptions = state.selectedOptions.filter(selected => 
          getOptionValue(selected) !== getOptionValue(option)
        );
      } else {
        if (maxSelectedItems && state.selectedOptions.length >= maxSelectedItems) {
          return; 
        }
        newSelectedOptions = [...state.selectedOptions, option];
      }
    } else {
      newSelectedOptions = [option];
    }

    setState(prev => ({ 
      ...prev, 
      selectedOptions: newSelectedOptions,
      isOpen: closeMenuOnSelect ? false : prev.isOpen,
      inputValue: closeMenuOnSelect && !isMulti ? getOptionLabel(option) : '',
    }));

    const newValue = isMulti 
      ? newSelectedOptions.map(opt => getOptionValue(opt))
      : newSelectedOptions.length > 0 
        ? getOptionValue(newSelectedOptions[0])
        : null;
    
    onChange?.(newValue as T | T[] | null);
  }, [isMulti, state.selectedOptions, maxSelectedItems, closeMenuOnSelect, 
      getOptionValue, getOptionLabel, onChange, isOptionDisabled]);

  const removeOption = useCallback((option: SelectOption<T>) => {
    const newSelectedOptions = state.selectedOptions.filter(selected => 
      getOptionValue(selected) !== getOptionValue(option)
    );

    setState(prev => ({ ...prev, selectedOptions: newSelectedOptions }));

    const newValue = isMulti 
      ? newSelectedOptions.map(opt => getOptionValue(opt))
      : null;
    
    onChange?.(newValue as T[] | null);
  }, [state.selectedOptions, isMulti, getOptionValue, onChange]);

  const clearSelection = useCallback(() => {
    setState(prev => ({ ...prev, selectedOptions: [], inputValue: '' }));
    onChange?.(isMulti ? [] as T[] : null);
  }, [isMulti, onChange]);

  const setInputValue = useCallback((value: string) => {
    setState(prev => ({ ...prev, inputValue: value }));
  }, []);

  const setFocusedOption = useCallback((option: SelectOption<T> | null) => {
    setState(prev => ({ ...prev, focusedOption: option }));
  }, []);

  const focusNextOption = useCallback(() => {
    const currentIndex = state.focusedOption 
      ? state.filteredOptions.findIndex(opt => getOptionValue(opt) === getOptionValue(state.focusedOption!))
      : -1;
    
    const nextIndex = currentIndex < state.filteredOptions.length - 1 ? currentIndex + 1 : 0;
    setFocusedOption(state.filteredOptions[nextIndex] || null);
  }, [state.focusedOption, state.filteredOptions, getOptionValue, setFocusedOption]);

  const focusPreviousOption = useCallback(() => {
    const currentIndex = state.focusedOption 
      ? state.filteredOptions.findIndex(opt => getOptionValue(opt) === getOptionValue(state.focusedOption!))
      : -1;
    
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : state.filteredOptions.length - 1;
    setFocusedOption(state.filteredOptions[prevIndex] || null);
  }, [state.focusedOption, state.filteredOptions, getOptionValue, setFocusedOption]);

  return {
    state: {
      ...state,
      isLoading: isLoading || state.isLoading,
    },
    actions: {
      openMenu,
      closeMenu,
      toggleMenu,
      selectOption,
      removeOption,
      clearSelection,
      setInputValue,
      setFocusedOption,
      focusNextOption,
      focusPreviousOption,
    },
    refs: {
      containerRef,
      inputRef,
      menuRef,
    },
  };
}
