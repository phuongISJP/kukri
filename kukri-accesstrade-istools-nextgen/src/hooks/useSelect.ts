import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {SelectGroup, SelectOption, SelectState, UseSelectProps, UseSelectReturn} from '@/types/select';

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

  const [state, setState] = useState<SelectState<T>>(() => {
    const initialSelectedOptions = getInitialSelectedOptions();
    let initialFilteredOptions = flatOptions;
    
    if (hideSelectedOptions && initialSelectedOptions.length > 0) {
      const selectedValues = new Set(initialSelectedOptions.map(getOptionValue));
      initialFilteredOptions = flatOptions.filter(option => !selectedValues.has(getOptionValue(option)));
    }
    
    return {
      isOpen: false,
      inputValue: '',
      focusedOption: null,
      selectedOptions: initialSelectedOptions,
      filteredOptions: initialFilteredOptions,
      isLoading: false,
      error: null,
    };
  });

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedOptionValues = useMemo(() =>
    new Set(state.selectedOptions.map(getOptionValue)),
    [state.selectedOptions, getOptionValue]
  );

  const getOptionLabelMemo = useCallback(getOptionLabel, []);
  const getOptionValueMemo = useCallback(getOptionValue, []);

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
        if (hideSelectedOptions && selectedOptionValues.has(getOptionValueMemo(option))) {
          return false;
        }

        if (searchTerm.length < minSearchLength) return true;

        return getOptionLabelMemo(option).toLowerCase().includes(searchTerm.toLowerCase());
      });

      setState(prev => {

        const hasChanged = prev.filteredOptions.length !== filtered.length ||
          prev.filteredOptions.some((opt, i) => opt !== filtered[i]);
        
        if (hasChanged) {
          return { ...prev, filteredOptions: filtered };
        }
        return prev;
      });
    }

    onSearch?.(searchTerm);
  }, [isAsync, loadOptions, flatOptions, hideSelectedOptions, selectedOptionValues,
      minSearchLength, getOptionLabelMemo, getOptionValueMemo, onSearch]);

  const debouncedSearch = useCallback((searchTerm: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      performSearch(searchTerm);
    }, debounceMs);
  }, [performSearch, debounceMs]);

  useEffect(() => {
    if (isSearchable && state.inputValue.length >= minSearchLength) {
      debouncedSearch(state.inputValue);
    } else if (state.inputValue === '' && isSearchable) {
      performSearch('');
    }
  }, [state.inputValue, isSearchable, debouncedSearch, performSearch, minSearchLength]);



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
    
    const newFilteredOptions = hideSelectedOptions
      ? flatOptions.filter(option => !selectedOptionValues.has(getOptionValue(option)))
      : flatOptions;
    
    setState(prev => ({
      ...prev,
      isOpen: true,
      inputValue: isSearchable ? '' : prev.inputValue,
      filteredOptions: newFilteredOptions
    }));
    onFocus?.();
  }, [isDisabled, isSearchable, onFocus, hideSelectedOptions, flatOptions, selectedOptionValues, getOptionValue]);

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

    setState(prev => {
      const newFilteredOptions = hideSelectedOptions && isMulti
        ? prev.filteredOptions.filter(opt => !newSelectedOptions.some(sel => 
            getOptionValue(sel) === getOptionValue(opt)))
        : prev.filteredOptions;
      
      return { 
        ...prev, 
        selectedOptions: newSelectedOptions,
        isOpen: closeMenuOnSelect ? false : prev.isOpen,
        inputValue: closeMenuOnSelect && !isMulti ? getOptionLabel(option) : '',
        filteredOptions: newFilteredOptions,
      };
    });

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

    setState(prev => {
      const newFilteredOptions = hideSelectedOptions && !prev.filteredOptions.some(opt => 
        getOptionValue(opt) === getOptionValue(option))
        ? [...prev.filteredOptions, option].sort((a, b) => 
            flatOptions.indexOf(a) - flatOptions.indexOf(b))
        : prev.filteredOptions;
      
      return { 
        ...prev, 
        selectedOptions: newSelectedOptions,
        filteredOptions: newFilteredOptions
      };
    });

    const newValue = isMulti 
      ? newSelectedOptions.map(opt => getOptionValue(opt))
      : null;
    
    onChange?.(newValue as T[] | null);
  }, [state.selectedOptions, isMulti, getOptionValue, onChange, hideSelectedOptions, flatOptions]);

  const clearSelection = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      selectedOptions: [], 
      inputValue: '',
      filteredOptions: flatOptions
    }));
    onChange?.(isMulti ? [] as T[] : null);
  }, [isMulti, onChange, flatOptions]);

  const setInputValue = useCallback((value: string) => {
    setState(prev => {
      const shouldLoad = isAsync && loadOptions && isSearchable && value.length >= minSearchLength;
      return { 
        ...prev, 
        inputValue: value,
        isLoading: shouldLoad ? true : prev.isLoading
      };
    });
  }, [isAsync, loadOptions, isSearchable, minSearchLength]);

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
