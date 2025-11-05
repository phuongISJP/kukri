/**
 * useSelect Hook Tests
 * Tests complex select state management with async options, search, and multi-select
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useSelect} from '../useSelect';
import {SelectOption} from '@/types/select';

describe('useSelect', () => {
  const createOption = (value: string, label: string): SelectOption<string> => ({
    value,
    label,
  });

  const mockOptions = [
    createOption('1', 'Option 1'),
    createOption('2', 'Option 2'),
    createOption('3', 'Option 3'),
  ];

  describe('Initialization', () => {
    it('SHOULD initialize with default state WHEN no props provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSelect({ options: [] }));

      // then
      expect(result.current.state.isOpen).toBe(false);
      expect(result.current.state.inputValue).toBe('');
      expect(result.current.state.selectedOptions).toEqual([]);
      expect(result.current.state.filteredOptions).toEqual([]);
      expect(result.current.state.focusedOption).toBeNull();
      expect(result.current.state.isLoading).toBe(false);
      expect(result.current.state.error).toBeNull();
    });

    it('SHOULD initialize with provided options WHEN options prop provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      // then
      expect(result.current.state.filteredOptions).toEqual(mockOptions);
    });

    it('SHOULD initialize with default value WHEN defaultValue provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, defaultValue: '2' })
      );

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('2');
    });

    it('SHOULD initialize with multiple default values WHEN isMulti and defaultValue array provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, defaultValue: ['1', '2'], isMulti: true })
      );

      // then
      expect(result.current.state.selectedOptions).toHaveLength(2);
      expect(result.current.state.selectedOptions.map(o => o.value)).toEqual(['1', '2']);
    });

    it('SHOULD initialize with controlled value WHEN value prop provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, value: '3' })
      );

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('3');
    });
  });

  describe('Menu Actions', () => {
    it('SHOULD open menu WHEN openMenu is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));
      expect(result.current.state.isOpen).toBe(false);

      // when
      act(() => {
        result.current.actions.openMenu();
      });

      // then
      expect(result.current.state.isOpen).toBe(true);
    });

    it('SHOULD close menu WHEN closeMenu is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      act(() => {
        result.current.actions.openMenu();
      });

      expect(result.current.state.isOpen).toBe(true);

      // when
      act(() => {
        result.current.actions.closeMenu();
      });

      // then
      expect(result.current.state.isOpen).toBe(false);
    });

    it('SHOULD toggle menu WHEN toggleMenu is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));
      const initialState = result.current.state.isOpen;

      // when
      act(() => {
        result.current.actions.toggleMenu();
      });

      // then
      expect(result.current.state.isOpen).toBe(!initialState);
    });

    it('SHOULD not open menu WHEN isDisabled is true WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isDisabled: true })
      );

      // when
      act(() => {
        result.current.actions.openMenu();
      });

      // then
      expect(result.current.state.isOpen).toBe(false);
    });

    it('SHOULD clear input value WHEN menu opens and isSearchable WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true })
      );

      act(() => {
        result.current.actions.setInputValue('test');
      });

      expect(result.current.state.inputValue).toBe('test');

      // when
      act(() => {
        result.current.actions.openMenu();
      });

      // then
      expect(result.current.state.inputValue).toBe('');
    });
  });

  describe('Single Select', () => {
    it('SHOULD select option WHEN selectOption is called WHEN condition is met', () => {
      // given
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, onChange })
      );

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('1');
      expect(onChange).toHaveBeenCalledWith('1');
    });

    it('SHOULD replace selected option WHEN selecting different option WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, defaultValue: '1' })
      );

      expect(result.current.state.selectedOptions[0].value).toBe('1');

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[1]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('2');
    });

    it('SHOULD close menu WHEN closeMenuOnSelect is true WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, closeMenuOnSelect: true })
      );

      act(() => {
        result.current.actions.openMenu();
      });

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.isOpen).toBe(false);
    });

    it('SHOULD not close menu WHEN closeMenuOnSelect is false WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, closeMenuOnSelect: false })
      );

      act(() => {
        result.current.actions.openMenu();
      });

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.isOpen).toBe(true);
    });
  });

  describe('Multi-Select', () => {
    it('SHOULD add option to selection WHEN isMulti and option not selected WHEN condition is met', () => {
      // given
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isMulti: true, onChange })
      );

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(onChange).toHaveBeenCalledWith(['1']);
    });

    it('SHOULD remove option from selection WHEN isMulti and option already selected WHEN condition is met', () => {
      // given
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useSelect({
          options: mockOptions,
          isMulti: true,
          defaultValue: ['1', '2'],
          onChange,
        })
      );

      expect(result.current.state.selectedOptions).toHaveLength(2);

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('2');
      expect(onChange).toHaveBeenCalledWith(['2']);
    });

    it('SHOULD not exceed max selected items WHEN maxSelectedItems is set WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isMulti: true, maxSelectedItems: 2 })
      );


      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });
      
      act(() => {
        result.current.actions.selectOption(mockOptions[1]);
      });

      expect(result.current.state.selectedOptions).toHaveLength(2);

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[2]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(2);
    });

    it('SHOULD remove option WHEN removeOption is called WHEN condition is met', () => {
      // given
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useSelect({
          options: mockOptions,
          isMulti: true,
          defaultValue: ['1', '2'],
          onChange,
        })
      );

      // when
      act(() => {
        result.current.actions.removeOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.selectedOptions).toHaveLength(1);
      expect(result.current.state.selectedOptions[0].value).toBe('2');
      expect(onChange).toHaveBeenCalledWith(['2']);
    });

    it('SHOULD keep menu open WHEN isMulti and closeMenuOnSelect is default WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isMulti: true })
      );

      act(() => {
        result.current.actions.openMenu();
      });

      // when
      act(() => {
        result.current.actions.selectOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.isOpen).toBe(true);
    });
  });

  describe('Selection Management', () => {
    it('SHOULD clear all selections WHEN clearSelection is called WHEN condition is met', () => {
      // given
      const onChange = jest.fn();
      const { result } = renderHook(() =>
        useSelect({
          options: mockOptions,
          isMulti: true,
          defaultValue: ['1', '2'],
          onChange,
        })
      );

      // when
      act(() => {
        result.current.actions.clearSelection();
      });

      // then
      expect(result.current.state.selectedOptions).toEqual([]);
      expect(result.current.state.inputValue).toBe('');
      expect(onChange).toHaveBeenCalledWith([]);
    });

    it('SHOULD not select disabled option WHEN option is disabled WHEN condition is met', () => {
      // given
      const disabledOptions = [
        { ...mockOptions[0], disabled: true },
        mockOptions[1],
      ];
      const { result } = renderHook(() =>
        useSelect({ options: disabledOptions })
      );

      // when
      act(() => {
        result.current.actions.selectOption(disabledOptions[0]);
      });

      // then
      expect(result.current.state.selectedOptions).toEqual([]);
    });
  });

  describe('Search and Filtering', () => {
    it('SHOULD filter options WHEN input value changes WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('Option 2');
      });

      // then
      await waitFor(() => {
        expect(result.current.state.filteredOptions).toHaveLength(1);
        expect(result.current.state.filteredOptions[0].value).toBe('2');
      });
    });

    it('SHOULD show all options WHEN input value is empty WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true })
      );

      act(() => {
        result.current.actions.setInputValue('test');
      });

      // when
      act(() => {
        result.current.actions.setInputValue('');
      });

      // then
      waitFor(() => {
        expect(result.current.state.filteredOptions).toEqual(mockOptions);
      });
    });

    it('SHOULD filter case-insensitively WHEN searching WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('option 1');
      });

      // then
      await waitFor(() => {
        expect(result.current.state.filteredOptions).toHaveLength(1);
        expect(result.current.state.filteredOptions[0].value).toBe('1');
      });
    });

    it('SHOULD respect minSearchLength WHEN filtering WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true, minSearchLength: 3 })
      );

      // when - Less than minSearchLength
      act(() => {
        result.current.actions.setInputValue('Op');
      });

      // then
      expect(result.current.state.filteredOptions).toEqual(mockOptions);
    });

    it('SHOULD hide selected options WHEN hideSelectedOptions is true WHEN condition is met', () => {
      // given
      const { result } = renderHook(() =>
        useSelect({
          options: mockOptions,
          isMulti: true,
          hideSelectedOptions: true,
          defaultValue: ['1'],
        })
      );

      // then
      expect(result.current.state.filteredOptions).toHaveLength(2);
      expect(result.current.state.filteredOptions.find(o => o.value === '1')).toBeUndefined();
    });

    it('SHOULD call onSearch callback WHEN search is performed WHEN condition is met', () => {
      // given
      const onSearch = jest.fn();
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, isSearchable: true, onSearch })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('test');
      });

      // then
      waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith('test');
      });
    });
  });

  describe('Async Options', () => {
    it('SHOULD load async options WHEN isAsync and loadOptions provided WHEN condition is met', async () => {
      // given
      const asyncOptions = [createOption('4', 'Async Option 1')];
      const loadOptions = jest.fn().mockResolvedValue(asyncOptions);

      const { result } = renderHook(() =>
        useSelect({ options: [], isAsync: true, loadOptions, isSearchable: true })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('async');
      });

      // then
      await waitFor(() => {
        expect(loadOptions).toHaveBeenCalledWith('async');
        expect(result.current.state.filteredOptions).toEqual(asyncOptions);
        expect(result.current.state.isLoading).toBe(false);
      });
    });

    it('SHOULD set loading state WHEN loading async options WHEN condition is met', async () => {
      // given
      const loadOptions = jest.fn().mockImplementation(
        () => new Promise(resolve => setTimeout(() => resolve([]), 100))
      );

      const { result } = renderHook(() =>
        useSelect({ options: [], isAsync: true, loadOptions, isSearchable: true })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('test');
      });

      // then
      expect(result.current.state.isLoading).toBe(true);

      await waitFor(() => {
        expect(result.current.state.isLoading).toBe(false);
      });
    });

    it('SHOULD set error state WHEN async loading fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'Failed to load options';
      const loadOptions = jest.fn().mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() =>
        useSelect({ options: [], isAsync: true, loadOptions, isSearchable: true, debounceMs: 10 })
      );

      // when
      act(() => {
        result.current.actions.setInputValue('test');
      });

      // then - need to wait longer for debounce and error handling
      await waitFor(() => {
        expect(result.current.state.error).toBe(errorMessage);
        expect(result.current.state.isLoading).toBe(false);
      }, { timeout: 1000 });
    });
  });

  describe('Focus Management', () => {
    it('SHOULD set focused option WHEN setFocusedOption is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      // when
      act(() => {
        result.current.actions.setFocusedOption(mockOptions[0]);
      });

      // then
      expect(result.current.state.focusedOption).toEqual(mockOptions[0]);
    });

    it('SHOULD focus next option WHEN focusNextOption is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      act(() => {
        result.current.actions.setFocusedOption(mockOptions[0]);
      });

      // when
      act(() => {
        result.current.actions.focusNextOption();
      });

      // then
      expect(result.current.state.focusedOption?.value).toBe('2');
    });

    it('SHOULD wrap to first option WHEN focusNextOption at end WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      act(() => {
        result.current.actions.setFocusedOption(mockOptions[2]);
      });

      // when
      act(() => {
        result.current.actions.focusNextOption();
      });

      // then
      expect(result.current.state.focusedOption?.value).toBe('1');
    });

    it('SHOULD focus previous option WHEN focusPreviousOption is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      act(() => {
        result.current.actions.setFocusedOption(mockOptions[1]);
      });

      // when
      act(() => {
        result.current.actions.focusPreviousOption();
      });

      // then
      expect(result.current.state.focusedOption?.value).toBe('1');
    });

    it('SHOULD wrap to last option WHEN focusPreviousOption at start WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      act(() => {
        result.current.actions.setFocusedOption(mockOptions[0]);
      });

      // when
      act(() => {
        result.current.actions.focusPreviousOption();
      });

      // then
      expect(result.current.state.focusedOption?.value).toBe('3');
    });
  });

  describe('Controlled Mode', () => {
    it('SHOULD update selection WHEN value prop changes WHEN condition is met', () => {
      // given
      const { result, rerender } = renderHook(
        ({ value }) => useSelect({ options: mockOptions, value }),
        { initialProps: { value: '1' as string | undefined } }
      );

      expect(result.current.state.selectedOptions[0].value).toBe('1');

      // when
      rerender({ value: '2' });

      // then
      waitFor(() => {
        expect(result.current.state.selectedOptions[0].value).toBe('2');
      });
    });

    it('SHOULD update multi-select WHEN value prop changes to array WHEN condition is met', () => {
      // given
      const { result, rerender } = renderHook(
        ({ value }) => useSelect({ options: mockOptions, isMulti: true, value }),
        { initialProps: { value: ['1'] as string[] | undefined } }
      );

      expect(result.current.state.selectedOptions).toHaveLength(1);

      // when
      rerender({ value: ['1', '2'] });

      // then
      waitFor(() => {
        expect(result.current.state.selectedOptions).toHaveLength(2);
      });
    });
  });

  describe('Refs', () => {
    it('SHOULD provide container ref WHEN hook is used WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      // then
      expect(result.current.refs.containerRef).toBeDefined();
      expect(result.current.refs.containerRef.current).toBeNull();
    });

    it('SHOULD provide input ref WHEN hook is used WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      // then
      expect(result.current.refs.inputRef).toBeDefined();
      expect(result.current.refs.inputRef.current).toBeNull();
    });

    it('SHOULD provide menu ref WHEN hook is used WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSelect({ options: mockOptions }));

      // then
      expect(result.current.refs.menuRef).toBeDefined();
      expect(result.current.refs.menuRef.current).toBeNull();
    });
  });

  describe('Callbacks', () => {
    it('SHOULD call onFocus WHEN menu opens WHEN condition is met', () => {
      // given
      const onFocus = jest.fn();
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, onFocus })
      );

      // when
      act(() => {
        result.current.actions.openMenu();
      });

      // then
      expect(onFocus).toHaveBeenCalled();
    });

    it('SHOULD call onBlur WHEN menu closes WHEN condition is met', () => {
      // given
      const onBlur = jest.fn();
      const { result } = renderHook(() =>
        useSelect({ options: mockOptions, onBlur })
      );

      act(() => {
        result.current.actions.openMenu();
      });

      // when
      act(() => {
        result.current.actions.closeMenu();
      });

      // then
      expect(onBlur).toHaveBeenCalled();
    });
  });

  describe('Grouped Options', () => {
    it('SHOULD flatten grouped options WHEN options contain groups WHEN condition is met', () => {
      // given
      const groupedOptions = [
        {
          label: 'Group 1',
          options: [mockOptions[0], mockOptions[1]],
        },
        {
          label: 'Group 2',
          options: [mockOptions[2]],
        },
      ];

      // when
      const { result } = renderHook(() =>
        useSelect({ options: groupedOptions as any })
      );

      // then
      expect(result.current.state.filteredOptions).toHaveLength(3);
    });
  });
});
