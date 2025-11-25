import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { Subscription, forkJoin } from 'rxjs';
import { delay } from 'rxjs/operators';
import * as moment from 'moment';

import { ConversionReportConditions, ItemGroup } from '../../models';
import { DateRangePickerService, DeviceService, LocalizationService, LocalStorageService, MomentService, PublisherAccountService, CountryService } from '../../services';
import { apiParamValueSeparator, conversionStatus, defaultPeriodForDailyReport, periodBase } from '../../constants';
import { ItemValuesPipe } from '../../pipes';
import {
  ConversionReportSearchMobileDialogComponent
} from '../conversion-report-search-mobile-dialog/conversion-report-search-mobile-dialog.component';
import { MatDialog } from "@angular/material/dialog";

declare let $: any;

@Component({
  selector: 'app-conversion-report-search',
  templateUrl: './conversion-report-search.component.html',
  styleUrls: ['./conversion-report-search.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConversionReportSearchComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  @Input() conditions: ConversionReportConditions = new ConversionReportConditions();
  @Input() campaignsForSelector: ItemGroup[] = [];
  @Input() conversionStatuses: ItemGroup[] = [];
  @Output() updateConditions = new EventEmitter<ConversionReportConditions>();
  @Output() showReport = new EventEmitter();

  @ViewChild('campaignDropdown', { static: false }) campaignDropdown: ElementRef;

  keyword = '';
  placeHolder = '';
  searchedCampaigns: ItemGroup[];

  periodBase = periodBase;
  readonly dateTypes: ItemGroup[] = [
    new ItemGroup(periodBase.conversionDate, periodBase.conversionDate),
    new ItemGroup(periodBase.confirmationDate, periodBase.confirmationDate),
    new ItemGroup(periodBase.paidDate, periodBase.paidDate)
  ];
  selectedDateType: ItemGroup = this.dateTypes[0];
  selectedCampaigns: ItemGroup[] = [];
  selectedConversionStatus = new ItemGroup(conversionStatus.all, conversionStatus.all);
  selectedConversionStatusValue = conversionStatus.all;
  invoiceNumber = '';

  isPendingAndApprovedForMerchantPayment = false;
  isMerchantPaymentApproved = false;

  isSelectedCampaignsChanged = false;
  isAdvancedFormChanged = false;
  isConversionReportCampaignSearchVisible = false;
  isFirstLoad = true;
  isDateRangePickerOpen = false;

  isMobile = false;
  private isMobileSubscription: Subscription;

  dateRangePickerOptions: any;

  @ViewChild('dateRangeInput', { static: false }) dateRangeInput: ElementRef;

  @HostListener( 'document:click', ['$event'] )
  clickOutsideConversionReportCampaignSelectChoicesEvent() {
    this.isConversionReportCampaignSearchVisible = false;
    const campaignSelectChoices = document.getElementById('conversion-report-campaign-select-choices');
    const campaignSearchInput = document.getElementById( 'conversion-report-campaign-search-input' );
    if (event.target === campaignSearchInput) {
      this.keyword = '';
      this.placeHolder = this.localizationService.localize('Campaign Name');
      return;
    }
    if (event.target !== campaignSelectChoices) {
      this.keyword = '';
      this.updatePlaceHolder();
      return;
    }
  }

  get isDisabledClearAllCampaignsButton() {
    return !this.selectedCampaigns || this.selectedCampaigns.length === 0;
  }

  get isDisabledSearchCampaignButton() {
    return !this.isFirstLoad && !this.isSelectedCampaignsChanged;
  }

  get isDefaultAdvancedForm() {
    if (this.selectedDateType.value !== periodBase.paidDate) {
      return this.selectedDateType.value === periodBase.conversionDate
        && this.conditions.fromDate === this.momentService.getDateDaysBefore(defaultPeriodForDailyReport)
        && this.conditions.toDate === this.momentService.getDateToday()
        && this.selectedConversionStatus.value === conversionStatus.all
        && this.selectedCampaigns.length === 0;
    }
    return this.selectedDateType.value === periodBase.conversionDate
      && this.conditions.fromDate === this.momentService.getDateDaysBefore(defaultPeriodForDailyReport)
      && this.conditions.toDate === this.momentService.getDateToday()
      && this.invoiceNumber === '';
  }

  get isDisabledClearAllAdvancedFormButton() {
    return this.isDefaultAdvancedForm;
  }

  get isDisabledSearchButton() {
    return !this.isFirstLoad && !this.isAdvancedFormChanged && !this.isSelectedCampaignsChanged;
  }

  constructor(
    protected readonly localStorageService: LocalStorageService,
    protected readonly publisherAccountService: PublisherAccountService,
    private readonly deviceService: DeviceService,
    private readonly localizationService: LocalizationService,
    private readonly momentService: MomentService,
    private readonly itemValuesPipe: ItemValuesPipe,
    private readonly dialog: MatDialog,
    private readonly dateRangePickerService: DateRangePickerService,
    private readonly countryService: CountryService,
  ) { }

  ngOnInit() {
    this.updatePlaceHolder();
    this.initializeDateRangePicker();
    this.initConversionStatusFlags();
    this.setupDropdownCloseListener();

  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes) {
      this.selectedDateType = new ItemGroup(this.conditions.selectedPeriodBase, this.conditions.selectedPeriodBase);
      this.selectedConversionStatus = new ItemGroup(this.conditions.selectedConversionStatus, this.conditions.selectedConversionStatus);
      this.invoiceNumber = this.conditions.invoiceNumber;
      this.searchCampaign();

      if (this.conversionStatuses && this.conversionStatuses.length > 0) {
        if (!this.conditions.selectedConversionStatus) {
          this.selectedConversionStatusValue = conversionStatus.all;
          this.conditions.selectedConversionStatus = conversionStatus.all;
        } else {
          this.selectedConversionStatusValue = this.conditions.selectedConversionStatus;
        }
      }

      this.selectedCampaigns = [];
      for (const campaign of this.searchedCampaigns) {
        let checked = false;
        if (this.conditions.selectedCampaignIds) {
          const ids = this.conditions.selectedCampaignIds.split('|');
          checked = ids.some(id => id == campaign.value);
        }
        if (checked) {
          campaign.checked = true;
          this.selectedCampaigns.push(campaign);
        } else {
          campaign.checked = false;
        }
      }
      this.updatePlaceHolder();
      this.initializeDateRangePicker();
    }
  }

  ngAfterViewInit() {
    this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
      this.isMobile = isMobile;
    });
  }

  ngOnDestroy() {
    if (this.isMobileSubscription) {
      this.isMobileSubscription.unsubscribe();
    }

    if (this.pendingOpenTimeout) {
      clearTimeout(this.pendingOpenTimeout);
      this.pendingOpenTimeout = null;
    }
  }

  onOpenConversionReportSearchMobileDialog() {
    const dialogConfig = {
      data: {
        campaigns: this.campaignsForSelector || [],
        selectedCampaigns: this.selectedCampaigns || [],
        dateTypes: this.dateTypes,
        selectedDateType: this.selectedDateType,
        conversionStatuses: this.conversionStatuses,
        selectedConversionStatus: this.selectedConversionStatus,
        fromDate: this.conditions.fromDate,
        toDate: this.conditions.toDate,
        invoiceNumber: this.invoiceNumber,
        isFirstLoad: this.isFirstLoad,
      },
      width: '100%',
      height: '100%',
      maxWidth: '100%',
      maxHeight: '100%',
    };
    this.dialog.open(ConversionReportSearchMobileDialogComponent, dialogConfig).afterClosed().pipe(delay(100)).subscribe(data => {
      if (data) {
        this.selectedCampaigns = data.selectedCampaigns;
        this.selectedDateType = data.selectedDateType;
        this.selectedConversionStatus = data.selectedConversionStatus;
        this.invoiceNumber = data.invoiceNumber;
        this.updatePlaceHolder();
        this.updateConditions.emit({
          ...this.conditions,
          selectedCampaignIds: this.itemValuesPipe.transform(data.selectedCampaigns, apiParamValueSeparator),
          selectedCampaignNames: data.selectedCampaigns.map(campaign => campaign.name),
          selectedPeriodBase: data.selectedDateType.name,
          fromDate: data.fromDate,
          toDate: data.toDate,
          selectedConversionStatus: data.selectedConversionStatus.name,
          invoiceNumber: data.invoiceNumber,
        });
        this.search();
      }
    });
  }

  searchCampaign() {
    if (this.keyword.length > 0) {
      this.searchedCampaigns = [];
      for (const itemGroup of this.campaignsForSelector) {
        let searchedItem: ItemGroup = null;
        if (itemGroup.items && itemGroup.items.length > 0) {
          for (const item of itemGroup.items) {
            if (item.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1) {
              if (searchedItem == null) {
                searchedItem = new ItemGroup(itemGroup.name, itemGroup.value, [item], itemGroup.checked);
              } else {
                searchedItem.items.push(item);
              }
            }
          }
        }
        if (searchedItem == null && itemGroup.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1) {
          searchedItem = itemGroup;
        }
        if (searchedItem != null && !this.isExistingSearchedItemGroups(itemGroup.name)) {
          this.searchedCampaigns.push(searchedItem);
        }
      }
    } else {
      this.searchedCampaigns = this.campaignsForSelector;
    }
  }

  onConversionReportCampaignSearchInputClicked() {
    this.isConversionReportCampaignSearchVisible = true;
    const campaignSearchInput = document.getElementById('conversion-report-campaign-search-input');
    if (campaignSearchInput) {
      campaignSearchInput.setAttribute('aria-expanded', 'true');
      const parentMatFormFieldInfix = campaignSearchInput.parentElement;
      if (parentMatFormFieldInfix) {
        setTimeout(() => parentMatFormFieldInfix.classList.add('open'), 0);
      }
    }
  }

  getConversionReportCampaignSelectChoicesMinWidth() {
    const conversionReportSearchMenuWrapper = document.getElementById('conversion-report-search-menu-wrapper');
    if (conversionReportSearchMenuWrapper) {
      return conversionReportSearchMenuWrapper.offsetWidth;
    }
    return '100%';
  }

  onClearKeyword() {
    this.keyword = '';
    this.placeHolder = this.localizationService.localize('Campaign Name');
    this.searchCampaign();
  }

  onClearAllCampaigns() {
    this.isSelectedCampaignsChanged = true;
    this.keyword = '';
    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }
    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    this.selectedCampaigns = []
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: null,
      selectedCampaignNames: [],
    });
  }

  onClearAllAdvancedForm() {
    this.isAdvancedFormChanged = true;
    this.keyword = '';

    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }

    this.selectedConversionStatusValue = conversionStatus.all;

    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    this.selectedDateType = this.dateTypes[0];
    this.selectedConversionStatus = new ItemGroup(conversionStatus.all, conversionStatus.all);
    this.invoiceNumber = '';
    this.selectedCampaigns = [];
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: null,
      selectedCampaignNames: [],
      selectedPeriodBase: this.dateTypes[0].name,
      fromDate: this.momentService.getDateDaysBefore(defaultPeriodForDailyReport),
      toDate: this.momentService.getDateToday(),
      selectedConversionStatus: conversionStatus.all,
      invoiceNumber: '',
    });
    this.isAdvancedFormChanged = true;
  }

  search() {
    this.isConversionReportCampaignSearchVisible = false;
    const campaignSearchInput = document.getElementById('conversion-report-campaign-search-input');
    if (campaignSearchInput) {
      campaignSearchInput.removeAttribute('aria-expanded');
      const parentMatFormFieldInfix = campaignSearchInput.parentElement;
      if (parentMatFormFieldInfix) {
        parentMatFormFieldInfix.classList.remove('open');
      }
    }
    this.isSelectedCampaignsChanged = false;
    this.isAdvancedFormChanged = false;
    this.onClearKeyword();
    this.updatePlaceHolder();
    this.showReport.emit();
  }

  onRemoveSelectedItem(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    for (const itemGroup of this.searchedCampaigns) {
      if (itemGroup.name === selectedItemGroup.name) {
        itemGroup.checked = false;
        break;
      }
    }
    this.change(selectedItemGroup);
  }

  change(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    this.isSelectedCampaignsChanged = true;
    if (selectedItemGroup.checked) {
      this.selectedCampaigns.push(selectedItemGroup);
    } else {
      this.selectedCampaigns = this.selectedCampaigns.filter(item => item.value != selectedItemGroup.value);
    }
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: this.itemValuesPipe.transform(this.selectedCampaigns, apiParamValueSeparator),
      selectedCampaignNames: this.selectedCampaigns.map(campaign => campaign.name),
    });
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }

  onDateTypeChanged(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.selectedDateType = selectedItemGroup;

    this.conditions.selectedPeriodBase = selectedItemGroup.value?.toString() || '';

    this.changeConversionStatusSelector();

    this.resetConversionStatusCheckboxes();

    this.updateConditions.emit({
      ...this.conditions,
      selectedPeriodBase: selectedItemGroup.value?.toString() || '',
    });
  }

  onPeriodChanged(event: any) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.updateConditions.emit({
      ...this.conditions,
      fromDate: event.fromDate,
      toDate: event.toDate,
    });
  }

  onConversionStatusChanged(statusValue: string) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;

    this.selectedConversionStatusValue = statusValue;
    this.conditions.selectedConversionStatus = statusValue;

    this.updateConditions.emit({
      ...this.conditions,
      selectedConversionStatus: statusValue,
    });
  }

  onInvoiceChanged(event: any) {
    const invoiceNumber = event?.target?.value
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.invoiceNumber = invoiceNumber || null;
    this.updateConditions.emit({
      ...this.conditions,
      invoiceNumber: this.invoiceNumber,
    });
  }

  private updatePlaceHolder(): void {
    if (this.selectedCampaigns.length === 0) {
      this.placeHolder = this.localizationService.localize('Campaign Name');
    } else {
      this.placeHolder = this.selectedCampaigns.map(selectedItem => {
        const key = selectedItem.name || selectedItem.value?.toString() || '';
        return this.localizationService.localize(key);
      }).join(', ');
    }
  }

  private isExistingSearchedItemGroups(name): boolean {
    return this.searchedCampaigns.filter(item => item.name == name).length > 0;
  }

  private detectPredefinedPeriod(fromDate: string, toDate: string): string | null {
    const ranges = this.dateRangePickerService.getDateRanges();

    for (const periodName of Object.keys(ranges)) {
      const [rangeMomentFrom, rangeMomentTo] = ranges[periodName];
      const rangeFromFormatted = this.momentService.formatDate(rangeMomentFrom);
      const rangeToFormatted = this.momentService.formatDate(rangeMomentTo);

      if (rangeFromFormatted === fromDate && rangeToFormatted === toDate) {
        return periodName;
      }
    }

    return null;
  }

  getSelectedPeriodText(): string {
    if (this.conditions.fromDate && this.conditions.toDate) {
      const predefinedPeriod = this.detectPredefinedPeriod(this.conditions.fromDate, this.conditions.toDate);
      if (predefinedPeriod) {
        return this.localizationService.translate(predefinedPeriod);
      }

      const fromDate = this.momentService.formatDate(this.momentService.getMomentDate(this.conditions.fromDate), 'MMM DD, YYYY');
      const toDate = this.momentService.formatDate(this.momentService.getMomentDate(this.conditions.toDate), 'MMM DD, YYYY');
      return `${fromDate} - ${toDate}`;
    }

    return this.localizationService.translate('Custom Period');
  }

  hasSelectedPeriod(): boolean {
    if (!this.conditions.fromDate || !this.conditions.toDate) {
      return false;
    }

    const defaultFromDate = this.momentService.getDateDaysBefore(defaultPeriodForDailyReport);
    const defaultToDate = this.momentService.getDateToday();

    return !(this.conditions.fromDate === defaultFromDate && this.conditions.toDate === defaultToDate);
  }

  hasSelectedDateType(): boolean {
    const selectedType = this.dateTypes.find(type => type.value === this.conditions.selectedPeriodBase);
    return selectedType ? selectedType.value !== this.dateTypes[0].value : false;
  }

  hasSelectedStatus(): boolean {
    return this.selectedConversionStatusValue && this.selectedConversionStatusValue !== conversionStatus.all;
  }

  hasSelectedCampaigns(): boolean {
    const selectedCampaigns = this.campaignsForSelector.filter(campaign => campaign.checked);
    return selectedCampaigns.length > 0;
  }

  getSelectedDateTypeText(): string {
    const selectedType = this.dateTypes.find(type => type.value === this.conditions.selectedPeriodBase);
    return selectedType ? this.localizationService.translate(selectedType.name) : this.localizationService.translate('Conversion date');
  }

  getSelectedStatusText(): string {
    if (!this.selectedConversionStatusValue || this.selectedConversionStatusValue === conversionStatus.all) {
      return this.localizationService.translate('All status');
    }

    const selectedStatus = this.conversionStatuses.find(status => status.name === this.selectedConversionStatusValue);
    return selectedStatus ? this.localizationService.translate(selectedStatus.name) : this.localizationService.translate('All status');
  }

  getSelectedCampaignsText(): string {
    const selectedCampaigns = this.selectedCampaigns || [];
    if (selectedCampaigns.length === 0) {
      return this.localizationService.translate('All campaigns');
    }
    if (selectedCampaigns.length === 1) {
      return selectedCampaigns[0].name;
    }
    return `${selectedCampaigns.length} ${this.localizationService.translate('campaigns selected')}`;
  }

  getSelectedCampaignsCount(): number {
    return this.selectedCampaigns ? this.selectedCampaigns.length : 0;
  }

  clearAllCampaigns(): void {
    this.campaignsForSelector.forEach((campaign: ItemGroup) => campaign.checked = false);
    this.searchedCampaigns.forEach((campaign: ItemGroup) => campaign.checked = false);

    this.selectedCampaigns = [];

    this.isSelectedCampaignsChanged = true;

    this.selectedCampaigns = []
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: null,
      selectedCampaignNames: [],
    });

    this.searchCampaign();
  }

  onCampaignDropdownToggle(): void {
    setTimeout(() => {
      const dropdownElement = document.querySelector('.filter-dropdown-menu.show') as HTMLElement;

      if (dropdownElement) {
        this.positionDropdown();

        setTimeout(() => this.positionDropdown(), 10);
        setTimeout(() => this.positionDropdown(), 50);

        requestAnimationFrame(() => {
          this.positionDropdown();
        });
      } else {
        this.cleanupDropdown();
      }
    }, 1);
  }

  private positionDropdown(): void {
    const campaignDropdown = document.querySelector('.filter-item[ngbDropdown] .filter-pill-btn[ngbDropdownToggle]') as HTMLElement;
    const dropdownElement = document.querySelector('.filter-dropdown-menu.show') as HTMLElement;

    if (!campaignDropdown || !dropdownElement) {
      return;
    }

    dropdownElement.style.position = 'fixed';
    dropdownElement.style.zIndex = '999999';
    dropdownElement.style.isolation = 'isolate';
    dropdownElement.style.contain = 'layout style paint';

    const triggerRect = campaignDropdown.getBoundingClientRect();

    const top = triggerRect.bottom + 6;
    const left = triggerRect.left;

    dropdownElement.style.top = `${Math.round(top)}px`;
    dropdownElement.style.left = `${Math.round(left)}px`;
    dropdownElement.style.width = '320px';
    dropdownElement.style.maxHeight = '400px';

    dropdownElement.style.pointerEvents = 'auto';
  }

  private cleanupDropdown(): void {
    const dropdownElement = document.querySelector('.filter-dropdown-menu') as HTMLElement;

    if (dropdownElement) {
      dropdownElement.style.position = '';
      dropdownElement.style.top = '';
      dropdownElement.style.left = '';
      dropdownElement.style.zIndex = '';
      dropdownElement.style.isolation = '';
      dropdownElement.style.contain = '';
      dropdownElement.style.pointerEvents = '';
    }
  }

  private setupDropdownCloseListener(): void {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const dropdownElement = document.querySelector('.filter-dropdown-menu.show') as HTMLElement;
        if (dropdownElement) {
          this.cleanupDropdown();
        }
      }
    });
  }

  isSelectedQuickPeriod(period: any): boolean {
    if (!this.conditions.fromDate || !this.conditions.toDate) {
      return period.days === 7;
    }

    const now = new Date();
    let expectedFromDate: Date;
    let expectedToDate: Date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

    if (period.type === 'month') {
      expectedFromDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period.type === 'lastMonth') {
      expectedFromDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      expectedToDate = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    } else {
      expectedFromDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - period.days + 1);
    }

    const fromDateMatch = this.momentService.formatDate(this.momentService.getMomentDate(this.conditions.fromDate), 'YYYY-MM-DD') ===
                         this.momentService.formatDate(moment(expectedFromDate), 'YYYY-MM-DD');
    const toDateMatch = this.momentService.formatDate(this.momentService.getMomentDate(this.conditions.toDate), 'YYYY-MM-DD') ===
                       this.momentService.formatDate(moment(expectedToDate), 'YYYY-MM-DD');

    return fromDateMatch && toDateMatch;
  }

  selectQuickPeriod(period: any): void {
    const now = new Date();
    let fromDate: Date;
    let toDate: Date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

    if (period.type === 'month') {
      fromDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period.type === 'lastMonth') {
      fromDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      toDate = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    } else {
      fromDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - period.days + 1);
    }

    this.conditions.fromDate = this.momentService.formatDate(moment(fromDate));
    this.conditions.toDate = this.momentService.formatDate(moment(toDate));
    this.updateConditions.emit(this.conditions);
  }

  private initializeDateRangePicker(): void {
    const dateRangePickerData = this.dateRangePickerService.generateOptionsForReportSearch(
      this.conditions.fromDate,
      this.conditions.toDate,
      'period-wrapper'
    );
    this.dateRangePickerOptions = {
      ...dateRangePickerData.options,
      linkedCalendars: true,
      showCustomRangeLabel: true,
      alwaysShowCalendars: true,
      opens: 'left',
      drops: 'down',
      autoApply: true,
      showDropdowns: false,
      singleDatePicker: false,
      timePicker: false,
      autoUpdateInput: true
    };

  }

  onDateRangeSelected(momentRange: any): void {
    this.conditions.fromDate = this.momentService.formatDate(momentRange.start);
    this.conditions.toDate = this.momentService.formatDate(momentRange.end);
    this.updateConditions.emit(this.conditions);
    this.isAdvancedFormChanged = true;
  }

  private pendingOpenTimeout: any = null;

  onPeriodDropdownToggle(): void {
    if (this.pendingOpenTimeout) {
      clearTimeout(this.pendingOpenTimeout);
      this.pendingOpenTimeout = null;
    }

    if (this.isDateRangePickerOpen) {
      this.closeDateRangePicker();
      return;
    } else {
      this.pendingOpenTimeout = setTimeout(() => {
        if (this.dateRangeInput && this.dateRangeInput.nativeElement && !this.isDateRangePickerOpen) {
          this.dateRangeInput.nativeElement.click();
        }
        this.pendingOpenTimeout = null;
      }, 100);
    }
  }

  onDateRangePickerOpened(): void {
    setTimeout(() => {
      this.isDateRangePickerOpen = true;
    }, 50);
  }

  onDateRangePickerClosed(): void {
    // Update flag immediately to prevent race conditions
    this.isDateRangePickerOpen = false;

    // Clear any pending open timeout when picker is closed
    if (this.pendingOpenTimeout) {
      clearTimeout(this.pendingOpenTimeout);
      this.pendingOpenTimeout = null;
    }
  }

  private closeDateRangePicker(): void {
    if (this.dateRangeInput && this.dateRangeInput.nativeElement) {
      const picker = $(this.dateRangeInput.nativeElement).data('daterangepicker');
      if (picker) {
        picker.hide();
      }
    }
  }

  private initConversionStatusFlags() {
    forkJoin([
      this.countryService.isPendingFormerchantPayment(),
      this.countryService.isMerchantPaymentApprovedEnable()
    ]).subscribe(
      ([isPendingAndApprovedForMerchantPayment, isMerchantPaymentApproved]: [boolean, boolean]) => {
        this.isPendingAndApprovedForMerchantPayment = isPendingAndApprovedForMerchantPayment;
        this.isMerchantPaymentApproved = isMerchantPaymentApproved;

        this.changeConversionStatusSelector();
      }
    );
  }

  private changeConversionStatusSelectorForConversionDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(new ItemGroup(conversionStatus.all, conversionStatus.all));
    this.conversionStatuses.push(new ItemGroup(conversionStatus.approved, conversionStatus.approved));
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.conversionStatuses.push(
        new ItemGroup(conversionStatus.approvedAndPendingForMerchant, conversionStatus.approvedAndPendingForMerchant),
      );
    }
    this.conversionStatuses.push(new ItemGroup(conversionStatus.pending, conversionStatus.pending));
    this.conversionStatuses.push(new ItemGroup(conversionStatus.rejected, conversionStatus.rejected));
  }

  private changeConversionStatusSelectorForConfirmationDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(new ItemGroup(conversionStatus.all, conversionStatus.all));
    this.conversionStatuses.push(new ItemGroup(conversionStatus.approved, conversionStatus.approved));
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.conversionStatuses.push(
        new ItemGroup(conversionStatus.approvedAndPendingForMerchant, conversionStatus.approvedAndPendingForMerchant),
      );
    }
    if (this.isMerchantPaymentApproved) {
      this.conversionStatuses.push(new ItemGroup(conversionStatus.merchantPaymentApproved, conversionStatus.merchantPaymentApproved));
    }
    this.conversionStatuses.push(new ItemGroup(conversionStatus.rejected, conversionStatus.rejected));
  }

  private changeConversionStatusSelector() {
    if (this.conditions.selectedPeriodBase === periodBase.conversionDate) {
      this.changeConversionStatusSelectorForConversionDate();
    } else if (this.conditions.selectedPeriodBase === periodBase.confirmationDate) {
      this.changeConversionStatusSelectorForConfirmationDate();
      this.changePendingStatusToAll();
    } else if (this.conditions.selectedPeriodBase === periodBase.paidDate) {
      this.changeConversionStatusSelectorForPaidDate();
    }
  }

  private changeConversionStatusSelectorForPaidDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(new ItemGroup(conversionStatus.approved, conversionStatus.approved));
    this.conditions.selectedConversionStatus = conversionStatus.approved;
    this.selectedConversionStatus = new ItemGroup(conversionStatus.approved, conversionStatus.approved);
  }

  get isPaidDateSelected(): boolean {
    return this.conditions.selectedPeriodBase === periodBase.paidDate;
  }

  get isStatusFilterVisible(): boolean {
    return this.conditions.selectedPeriodBase !== periodBase.paidDate;
  }

  private changePendingStatusToAll() {
    if (this.conditions.selectedConversionStatus === conversionStatus.pending) {
      this.conditions.selectedConversionStatus = conversionStatus.all;
      this.selectedConversionStatus = new ItemGroup(conversionStatus.all, conversionStatus.all);
    }
  }

  private resetConversionStatusCheckboxes() {
    if (this.conditions.selectedPeriodBase !== periodBase.paidDate) {
      this.invoiceNumber = '';
      this.conditions.invoiceNumber = '';
      this.selectedConversionStatus = new ItemGroup(conversionStatus.all, conversionStatus.all);
      this.selectedConversionStatusValue = conversionStatus.all;
    }
  }
}
