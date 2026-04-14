'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { getTestId } from '@/utils/testId';

export type DateRange = [dayjs.Dayjs, dayjs.Dayjs];

interface DateRangePickerProps {
  value: DateRange | null;
  onChange: (value: DateRange | null) => void;
  placeholder?: string;
  className?: string;
  'data-testid'?: string;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select date range...',
  className,
  'data-testid': testId,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(value?.[0] || null);
  const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(value?.[1] || null);
  const [currentMonth, setCurrentMonth] = useState(dayjs().startOf('month'));
  const [selectingStart, setSelectingStart] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const predefinedRanges = [
    {
      label: 'Today',
      getValue: () => [dayjs().startOf('day'), dayjs().endOf('day')] as DateRange
    },
    {
      label: 'Yesterday',
      getValue: () => [
        dayjs().subtract(1, 'day').startOf('day'),
        dayjs().subtract(1, 'day').endOf('day')
      ] as DateRange
    },
    {
      label: 'Last 7 Days',
      getValue: () => [
        dayjs().subtract(6, 'day').startOf('day'),
        dayjs().endOf('day')
      ] as DateRange
    },
    {
      label: 'Last 30 Days',
      getValue: () => [
        dayjs().subtract(29, 'day').startOf('day'),
        dayjs().endOf('day')
      ] as DateRange
    },
    {
      label: 'This Month',
      getValue: () => [
        dayjs().startOf('month'),
        dayjs().endOf('month')
      ] as DateRange
    },
    {
      label: 'Last Month',
      getValue: () => [
        dayjs().subtract(1, 'month').startOf('month'),
        dayjs().subtract(1, 'month').endOf('month')
      ] as DateRange
    },
    {
      label: 'Custom Range',
      getValue: () => null
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const getDaysInMonth = (date: dayjs.Dayjs) => {
    const daysInMonth = date.daysInMonth();
    const firstDayOfMonth = date.startOf('month').day();
    const days = [];

    // Add empty cells for days before month starts
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(date.date(i));
    }

    return days;
  };

  const handleDayClick = (day: dayjs.Dayjs) => {
    const dayStart = day.startOf('day');
    const dayEnd = day.endOf('day');

    if (selectingStart || !startDate) {
      setStartDate(dayStart);
      setEndDate(null);
      setSelectingStart(false);
    } else {
      let finalStart, finalEnd;
      if (dayStart.isBefore(startDate)) {
        finalStart = dayStart;
        finalEnd = startDate;
      } else {
        finalStart = startDate;
        finalEnd = dayEnd;
      }

      setStartDate(finalStart);
      setEndDate(finalEnd);
      onChange([finalStart, finalEnd]);
      setSelectingStart(true);
      setIsOpen(false);
    }
  };

  const handlePredefinedRange = (range: typeof predefinedRanges[0]) => {
    const value = range.getValue();
    if (value) {
      setStartDate(value[0]);
      setEndDate(value[1]);
      onChange(value);
      setIsOpen(false);
      setSelectingStart(true);
    } else {
      setStartDate(null);
      setEndDate(null);
      setSelectingStart(true);
    }
  };

  const isDateInRange = (day: dayjs.Dayjs) => {
    if (!startDate || !endDate) return false;
    return (day.isAfter(startDate, 'day') || day.isSame(startDate, 'day')) && 
           (day.isBefore(endDate, 'day') || day.isSame(endDate, 'day'));
  };

  const isDateSelected = (day: dayjs.Dayjs) => {
    if (!startDate && !endDate) return false;
    return (startDate && day.isSame(startDate, 'day')) || (endDate && day.isSame(endDate, 'day'));
  };

  const formatDisplayValue = () => {
    if (!value || !value[0] || !value[1]) return '';
    return `${value[0].format('YYYY-MM-DD')} ~ ${value[1].format('YYYY-MM-DD')}`;
  };

  return (
    <div ref={containerRef} className={cn('relative', className)} {...(testId ? getTestId(testId) : {})}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 text-base text-left bg-white border border-gray-300 rounded-md shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-12"
      >
        <span className={cn(
          'flex items-center',
          !value && 'text-gray-500'
        )}>
          <Calendar className="w-4 h-4 mr-2" />
          {formatDisplayValue() || placeholder}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 min-w-[320px]">
          {/* Predefined Ranges */}
          <div className="mb-4 pb-4 border-b border-gray-200">
            <div className="text-xs font-medium text-gray-500 mb-2">Quick Ranges</div>
            <div className="grid grid-cols-2 gap-2">
              {predefinedRanges.map((range) => (
                <button
                  key={range.label}
                  type="button"
                  onClick={() => handlePredefinedRange(range)}
                  className="px-3 py-1.5 text-xs text-left border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="font-medium text-sm">
              {currentMonth.format('MMMM YYYY')}
            </div>
            <button
              type="button"
              onClick={() => setCurrentMonth(currentMonth.add(1, 'month'))}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {getDaysInMonth(currentMonth).map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              const isInRange = isDateInRange(day);
              const isSelected = isDateSelected(day);
              const isToday = day.isSame(dayjs(), 'day');
              const isDisabled = day.isAfter(dayjs(), 'day');

              return (
                <button
                  key={day.format('YYYY-MM-DD')}
                  type="button"
                  onClick={() => !isDisabled && handleDayClick(day)}
                  disabled={isDisabled}
                  className={cn(
                    'aspect-square text-xs rounded flex items-center justify-center transition-colors',
                    isSelected && 'bg-blue-600 text-white font-semibold',
                    isInRange && !isSelected && 'bg-blue-100 text-blue-900',
                    !isInRange && !isSelected && 'hover:bg-gray-100',
                    isToday && !isSelected && 'border-2 border-blue-400',
                    isDisabled && 'opacity-30 cursor-not-allowed'
                  )}
                >
                  {day.date()}
                </button>
              );
            })}
          </div>

          {/* Selection Info */}
          {(startDate || endDate) && (
            <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-600">
              {startDate && !endDate && 'Select end date...'}
              {startDate && endDate && `Selected: ${startDate.format('MMM D')} - ${endDate.format('MMM D, YYYY')}`}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
