'use client';

import React, { useState, useRef, useMemo } from 'react';

export interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
}

export function VirtualizedList<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  overscan = 5,
  className = '',
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleRange = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);
    const end = Math.min(
      start + Math.ceil(containerHeight / itemHeight),
      items.length - 1
    );

    return {
      start: Math.max(0, start - overscan),
      end: Math.min(items.length - 1, end + overscan),
    };
  }, [scrollTop, itemHeight, containerHeight, items.length, overscan]);

  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.start, visibleRange.end + 1);
  }, [items, visibleRange]);

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleRange.start * itemHeight;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleItems.map((item, index) =>
            renderItem(item, visibleRange.start + index)
          )}
        </div>
      </div>
    </div>
  );
}

export interface VirtualizedSelectListProps<T> {
  options: T[];
  selectedOptions: T[];
  focusedOption: T | null;
  onSelectOption: (option: T) => void;
  onFocusOption: (option: T) => void;
  getOptionValue: (option: T) => string | number;
  getOptionLabel: (option: T) => string;
  isOptionDisabled?: (option: T) => boolean;
  formatOptionLabel?: (option: T, context: { context: 'menu' | 'value' }) => React.ReactNode;
  containerHeight?: number;
  itemHeight?: number;
  className?: string;
  optionClassName?: string;
}

export function VirtualizedSelectList<T>({
  options,
  selectedOptions,
  focusedOption,
  onSelectOption,
  onFocusOption,
  getOptionValue,
  getOptionLabel,
  isOptionDisabled = () => false,
  formatOptionLabel,
  containerHeight = 200,
  itemHeight = 40,
  className = '',
  optionClassName = '',
}: VirtualizedSelectListProps<T>) {
  const renderOption = (option: T, index: number) => {
    const isSelected = selectedOptions.some(selected =>
      getOptionValue(selected) === getOptionValue(option)
    );
    const isFocused = focusedOption &&
      getOptionValue(focusedOption) === getOptionValue(option);
    const isDisabled = isOptionDisabled(option);

    return (
      <div
        key={`${getOptionValue(option)}-${index}`}
        className={`
          px-3 py-2 cursor-pointer flex items-center justify-between
          hover:bg-gray-100 transition-colors
          ${isFocused ? 'bg-blue-50' : ''}
          ${isSelected ? 'bg-blue-500 text-white hover:bg-blue-600' : ''}
          ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${optionClassName}
        `}
        style={{ height: itemHeight }}
        onClick={() => !isDisabled && onSelectOption(option)}
        onMouseEnter={() => !isDisabled && onFocusOption(option)}
        role="option"
        aria-selected={isSelected}
        aria-disabled={isDisabled}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="truncate">
            {formatOptionLabel ? formatOptionLabel(option, { context: 'menu' }) : getOptionLabel(option)}
          </div>
        </div>
        {isSelected && <span className="text-current">✓</span>}
      </div>
    );
  };

  return (
    <VirtualizedList
      items={options}
      itemHeight={itemHeight}
      containerHeight={containerHeight}
      renderItem={renderOption}
      className={className}
    />
  );
}

