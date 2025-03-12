import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';

import { Subscription } from 'rxjs';
import { delay } from 'rxjs/operators';

import { ConversionReportConditions, ItemGroup } from '../../models';
import { DeviceService, LocalizationService, LocalStorageService, MomentService, PublisherAccountService } from '../../services';
import { apiParamValueSeparator, conversionStatus, defaultPeriodForDailyReport, periodBase } from '../../constants';
import { ItemValuesPipe } from '../../pipes';
import {
  ConversionReportSearchMobileDialogComponent
} from '../conversion-report-search-mobile-dialog/conversion-report-search-mobile-dialog.component';
import { MatDialog } from "@angular/material/dialog";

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
  selectedConversionStatus = new ItemGroup(conversionStatus.approved, conversionStatus.approved);
  invoiceNumber = '';

  isSelectedCampaignsChanged = false;
  isAdvancedFormChanged = false;
  isConversionReportCampaignSearchVisible = false;
  isFirstLoad = true;

  isMobile = false;
  private isMobileSubscription: Subscription;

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
        && this.selectedConversionStatus.value === conversionStatus.approved;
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
    return !this.isFirstLoad && !this.isAdvancedFormChanged;
  }

  constructor(
    protected readonly localStorageService: LocalStorageService,
    protected readonly publisherAccountService: PublisherAccountService,
    private readonly deviceService: DeviceService,
    private readonly localizationService: LocalizationService,
    private readonly momentService: MomentService,
    private readonly itemValuesPipe: ItemValuesPipe,
    private readonly dialog: MatDialog,
  ) { }

  ngOnInit() {
    this.updatePlaceHolder();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes) {
      this.selectedDateType = new ItemGroup(this.conditions.selectedPeriodBase, this.conditions.selectedPeriodBase);
      this.selectedConversionStatus = new ItemGroup(this.conditions.selectedConversionStatus, this.conditions.selectedConversionStatus);
      this.invoiceNumber = this.conditions.invoiceNumber;
      this.searchCampaign();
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
    this.selectedCampaigns = [];
    this.keyword = '';
    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }
    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    this.updateConditions.emit({
      ...this.conditions,
      selectedCampaignIds: '',
      selectedCampaignNames: [],
    });
  }

  onClearAllAdvancedForm() {
    this.isAdvancedFormChanged = true;
    this.selectedCampaigns = [];
    this.keyword = '';
    for (const itemGroup of this.campaignsForSelector) {
      itemGroup.checked = false;
    }
    this.searchedCampaigns = this.campaignsForSelector;
    this.updatePlaceHolder();
    this.selectedDateType = this.dateTypes[0];
    this.selectedConversionStatus = new ItemGroup(conversionStatus.approved, conversionStatus.approved);
    this.invoiceNumber = '';
    this.updateConditions.emit({
      ...this.conditions,
      selectedPeriodBase: this.dateTypes[0].name,
      fromDate: this.momentService.getDateDaysBefore(defaultPeriodForDailyReport),
      toDate: this.momentService.getDateToday(),
      selectedConversionStatus: conversionStatus.approved,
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
    this.updateConditions.emit({
      ...this.conditions,
      selectedPeriodBase: selectedItemGroup.value.toString(),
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

  onConversionStatusChanged(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
    this.selectedConversionStatus = selectedItemGroup;
    this.updateConditions.emit({
      ...this.conditions,
      selectedConversionStatus: selectedItemGroup.value.toString(),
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
        const key = selectedItem.name || selectedItem.value.toString();
        return this.localizationService.localize(key);
      }).join(', ');
    }
  }

  private isExistingSearchedItemGroups(name): boolean {
    return this.searchedCampaigns.filter(item => item.name == name).length > 0;
  }
}
