'use client';

import React, {useEffect, useRef, useState} from 'react';
import {Calendar, ChevronLeft, ChevronRight} from 'lucide-react';
import {cn} from '@/lib/utils';
import dayjs from 'dayjs';
import {getTestId} from '@/utils/testId';

export type MonthRange = [dayjs.Dayjs, dayjs.Dayjs];

interface MonthRangePickerProps {
  value: MonthRange | null;
  onChange: (value: MonthRange | null) => void;
  placeholder?: string;
  className?: string;
  'data-testid'?: string;
}

const MonthRangePicker: React.FC<MonthRangePickerProps> = ({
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
      label: 'This Month',
      getValue: () => [dayjs().startOf('month'), dayjs().endOf('month')] as MonthRange
    },
    {
      label: 'Last Month',
      getValue: () => [
        dayjs().subtract(1, 'month').startOf('month'), 
        dayjs().subtract(1, 'month').endOf('month')
      ] as MonthRange
    },
    {
      label: 'Last 3 Months',
      getValue: () => [
        dayjs().subtract(3, 'month').startOf('month'), 
        dayjs().subtract(1, 'month').endOf('month')
      ] as MonthRange
    },
    {
      label: 'Last 6 Months',
      getValue: () => [
        dayjs().subtract(6, 'month').startOf('month'), 
        dayjs().subtract(1, 'month').endOf('month')
      ] as MonthRange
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

  const getMonthsInYear = (date: dayjs.Dayjs) => {
    const months = [];
    for (let i = 0; i < 12; i++) {
      months.push(date.startOf('year').add(i, 'month'));
    }
    return months;
  };

  const handleMonthClick = (month: dayjs.Dayjs) => {
    const monthStart = month.startOf('month');
    const monthEnd = month.endOf('month');
    
    if (selectingStart || !startDate) {
      setStartDate(monthStart);
      setEndDate(null);
      setSelectingStart(false);
    } else {
      let finalStart, finalEnd;
      if (monthStart.isBefore(startDate)) {
        finalStart = monthStart;
        finalEnd = startDate.endOf('month');
      } else {
        finalStart = startDate;
        finalEnd = monthEnd;
      }
      const newRange: MonthRange = [finalStart, finalEnd];
      onChange(newRange);
      setIsOpen(false);
      setSelectingStart(true);
    }
  };

  const handleRangeSelect = (range: MonthRange | null) => {
    if (range === null) {
      setStartDate(null);
      setEndDate(null);
      setSelectingStart(true);
      return;
    }
    
    setStartDate(range[0]);
    setEndDate(range[1]);
    onChange(range);
    setIsOpen(false);
    setSelectingStart(true);
  };

  const isMonthInRange = (month: dayjs.Dayjs) => {
    if (!startDate || !endDate) return false;
    const monthStart = month.startOf('month');
    const monthEnd = month.endOf('month');
    return (
      (monthStart.isAfter(startDate) || monthStart.isSame(startDate)) && (monthStart.isBefore(endDate) || monthStart.isSame(endDate)) ||
      (monthEnd.isAfter(startDate) || monthEnd.isSame(startDate)) && (monthEnd.isBefore(endDate) || monthEnd.isSame(endDate)) ||
      (monthStart.isBefore(startDate) && monthEnd.isAfter(endDate))
    );
  };

  const isMonthSelected = (month: dayjs.Dayjs) => {
    if (!startDate && !endDate) return false;
    const monthStart = month.startOf('month');
    const monthEnd = month.endOf('month');
    return (
      (startDate && monthStart.isSame(startDate, 'month')) ||
      (endDate && monthEnd.isSame(endDate, 'month'))
    );
  };

  const formatDateRange = () => {
    if (!value || !value[0] || !value[1]) return placeholder;
    
    if (value[0].isSame(value[1], 'month')) {
      return value[0].format('YYYY-MM');
    }
    
    return `${value[0].format('YYYY-MM')} ~ ${value[1].format('YYYY-MM')}`;
  };

  return (
    <div ref={containerRef} className={cn('relative z-10', className)}>
      <button
        type="button"
        {...(testId ? getTestId(testId) : {})}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 text-base text-left bg-white border border-gray-300 rounded-md shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary h-12"
      >
        <span className={cn(
          'flex items-center',
          (!value || !value[0] || !value[1]) && 'text-gray-500'
        )}>
          <Calendar className="w-4 h-4 mr-2" />
          {formatDateRange()}
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-300 rounded-md shadow-lg min-w-[600px] max-h-[420px] overflow-visible">
          <div className="flex">
            {/* Predefined Ranges */}
            <div className="w-48 p-3 border-r border-gray-200">
              <div className="space-y-1">
                {predefinedRanges.map((range, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleRangeSelect(range.getValue())}
                    className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100 rounded-md"
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Month Picker */}
            <div className="p-4 min-w-[320px]">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => setCurrentMonth(currentMonth.subtract(1, 'year'))}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <h3 className="font-medium">
                  {currentMonth.format('YYYY')}
                </h3>
                <button
                  type="button"
                  onClick={() => setCurrentMonth(currentMonth.add(1, 'year'))}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Month Grid */}
              <div className="grid grid-cols-3 gap-2">
                {getMonthsInYear(currentMonth).map((month, index) => {
                  const isSelected = isMonthSelected(month);
                  const isInRange = isMonthInRange(month);
                  const isCurrentMonth = month.isSame(dayjs(), 'month');

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleMonthClick(month)}
                      className={cn(
                        'p-3 text-sm relative hover:bg-gray-100 rounded min-h-[48px] font-medium',
                        isSelected && 'bg-primary text-white hover:bg-primary',
                        isInRange && !isSelected && 'bg-primary/20',
                        isCurrentMonth && !isSelected && !isInRange && 'bg-blue-100',
                      )}
                    >
                      {month.format('MMM')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MonthRangePicker;
