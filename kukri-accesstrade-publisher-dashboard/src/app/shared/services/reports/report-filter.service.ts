import { Injectable } from '@angular/core';
import { ItemGroup, ComparisonPeriodOption, ConversionReportConditions } from '../../models';
import { conversionStatus, defaultPeriodForDailyReport, periodBase } from '../../constants';
import { MomentService, DateRangePickerService, LocalizationService } from '../../services';
import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class ReportFilterService {
  constructor(
    private readonly momentService: MomentService,
    private readonly dateRangePickerService: DateRangePickerService,
    private readonly localizationService: LocalizationService
  ) {}

  searchCampaigns(keyword: string, campaigns: ItemGroup[]): ItemGroup[] {
    if (!keyword) return campaigns;
    
    const lowerKeyword = keyword.toLowerCase();
    return campaigns.reduce((acc, itemGroup) => {
      let searchedItem: ItemGroup | null = null;
      
      if (itemGroup.items?.length) {
        const filteredItems = itemGroup.items.filter(item => 
          item.name.toLowerCase().includes(lowerKeyword)
        );
        
        if (filteredItems.length) {
          searchedItem = new ItemGroup(
            itemGroup.name,
            itemGroup.value,
            filteredItems,
            itemGroup.checked
          );
        }
      }
      
      if (!searchedItem && itemGroup.name.toLowerCase().includes(lowerKeyword)) {
        searchedItem = itemGroup;
      }
      
      if (searchedItem && !acc.some(i => i.name === itemGroup.name)) {
        acc.push(searchedItem);
      }
      
      return acc;
    }, [] as ItemGroup[]);
  }

  calculateComparisonPeriods(
    option: ComparisonPeriodOption, 
    conditions: ConversionReportConditions,
    mode: 'day' | 'month'
  ): Partial<ConversionReportConditions> {
    if (mode === 'month') {
      return this.updateMonthComparison(option, conditions);
    }
    return this.updateDateComparison(option, conditions);
  }

  private updateMonthComparison(
    option: ComparisonPeriodOption, 
    conditions: ConversionReportConditions
  ): Partial<ConversionReportConditions> {
    const { fromMonth, toMonth } = conditions;
    if (!fromMonth || !toMonth) return {};

    const start = moment(fromMonth, this.momentService.defaultMonthFormat);
    const end = moment(toMonth, this.momentService.defaultMonthFormat);
    let range;

    if (option === 'previousPeriod') {
      const monthsDiff = end.diff(start, 'months') + 1;
      const previousEnd = start.clone().subtract(1, 'month');
      const previousStart = previousEnd.clone().subtract(monthsDiff - 1, 'months');
      range = { start: previousStart, end: previousEnd };
    } else {
      range = {
        start: start.clone().subtract(1, 'year'),
        end: end.clone().subtract(1, 'year'),
      };
    }

    return {
      compareFromMonth: this.momentService.formatMonth(range.start),
      compareToMonth: this.momentService.formatMonth(range.end),
      isMonthRangeComparison: true
    };
  }

  private updateDateComparison(
    option: ComparisonPeriodOption, 
    conditions: ConversionReportConditions
  ): Partial<ConversionReportConditions> {
    const { fromDate, toDate } = conditions;
    if (!fromDate || !toDate) return {};

    const start = moment(fromDate).startOf('day');
    const end = moment(toDate).startOf('day');
    let range;

    if (option === 'previousPeriod') {
      const daysDiff = end.diff(start, 'days') + 1;
      const previousEnd = start.clone().subtract(1, 'day');
      const previousStart = previousEnd.clone().subtract(daysDiff - 1, 'days');
      range = { start: previousStart, end: previousEnd };
    } else {
      range = {
        start: start.clone().subtract(1, 'year'),
        end: end.clone().subtract(1, 'year'),
      };
    }

    return {
      compareFromDate: this.momentService.formatDate(range.start),
      compareToDate: this.momentService.formatDate(range.end),
      isDateRangeComparison: true
    };
  }

  getPeriodText(conditions: ConversionReportConditions, mode: 'day' | 'month'): string {
    if (mode === 'month') {
      return this.getMonthlyPeriodText(conditions);
    }
    return this.getDailyPeriodText(conditions);
  }

  private getMonthlyPeriodText(conditions: ConversionReportConditions): string {
    if (conditions.fromMonth && conditions.toMonth) {
      const fromMonth = moment(conditions.fromMonth, 'YYYY-MM').format('MMM YYYY');
      const toMonth = moment(conditions.toMonth, 'YYYY-MM').format('MMM YYYY');
      return `${fromMonth} - ${toMonth}`;
    }
    return this.localizationService.translate('Custom Period');
  }

  private getDailyPeriodText(conditions: ConversionReportConditions): string {
    if (conditions.fromDate && conditions.toDate) {
      const fromDate = this.momentService.formatDate(moment(conditions.fromDate), 'MMM DD, YYYY');
      const toDate = this.momentService.formatDate(moment(conditions.toDate), 'MMM DD, YYYY');
      return `${fromDate} - ${toDate}`;
    }
    return this.localizationService.translate('Custom Period');
  }
}
