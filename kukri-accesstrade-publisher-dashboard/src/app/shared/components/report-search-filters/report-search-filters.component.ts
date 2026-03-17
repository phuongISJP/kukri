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
  ViewChild,
} from "@angular/core";

import * as moment from "moment";
import { forkJoin, Subscription } from "rxjs";
import { delay } from "rxjs/operators";

import { MatDialog } from "@angular/material/dialog";
import {
  apiParamValueSeparator,
  conversionStatus,
  defaultPeriodForDailyReport,
  deviceType,
  periodBase,
} from "../../constants";
import { subIdTypes } from "../../constants/reports/sub-id-report";
import {
  comparisonOptions,
  ComparisonPeriodOption,
  ConversionReportConditions,
  ItemGroup,
} from "../../models";
import { ItemValuesPipe } from "../../pipes";
import {
  CountryService,
  DateRangePickerService,
  DeviceService,
  LocalizationService,
  LocalStorageService,
  MomentService,
  PublisherAccountService,
} from "../../services";
import { ReportSearchFiltersMobileDialogComponent } from "../report-search-filters-mobile-dialog/report-search-filters-mobile-dialog.component";

declare let $: any;

export type ComparisonMode = "date" | "month" | "none";

@Component({
  selector: "app-report-search-filters",
  templateUrl: "./report-search-filters.component.html",
  styleUrls: ["./report-search-filters.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportSearchFiltersComponent
  implements OnInit, OnChanges, AfterViewInit, OnDestroy
{
  @Input() conditions: ConversionReportConditions =
    new ConversionReportConditions();
  @Input() campaignsForSelector: ItemGroup[] = [];
  @Input() creativesForSelector: ItemGroup[] = [];
  @Input() conversionStatuses: ItemGroup[] = [];
  @Input() datePickerMode: "day" | "month" = "day";
  @Input() enableComparison: boolean = false;
  @Input() enableSubId: boolean = false;
  @Input() showPaidDateOption: boolean = false;
  @Input() enableCampaignOptions: boolean = true;
  @Input() multiSelectCampaign: boolean = false;
  @Input() enableDevice: boolean = false;
  @Input() enableCreative: boolean = false;
  @Output() updateConditions = new EventEmitter<ConversionReportConditions>();
  @Output() showReport = new EventEmitter();

  @ViewChild("campaignDropdown", { static: false })
  campaignDropdown: ElementRef;

  keyword = "";
  placeHolder = "";
  searchedCampaigns: ItemGroup[];

  periodBase = periodBase;

  get dateTypes(): ItemGroup[] {
    const types = [
      new ItemGroup(periodBase.conversionDate, periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate, periodBase.confirmationDate),
    ];

    if (this.showPaidDateOption) {
      types.push(new ItemGroup(periodBase.paidDate, periodBase.paidDate));
    }

    return types;
  }
  selectedDateType: ItemGroup = this.dateTypes[0];
  selectedConversionStatus = new ItemGroup(
    conversionStatus.all,
    conversionStatus.all,
  );
  deviceTypes = [
    new ItemGroup(deviceType.all),
    new ItemGroup(deviceType.desktop),
    new ItemGroup(deviceType.android),
    new ItemGroup(deviceType.iphone),
    new ItemGroup(deviceType.androidTab),
    new ItemGroup(deviceType.ipad),
  ];
  selectedConversionStatusValue = conversionStatus.all;
  invoiceNumber = "";

  subIdTypes: ItemGroup[] = subIdTypes;

  isPendingAndApprovedForMerchantPayment = false;
  isMerchantPaymentApproved = false;

  comparisonOptions = comparisonOptions;
  compareSelectedPeriodOption?: ComparisonPeriodOption;

  isSelectedCampaignsChanged = false;
  isAdvancedFormChanged = false;
  isConversionReportCampaignSearchVisible = false;
  isFirstLoad = true;
  isDateRangePickerOpen = false;

  isMobile = false;
  private isMobileSubscription: Subscription;

  dateRangePickerOptions;
  dateRangePicker: { options: any; range: string } = {
    options: null,
    range: "",
  };

  @ViewChild("dateRangeInput", { static: false }) dateRangeInput: ElementRef;

  @HostListener("document:click", ["$event"])
  clickOutsideConversionReportCampaignSelectChoicesEvent() {
    this.isConversionReportCampaignSearchVisible = false;
    const campaignSelectChoices = document.getElementById(
      "conversion-report-campaign-select-choices",
    );
    const campaignSearchInput = document.getElementById(
      "conversion-report-campaign-search-input",
    );
    if (event.target === campaignSearchInput) {
      this.keyword = "";
      this.placeHolder = this.localizationService.localize("Campaign Name");
      return;
    }
    if (event.target !== campaignSelectChoices) {
      this.keyword = "";
      this.updatePlaceHolder();
      return;
    }
  }

  get isDisabledSearchCampaignButton() {
    return !this.isFirstLoad && !this.isSelectedCampaignsChanged;
  }

  get isDefaultAdvancedForm() {
    if (this.selectedDateType.value !== periodBase.paidDate) {
      return (
        this.selectedDateType.value === periodBase.conversionDate &&
        this.conditions.fromDate ===
          this.momentService.getDateDaysBefore(
            defaultPeriodForDailyReport - 1,
          ) &&
        this.conditions.toDate === this.momentService.getDateToday() &&
        this.selectedConversionStatus.value === conversionStatus.all &&
        !this.conditions.selectedCampaignId
      );
    }
    return (
      this.selectedDateType.value === periodBase.conversionDate &&
      this.conditions.fromDate ===
        this.momentService.getDateDaysBefore(defaultPeriodForDailyReport - 1) &&
      this.conditions.toDate === this.momentService.getDateToday() &&
      this.invoiceNumber === ""
    );
  }

  get isDisabledClearAllAdvancedFormButton() {
    return this.isDefaultAdvancedForm;
  }

  get isDisabledSearchButton() {
    return (
      !this.isFirstLoad &&
      !this.isAdvancedFormChanged &&
      !this.isSelectedCampaignsChanged
    );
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
  ) {}

  ngOnInit() {
    this.compareSelectedPeriodOption = this.conditions.comparisonPeriodOption;
    this.updatePlaceHolder();
    this.initializeDateRangePicker();
    this.initConversionStatusFlags();
    this.setupDropdownCloseListener();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes) {
      if (changes["conditions"]) {
        this.compareSelectedPeriodOption =
          this.conditions.comparisonPeriodOption;
      }
      this.selectedDateType = new ItemGroup(
        this.conditions.selectedPeriodBase,
        this.conditions.selectedPeriodBase,
      );
      this.selectedConversionStatus = new ItemGroup(
        this.conditions.selectedConversionStatus,
        this.conditions.selectedConversionStatus,
      );
      this.invoiceNumber = this.conditions.invoiceNumber;
      this.searchCampaign();

      if (this.conversionStatuses && this.conversionStatuses.length > 0) {
        if (!this.conditions.selectedConversionStatus) {
          this.selectedConversionStatusValue = conversionStatus.all;
          this.conditions.selectedConversionStatus = conversionStatus.all;
        } else {
          this.selectedConversionStatusValue =
            this.conditions.selectedConversionStatus;
        }
      }

      this.updatePlaceHolder();
      this.initializeDateRangePicker();
    }
  }

  ngAfterViewInit() {
    this.isMobileSubscription = this.deviceService.isMobile$.subscribe(
      (isMobile) => {
        this.isMobile = isMobile;
      },
    );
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

  onOpenReportSearchFiltersMobileDialog() {
    const dialogConfig = {
      data: {
        campaigns: this.campaignsForSelector || [],
        // selectedCampaigns: this.selectedCampaigns || [],
        dateTypes: this.dateTypes,
        selectedDateType: this.selectedDateType,
        conversionStatuses: this.conversionStatuses,
        selectedConversionStatus: this.selectedConversionStatus,
        fromDate: this.conditions.fromDate,
        toDate: this.conditions.toDate,
        invoiceNumber: this.invoiceNumber,
        isFirstLoad: this.isFirstLoad,
      },
      width: "100%",
      height: "100%",
      maxWidth: "100%",
      maxHeight: "100%",
    };
    this.dialog
      .open(ReportSearchFiltersMobileDialogComponent, dialogConfig)
      .afterClosed()
      .pipe(delay(100))
      .subscribe((data) => {
        if (data) {
          // this.selectedCampaigns = data.selectedCampaigns;
          this.selectedDateType = data.selectedDateType;
          this.selectedConversionStatus = data.selectedConversionStatus;
          this.invoiceNumber = data.invoiceNumber;
          this.updatePlaceHolder();
          this.updateConditions.emit({
            ...this.conditions,
            selectedCampaignIds: this.itemValuesPipe.transform(
              data.selectedCampaigns,
              apiParamValueSeparator,
            ),
            selectedCampaignNames: data.selectedCampaigns.map(
              (campaign) => campaign.name,
            ),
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
            if (
              item.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1
            ) {
              if (searchedItem == null) {
                searchedItem = new ItemGroup(
                  itemGroup.name,
                  itemGroup.value,
                  [item],
                  itemGroup.checked,
                );
              } else {
                searchedItem.items.push(item);
              }
            }
          }
        }
        if (
          searchedItem == null &&
          itemGroup.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1
        ) {
          searchedItem = itemGroup;
        }
        if (
          searchedItem != null &&
          !this.isExistingSearchedItemGroups(itemGroup.name)
        ) {
          this.searchedCampaigns.push(searchedItem);
        }
      }
    } else {
      this.searchedCampaigns = this.campaignsForSelector;
    }
  }

  onConversionReportCampaignSearchInputClicked() {
    this.isConversionReportCampaignSearchVisible = true;
    const campaignSearchInput = document.getElementById(
      "conversion-report-campaign-search-input",
    );
    if (campaignSearchInput) {
      campaignSearchInput.setAttribute("aria-expanded", "true");
      const parentMatFormFieldInfix = campaignSearchInput.parentElement;
      if (parentMatFormFieldInfix) {
        setTimeout(() => parentMatFormFieldInfix.classList.add("open"), 0);
      }
    }
  }

  getReportSearchCampaignSelectChoicesMinWidth() {
    const reportSearchFiltersMenuWrapper = document.getElementById(
      "report-search-filters-menu-wrapper",
    );
    if (reportSearchFiltersMenuWrapper) {
      return reportSearchFiltersMenuWrapper.offsetWidth;
    }
    return "100%";
  }

  onClearKeyword() {
    this.keyword = "";
    this.placeHolder = this.localizationService.localize("Campaign Name");
    this.searchCampaign();
  }

  onClearAllCampaigns() {
    this.isSelectedCampaignsChanged = true;
    this.keyword = "";
    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }
    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    if (this.multiSelectCampaign) {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCampaignIds: null,
        selectedCampaignNames: [],
      });
    } else {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCampaignId: undefined,
      });
    }
  }

  onClearAllAdvancedForm() {
    this.isAdvancedFormChanged = true;
    this.keyword = "";

    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }

    this.selectedConversionStatusValue = conversionStatus.all;

    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    this.selectedDateType = this.dateTypes[0];
    this.selectedConversionStatus = new ItemGroup(
      conversionStatus.all,
      conversionStatus.all,
    );
    this.invoiceNumber = "";
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: null,
      selectedCampaignNames: [],
      selectedPeriodBase: this.dateTypes[0].name,
      fromDate: this.momentService.getDateDaysBefore(
        defaultPeriodForDailyReport - 1,
      ),
      toDate: this.momentService.getDateToday(),
      selectedConversionStatus: conversionStatus.all,
      invoiceNumber: "",
      selectedCampaignId: undefined,
    });
    this.isAdvancedFormChanged = true;
  }

  search() {
    this.isConversionReportCampaignSearchVisible = false;
    const campaignSearchInput = document.getElementById(
      "conversion-report-campaign-search-input",
    );
    if (campaignSearchInput) {
      campaignSearchInput.removeAttribute("aria-expanded");
      const parentMatFormFieldInfix = campaignSearchInput.parentElement;
      if (parentMatFormFieldInfix) {
        parentMatFormFieldInfix.classList.remove("open");
      }
    }
    this.isSelectedCampaignsChanged = false;
    this.isAdvancedFormChanged = false;
    this.onClearKeyword();
    this.updatePlaceHolder();
    this.showReport.emit();
  }

  selectCampaign(selectedCampaign: ItemGroup) {
    if (this.multiSelectCampaign) {
      this.selectCampaignMulti(selectedCampaign);
      return;
    }

    if (
      this.conditions.selectedCampaignId &&
      this.conditions.selectedCampaignId.toString() ===
        selectedCampaign.value.toString()
    ) {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCampaignId: undefined,
        selectedCreativeId: undefined,
      });
    } else {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCampaignId: selectedCampaign.value.toString(),
        selectedCreativeId: undefined,
      });
    }
    this.isSelectedCampaignsChanged = true;
  }

  selectCreative(selectedCreative: ItemGroup) {
    this.isAdvancedFormChanged = true;
    if (
      this.conditions.selectedCreativeId === selectedCreative.value.toString()
    ) {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCreativeId: undefined,
      });
    } else {
      this.updateConditions.emit({
        ...this.conditions,
        selectedCreativeId: selectedCreative.value.toString(),
      });
    }
  }

  selectCampaignMulti(selectedCampaign: ItemGroup) {
    this.isSelectedCampaignsChanged = true;
    selectedCampaign.checked = !selectedCampaign.checked;
    const selectedCampaigns = this.campaignsForSelector.filter(
      (campaign) => campaign.checked,
    );
    this.updatePlaceHolder();
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: this.itemValuesPipe.transform(
        selectedCampaigns,
        apiParamValueSeparator,
      ),
      selectedCampaignNames: selectedCampaigns.map((campaign) => campaign.name),
    });
  }

  onMultiSelectCampaignChanged() {
    this.isSelectedCampaignsChanged = true;
    const checkedCampaigns = this.campaignsForSelector.filter(
      (campaign) => campaign.checked,
    );
    this.updatePlaceHolder();
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: this.itemValuesPipe.transform(
        checkedCampaigns,
        apiParamValueSeparator,
      ),
      selectedCampaignNames: checkedCampaigns.map((campaign) => campaign.name),
    });
  }

  getSelectedCampaignsCount(): number {
    return this.campaignsForSelector.filter((c) => c.checked).length;
  }

  get selectedCampaigns(): ItemGroup[] {
    return this.campaignsForSelector.filter((c) => c.checked);
  }

  onRemoveSelectedItem(campaign: ItemGroup) {
    campaign.checked = false;
    this.onMultiSelectCampaignChanged();
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }

  onDateTypeChanged(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.selectedDateType = selectedItemGroup;

    this.conditions.selectedPeriodBase =
      selectedItemGroup.value?.toString() || "";

    this.changeConversionStatusSelector();

    this.resetConversionStatusCheckboxes();

    this.updateConditions.emit({
      ...this.conditions,
      selectedPeriodBase: selectedItemGroup.value?.toString() || "",
    });
  }

  onDeviceChanged(selectedDeviceType: string) {
    this.isAdvancedFormChanged = true;
    this.conditions.selectedDeviceType = selectedDeviceType;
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
    const invoiceNumber = event?.target?.value;
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.invoiceNumber = invoiceNumber || null;
    this.updateConditions.emit({
      ...this.conditions,
      invoiceNumber: this.invoiceNumber,
    });
  }

  private updatePlaceHolder(): void {
    this.placeHolder = this.localizationService.localize("Campaign Name");
  }

  private isExistingSearchedItemGroups(name): boolean {
    return (
      this.searchedCampaigns.filter((item) => item.name == name).length > 0
    );
  }

  private detectPredefinedPeriod(
    fromDate: string,
    toDate: string,
  ): string | null {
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
    if (this.datePickerMode === "month") {
      return this.getMonthlyPeriodText();
    } else {
      return this.getDailyPeriodText();
    }
  }

  private getMonthlyPeriodText(): string {
    if (this.conditions.fromMonth && this.conditions.toMonth) {
      const predefinedMonthPeriod = this.detectPredefinedMonthPeriod(
        this.conditions.fromMonth,
        this.conditions.toMonth,
      );
      if (predefinedMonthPeriod) {
        return this.localizationService.translate(predefinedMonthPeriod);
      }

      const fromMonth = moment(this.conditions.fromMonth, "YYYY-MM").format(
        "MMM YYYY",
      );
      const toMonth = moment(this.conditions.toMonth, "YYYY-MM").format(
        "MMM YYYY",
      );
      return `${fromMonth} - ${toMonth}`;
    }
    return this.localizationService.translate("Custom Period");
  }

  private detectPredefinedMonthPeriod(
    fromMonth: string,
    toMonth: string,
  ): string | null {
    const ranges = this.dateRangePickerService.reportRanges;

    for (const periodName of Object.keys(ranges)) {
      const [rangeMomentFrom, rangeMomentTo] = ranges[periodName];
      const rangeFromFormatted =
        this.momentService.formatMonth(rangeMomentFrom);
      const rangeToFormatted = this.momentService.formatMonth(rangeMomentTo);

      if (rangeFromFormatted === fromMonth && rangeToFormatted === toMonth) {
        return periodName;
      }
    }

    return null;
  }

  private getDailyPeriodText(): string {
    if (this.conditions.fromDate && this.conditions.toDate) {
      const predefinedPeriod = this.detectPredefinedPeriod(
        this.conditions.fromDate,
        this.conditions.toDate,
      );
      if (predefinedPeriod) {
        return this.localizationService.translate(predefinedPeriod);
      }

      const fromDate = this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.fromDate),
        "MMM DD, YYYY",
      );
      const toDate = this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.toDate),
        "MMM DD, YYYY",
      );
      return `${fromDate} - ${toDate}`;
    }

    return this.localizationService.translate("Custom Period");
  }

  hasSelectedDevice(): boolean {
    return (
      this.conditions.selectedDeviceType &&
      this.conditions.selectedDeviceType !== deviceType.all
    );
  }

  hasSelectedPeriod(): boolean {
    if (!this.conditions.fromDate || !this.conditions.toDate) {
      return false;
    }

    const defaultFromDate = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport - 1,
    );
    const defaultToDate = this.momentService.getDateToday();

    return !(
      this.conditions.fromDate === defaultFromDate &&
      this.conditions.toDate === defaultToDate
    );
  }

  hasSelectedDateType(): boolean {
    const selectedType = this.dateTypes.find(
      (type) => type.value === this.conditions.selectedPeriodBase,
    );
    return selectedType
      ? selectedType.value !== this.dateTypes[0].value
      : false;
  }

  onSubIdTypeChanged(selectedSubIdType: string) {
    this.conditions.selectedSubIdType = selectedSubIdType;
  }

  hasSelectedStatus(): boolean {
    return (
      this.selectedConversionStatusValue &&
      this.selectedConversionStatusValue !== conversionStatus.all
    );
  }

  hasSelectedCreative(): boolean {
    return Boolean(this.conditions.selectedCreativeId);
  }

  hasSelectedCampaign(): boolean {
    if (this.multiSelectCampaign) {
      return this.campaignsForSelector.some((campaign) => campaign.checked);
    }
    return Boolean(this.conditions.selectedCampaignId);
  }

  getSelectedDeviceText() {
    if (
      !this.conditions.selectedDeviceType ||
      this.conditions.selectedDeviceType === deviceType.all
    ) {
      return this.localizationService.translate("All Devices");
    }
    return this.conditions.selectedDeviceType;
  }

  getSelectedDateTypeText(): string {
    const selectedType = this.dateTypes.find(
      (type) => type.value === this.conditions.selectedPeriodBase,
    );
    return selectedType
      ? this.localizationService.translate(selectedType.name)
      : this.localizationService.translate("Conversion date");
  }

  getSelectedStatusText(): string {
    if (
      !this.selectedConversionStatusValue ||
      this.selectedConversionStatusValue === conversionStatus.all
    ) {
      return this.localizationService.translate("All status");
    }

    const selectedStatus = this.conversionStatuses.find(
      (status) => status.name === this.selectedConversionStatusValue,
    );
    return selectedStatus
      ? this.localizationService.translate(selectedStatus.name)
      : this.localizationService.translate("All status");
  }

  getSelectedCreativeText(): string {
    if (this.conditions.selectedCreativeId) {
      const selectedCreative = this.creativesForSelector.find(
        (creative) =>
          creative.value.toString() ===
          this.conditions.selectedCreativeId.toString(),
      );
      return selectedCreative?.name;
    } else {
      return this.localizationService.translate("All creatives");
    }
  }

  getSelectedCampaignsText(): string {
    if (this.multiSelectCampaign) {
      const selectedCampaigns = this.campaignsForSelector.filter(
        (campaign) => campaign.checked,
      );
      if (selectedCampaigns.length === 0) {
        return this.localizationService.translate("All campaigns");
      }
      if (selectedCampaigns.length === 1) {
        return selectedCampaigns[0].name;
      }
      return `${selectedCampaigns.length} ${this.localizationService.translate("campaigns selected")}`;
    }
    const selectedCampaignId = this.conditions.selectedCampaignId;
    if (selectedCampaignId) {
      const selectedCampain = this.searchedCampaigns.find(
        (campaign) =>
          campaign.value.toString() === selectedCampaignId.toString(),
      );
      return selectedCampain?.name;
    } else {
      return this.localizationService.translate("All campaigns");
    }
  }

  onCampaignDropdownToggle(): void {
    setTimeout(() => {
      const dropdownElement = document.querySelector(
        ".filter-dropdown-menu.show",
      ) as HTMLElement;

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
    const campaignDropdown = document.querySelector(
      ".filter-item[ngbDropdown] .filter-pill-btn[ngbDropdownToggle]",
    ) as HTMLElement;
    const dropdownElement = document.querySelector(
      ".filter-dropdown-menu.show",
    ) as HTMLElement;

    if (!campaignDropdown || !dropdownElement) {
      return;
    }

    dropdownElement.style.position = "fixed";
    dropdownElement.style.zIndex = "999999";
    dropdownElement.style.isolation = "isolate";
    dropdownElement.style.contain = "layout style paint";

    const triggerRect = campaignDropdown.getBoundingClientRect();

    const top = triggerRect.bottom + 6;
    const left = triggerRect.left;

    dropdownElement.style.top = `${Math.round(top)}px`;
    dropdownElement.style.left = `${Math.round(left)}px`;
    dropdownElement.style.width = "320px";
    dropdownElement.style.maxHeight = "400px";

    dropdownElement.style.pointerEvents = "auto";
  }

  private cleanupDropdown(): void {
    const dropdownElement = document.querySelector(
      ".filter-dropdown-menu",
    ) as HTMLElement;

    if (dropdownElement) {
      dropdownElement.style.position = "";
      dropdownElement.style.top = "";
      dropdownElement.style.left = "";
      dropdownElement.style.zIndex = "";
      dropdownElement.style.isolation = "";
      dropdownElement.style.contain = "";
      dropdownElement.style.pointerEvents = "";
    }
  }

  private setupDropdownCloseListener(): void {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        const dropdownElement = document.querySelector(
          ".filter-dropdown-menu.show",
        ) as HTMLElement;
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
    let expectedToDate: Date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
    );

    if (period.type === "month") {
      expectedFromDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period.type === "lastMonth") {
      expectedFromDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      expectedToDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        0,
        23,
        59,
        59,
      );
    } else {
      expectedFromDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - period.days + 1,
      );
    }

    const fromDateMatch =
      this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.fromDate),
        "YYYY-MM-DD",
      ) ===
      this.momentService.formatDate(moment(expectedFromDate), "YYYY-MM-DD");
    const toDateMatch =
      this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.toDate),
        "YYYY-MM-DD",
      ) === this.momentService.formatDate(moment(expectedToDate), "YYYY-MM-DD");

    return fromDateMatch && toDateMatch;
  }

  selectQuickPeriod(period: any): void {
    const now = new Date();
    let fromDate: Date;
    let toDate: Date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
    );

    if (period.type === "month") {
      fromDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period.type === "lastMonth") {
      fromDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      toDate = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    } else {
      fromDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - period.days + 1,
      );
    }

    this.conditions.fromDate = this.momentService.formatDate(moment(fromDate));
    this.conditions.toDate = this.momentService.formatDate(moment(toDate));
    this.updateConditions.emit(this.conditions);
  }

  private initializeDateRangePicker(): void {
    if (this.datePickerMode === "month") {
      this.dateRangePicker =
        this.dateRangePickerService.generateMonthRangePickerOptions(
          this.conditions.fromMonth,
          this.conditions.toMonth,
          "period-wrapper",
          "right",
        );
      return;
    }

    const dateRangePickerData =
      this.dateRangePickerService.generateOptionsForReportSearch(
        this.conditions.fromDate,
        this.conditions.toDate,
        "period-wrapper",
      );
    this.dateRangePickerOptions = {
      ...dateRangePickerData.options,
      linkedCalendars: true,
      showCustomRangeLabel: true,
      alwaysShowCalendars: true,
      opens: "right",
      drops: "down",
      autoApply: true,
      showDropdowns: false,
      singleDatePicker: false,
      timePicker: false,
      autoUpdateInput: true,
    };

    // Set dateRangePicker object for template binding
    this.dateRangePicker = {
      options: this.dateRangePickerOptions,
      range: dateRangePickerData.range,
    };
  }

  onDateRangeSelected(momentRange: any): void {
    if (this.datePickerMode === "month") {
      this.conditions.fromMonth = this.momentService.formatMonth(
        momentRange.start,
      );
      this.conditions.toMonth = this.momentService.formatMonth(momentRange.end);
    } else {
      this.conditions.fromDate = this.momentService.formatDate(
        momentRange.start,
      );
      this.conditions.toDate = this.momentService.formatDate(momentRange.end);
    }
    this.updateComparisonPeriods();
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
        if (
          this.dateRangeInput &&
          this.dateRangeInput.nativeElement &&
          !this.isDateRangePickerOpen
        ) {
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
    this.isDateRangePickerOpen = false;

    if (this.pendingOpenTimeout) {
      clearTimeout(this.pendingOpenTimeout);
      this.pendingOpenTimeout = null;
    }
  }

  private closeDateRangePicker(): void {
    if (this.dateRangeInput && this.dateRangeInput.nativeElement) {
      const picker = $(this.dateRangeInput.nativeElement).data(
        "daterangepicker",
      );
      if (picker) {
        picker.hide();
      }
    }
  }

  private initConversionStatusFlags() {
    forkJoin([
      this.countryService.isPendingFormerchantPayment(),
      this.countryService.isMerchantPaymentApprovedEnable(),
    ]).subscribe(
      ([isPendingAndApprovedForMerchantPayment, isMerchantPaymentApproved]: [
        boolean,
        boolean,
      ]) => {
        this.isPendingAndApprovedForMerchantPayment =
          isPendingAndApprovedForMerchantPayment;
        this.isMerchantPaymentApproved = isMerchantPaymentApproved;

        this.changeConversionStatusSelector();
      },
    );
  }

  private changeConversionStatusSelectorForConversionDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.all, conversionStatus.all),
    );
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.conversionStatuses.push(
        new ItemGroup(
          conversionStatus.approvedAndPendingForMerchant,
          conversionStatus.approvedAndPendingForMerchant,
        ),
      );
    }
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.pending, conversionStatus.pending),
    );
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.rejected, conversionStatus.rejected),
    );
  }

  private changeConversionStatusSelectorForConfirmationDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.all, conversionStatus.all),
    );
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.conversionStatuses.push(
        new ItemGroup(
          conversionStatus.approvedAndPendingForMerchant,
          conversionStatus.approvedAndPendingForMerchant,
        ),
      );
    }
    if (this.isMerchantPaymentApproved) {
      this.conversionStatuses.push(
        new ItemGroup(
          conversionStatus.merchantPaymentApproved,
          conversionStatus.merchantPaymentApproved,
        ),
      );
    }
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.rejected, conversionStatus.rejected),
    );
  }

  private changeConversionStatusSelector() {
    if (this.conditions.selectedPeriodBase === periodBase.conversionDate) {
      this.changeConversionStatusSelectorForConversionDate();
    } else if (
      this.conditions.selectedPeriodBase === periodBase.confirmationDate
    ) {
      this.changeConversionStatusSelectorForConfirmationDate();
      this.changePendingStatusToAll();
    } else if (this.conditions.selectedPeriodBase === periodBase.paidDate) {
      this.changeConversionStatusSelectorForPaidDate();
    }
  }

  private changeConversionStatusSelectorForPaidDate() {
    this.conversionStatuses = [];
    this.conversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    this.conditions.selectedConversionStatus = conversionStatus.approved;
    this.selectedConversionStatus = new ItemGroup(
      conversionStatus.approved,
      conversionStatus.approved,
    );
  }

  get isPaidDateSelected(): boolean {
    return this.conditions.selectedPeriodBase === periodBase.paidDate;
  }

  get isStatusFilterVisible(): boolean {
    return this.conditions.selectedPeriodBase !== periodBase.paidDate;
  }

  get isCreativeFilterVisible(): boolean {
    return Boolean(this.conditions.selectedCampaignId) && this.enableCreative;
  }

  private changePendingStatusToAll() {
    if (this.conditions.selectedConversionStatus === conversionStatus.pending) {
      this.conditions.selectedConversionStatus = conversionStatus.all;
      this.selectedConversionStatus = new ItemGroup(
        conversionStatus.all,
        conversionStatus.all,
      );
    }
  }

  private resetConversionStatusCheckboxes() {
    if (this.conditions.selectedPeriodBase !== periodBase.paidDate) {
      this.invoiceNumber = "";
      this.conditions.invoiceNumber = "";
      this.selectedConversionStatus = new ItemGroup(
        conversionStatus.all,
        conversionStatus.all,
      );
      this.selectedConversionStatusValue = conversionStatus.all;
    }
  }

  showComparison() {
    // return this.comparisonMode !== "none";
    return this.enableComparison;
  }

  private updateComparisonPeriods(): void {
    // if (!this.compareSelectedPeriodOption || this.comparisonMode === "none") {
    if (!this.compareSelectedPeriodOption || !this.enableComparison) {
      this.resetComparison();
      return;
    }

    switch (this.datePickerMode) {
      case "month":
        this.updateMonthComparison();
        break;

      default:
        this.updateDateComparison();
    }
  }

  private updateMonthComparison(): void {
    const { fromMonth, toMonth } = this.conditions;
    if (!fromMonth || !toMonth) return;

    const start = moment(fromMonth, this.momentService.defaultMonthFormat);
    const end = moment(toMonth, this.momentService.defaultMonthFormat);

    let range;

    if (this.compareSelectedPeriodOption === "previousPeriod") {
      const monthsDiff = end.diff(start, "months") + 1;
      const previousEnd = start.clone().subtract(1, "month");
      const previousStart = previousEnd
        .clone()
        .subtract(monthsDiff - 1, "months");

      range = {
        start: previousStart,
        end: previousEnd,
      };
    } else {
      // "samePeriodLastYear"
      range = {
        start: start.clone().subtract(1, "year"),
        end: end.clone().subtract(1, "year"),
      };
    }

    this.conditions.compareFromMonth = this.momentService.formatMonth(
      range.start,
    );
    this.conditions.compareToMonth = this.momentService.formatMonth(range.end);

    this.conditions.isMonthRangeComparison = true;
  }

  private updateDateComparison(): void {
    const { fromDate, toDate } = this.conditions;
    if (!fromDate || !toDate) return;

    const startDate = new Date(fromDate);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(toDate);
    endDate.setHours(0, 0, 0, 0);

    const range =
      this.compareSelectedPeriodOption === "previousPeriod"
        ? this.calculatePreviousPeriod(startDate, endDate)
        : this.calculateSamePeriodLastYear(startDate, endDate);

    this.conditions.compareFromDate = this.momentService.formatDate(
      moment(range.start),
    );
    this.conditions.compareToDate = this.momentService.formatDate(
      moment(range.end),
    );
    this.conditions.isDateRangeComparison = true;
  }

  private resetComparison(): void {
    this.conditions.compareFromDate = null;
    this.conditions.compareToDate = null;
    this.conditions.compareFromMonth = null;
    this.conditions.compareToMonth = null;
    this.conditions.isDateRangeComparison = false;
    this.conditions.isMonthRangeComparison = false;
  }

  selectComparisonPeriod(option: ComparisonPeriodOption): void {
    // Toggle logic
    if (this.compareSelectedPeriodOption === option) {
      this.compareSelectedPeriodOption = null;
      this.conditions.comparisonPeriodOption = null;
    } else {
      this.compareSelectedPeriodOption = option;
      this.conditions.comparisonPeriodOption = option;
    }

    // this.updateComparisonPeriodOption.emit(this.compareSelectedPeriodOption);

    this.updateComparisonPeriods();
    this.updateConditions.emit(this.conditions);
  }

  private calculatePreviousPeriod(
    startDate: Date,
    endDate: Date,
  ): { start: Date; end: Date } {
    const daysDiff =
      Math.ceil(
        (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
      ) + 1;
    const previousEnd = new Date(startDate);
    previousEnd.setDate(previousEnd.getDate() - 1);
    const previousStart = new Date(previousEnd);
    previousStart.setDate(previousStart.getDate() - daysDiff + 1);
    return { start: previousStart, end: previousEnd };
  }

  private calculateSamePeriodLastYear(
    startDate: Date,
    endDate: Date,
  ): { start: Date; end: Date } {
    const previousYearStart = new Date(startDate);
    previousYearStart.setFullYear(previousYearStart.getFullYear() - 1);
    const previousYearEnd = new Date(endDate);
    previousYearEnd.setFullYear(previousYearEnd.getFullYear() - 1);
    return { start: previousYearStart, end: previousYearEnd };
  }

  getSelectedComparisonText(): string {
    if (!this.compareSelectedPeriodOption) {
      return this.localizationService.translate("Compare With");
    }

    const selectedOption = this.comparisonOptions.find(
      (option) => option.value === this.compareSelectedPeriodOption,
    );

    return selectedOption
      ? this.localizationService.translate(selectedOption.labelKey)
      : this.localizationService.translate("Compare With");
  }
}
