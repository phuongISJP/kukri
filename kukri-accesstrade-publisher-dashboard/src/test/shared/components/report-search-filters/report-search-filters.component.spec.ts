import { inject, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { ElementRef } from '@angular/core';
import { Observable, of } from 'rxjs';

import {
    ConversionReportConditions,
    ItemGroup,
    DateRangePickerService,
    DeviceService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    PublisherAccountService,
    CountryService
} from '../../../../app';
import { ReportSearchFiltersComponent } from '../../../../app';
import { ItemValuesPipe } from '../../../../app';

class MockMatDialog {
    open(): any {
        return {
            afterClosed: () => of(null)
        };
    }
}

class MockDateRangePickerService {
    generateOptionsForReportSearch(): any {
        return {
            options: {
                startDate: '2024-01-01',
                endDate: '2024-01-31'
            }
        };
    }
}

class MockDeviceService {
    isMobile(): boolean {
        return false;
    }
}

class MockLocalizationService {
    localize(): Observable<string> {
        return of('');
    }
}

class MockLocalStorageService {
    getItem(): any {
        return null;
    }
    setItem(): void {}
}

class MockMomentService {
    getDateDaysBefore(days: number): string {
        return '2024-01-01';
    }
    getDateToday(): string {
        return '2024-01-31';
    }
    formatDate(date: any): string {
        return '2024-01-01';
    }
}

class MockPublisherAccountService {
    getEmail(): Observable<string> {
        return of('test@example.com');
    }
}

class MockCountryService {
    getZoneId(): Observable<string> {
        return of('UTC');
    }
    isPendingFormerchantPayment(): Observable<boolean> {
        return of(false);
    }
    isMerchantPaymentApprovedEnable(): Observable<boolean> {
        return of(false);
    }
}

class MockItemValuesPipe {
    transform(items: any[], separator: string): string {
        return items.map(item => item.value).join(separator);
    }
}

describe('ReportSearchFiltersComponent Test', () => {
    let underTest: ReportSearchFiltersComponent;
    const mockDialog = new MockMatDialog();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockDeviceService = new MockDeviceService();
    const mockLocalizationService = new MockLocalizationService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockMomentService = new MockMomentService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockItemValuesPipe = new MockItemValuesPipe();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: MatDialog, useValue: mockDialog },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            ]
        });
    });

    beforeEach(inject([
        MatDialog,
        DateRangePickerService,
        DeviceService,
        LocalizationService,
        LocalStorageService,
        MomentService,
        PublisherAccountService,
        CountryService,
        ItemValuesPipe
    ], (
        dialog: MatDialog,
        dateRangePickerService: DateRangePickerService,
        deviceService: DeviceService,
        localizationService: LocalizationService,
        localStorageService: LocalStorageService,
        momentService: MomentService,
        publisherAccountService: PublisherAccountService,
        countryService: CountryService,
        itemValuesPipe: ItemValuesPipe
    ) => {
        underTest = new ReportSearchFiltersComponent(
            localStorageService,
            publisherAccountService,
            deviceService,
            localizationService,
            momentService,
            itemValuesPipe,
            dialog,
            dateRangePickerService,
            countryService
        );
        underTest.conditions = new ConversionReportConditions();
    }));

    it('Method ngOnInit SHOULD initialize component correctly WHEN called', () => {
        // given
        underTest.campaignsForSelector = [new ItemGroup('Campaign 1', 1)];

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.dateRangePickerOptions).toBeDefined();
    });

    it('Method onDateTypeChanged SHOULD update conditions and emit changes WHEN called', () => {
        // given
        const selectedItemGroup = new ItemGroup('CONVERSION_DATE', 'CONVERSION_DATE');
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.onDateTypeChanged(selectedItemGroup);

        // then
        expect(underTest.selectedDateType).toBe(selectedItemGroup);
        expect(underTest.conditions.selectedPeriodBase).toBe('CONVERSION_DATE');
        expect(underTest.isAdvancedFormChanged).toBe(true);
        expect(underTest.updateConditions.emit).toHaveBeenCalled();
    });

    it('Method onPeriodChanged SHOULD update conditions with new dates WHEN called', () => {
        // given
        const event = { fromDate: '2024-01-01', toDate: '2024-01-31' };
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.onPeriodChanged(event);

        // then
        expect(underTest.isAdvancedFormChanged).toBe(true);
        expect(underTest.updateConditions.emit).toHaveBeenCalledWith({
            ...underTest.conditions,
            fromDate: '2024-01-01',
            toDate: '2024-01-31'
        });
    });

    it('Method onConversionStatusChanged SHOULD update status and emit changes WHEN called', () => {
        // given
        const statusValue = 'APPROVED';
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.onConversionStatusChanged(statusValue);

        // then
        expect(underTest.selectedConversionStatusValue).toBe(statusValue);
        expect(underTest.conditions.selectedConversionStatus).toBe(statusValue);
        expect(underTest.isAdvancedFormChanged).toBe(true);
        expect(underTest.updateConditions.emit).toHaveBeenCalled();
    });

    it('Method onInvoiceChanged SHOULD update invoice number and emit changes WHEN called', () => {
        // given
        const event = { target: { value: 'INV-123' } };
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.onInvoiceChanged(event);

        // then
        expect(underTest.invoiceNumber).toBe('INV-123');
        expect(underTest.isAdvancedFormChanged).toBe(true);
        expect(underTest.updateConditions.emit).toHaveBeenCalledWith({
            ...underTest.conditions,
            invoiceNumber: 'INV-123'
        });
    });

    it('Method search SHOULD emit showReport and reset form state WHEN called', () => {
        // given
        spyOn(underTest.showReport, 'emit').and.stub();
        spyOn(underTest, 'onClearKeyword').and.stub();

        // when
        underTest.search();

        // then
        expect(underTest.isSelectedCampaignsChanged).toBe(false);
        expect(underTest.isAdvancedFormChanged).toBe(false);
        expect(underTest.onClearKeyword).toHaveBeenCalled();
        expect(underTest.showReport.emit).toHaveBeenCalled();
    });

    it('Method onDateRangeSelected SHOULD update conditions with selected range WHEN called', () => {
        // given
        const momentRange: any = {
            start: { format: () => '2024-01-01' },
            end: { format: () => '2024-01-31' }
        };
        spyOn(mockMomentService, 'formatDate').and.returnValue('2024-01-01');
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.onDateRangeSelected(momentRange);

        // then
        expect(underTest.isAdvancedFormChanged).toBe(true);
        expect(underTest.updateConditions.emit).toHaveBeenCalled();
    });

    it('Method onOpenReportSearchFiltersMobileDialog SHOULD open mobile dialog with correct data WHEN called', () => {
        // given
        const campaign = new ItemGroup('Campaign 1', 1);
        campaign.checked = true;
        underTest.campaignsForSelector = [campaign];
        underTest.selectedDateType = new ItemGroup('CONVERSION_DATE', 'CONVERSION_DATE');
        underTest.selectedConversionStatus = new ItemGroup('APPROVED', 'APPROVED');
        underTest.invoiceNumber = 'INV-123';
        underTest.conditions.fromDate = '2024-01-01';
        underTest.conditions.toDate = '2024-01-31';

        const mockDialogRef = { afterClosed: () => of(null) };
        spyOn(mockDialog, 'open').and.returnValue(mockDialogRef);

        // when
        underTest.onOpenReportSearchFiltersMobileDialog();

        // then
        expect(mockDialog.open).toHaveBeenCalled();
    });

    it('Method selectQuickPeriod SHOULD update conditions for current month WHEN period type is month', () => {
        // given
        const period = { type: 'month' };
        spyOn(mockMomentService, 'formatDate').and.returnValue('2024-01-01');
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.selectQuickPeriod(period);

        // then
        expect(mockMomentService.formatDate).toHaveBeenCalledTimes(2);
        expect(underTest.updateConditions.emit).toHaveBeenCalledWith(underTest.conditions);
    });

    it('Method selectQuickPeriod SHOULD update conditions for last month WHEN period type is lastMonth', () => {
        // given
        const period = { type: 'lastMonth' };
        spyOn(mockMomentService, 'formatDate').and.returnValue('2024-01-01');
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.selectQuickPeriod(period);

        // then
        expect(mockMomentService.formatDate).toHaveBeenCalledTimes(2);
        expect(underTest.updateConditions.emit).toHaveBeenCalledWith(underTest.conditions);
    });

    it('Method selectQuickPeriod SHOULD update conditions for days period WHEN period has days property', () => {
        // given
        const period = { days: 7 };
        spyOn(mockMomentService, 'formatDate').and.returnValue('2024-01-01');
        spyOn(underTest.updateConditions, 'emit').and.stub();

        // when
        underTest.selectQuickPeriod(period);

        // then
        expect(mockMomentService.formatDate).toHaveBeenCalledTimes(2);
        expect(underTest.updateConditions.emit).toHaveBeenCalledWith(underTest.conditions);
    });

    it('Method onClearKeyword SHOULD clear keyword and reset campaigns WHEN called', () => {
        // given
        underTest.keyword = 'test keyword';
        underTest.campaignsForSelector = [new ItemGroup('Campaign 1', 1)];

        // when
        underTest.onClearKeyword();

        // then
        expect(underTest.keyword).toBe('');
    });

    it('Method onRemoveSelectedItem SHOULD remove item from selected campaigns WHEN called', () => {
        // given
        const itemToRemove = new ItemGroup('Campaign 1', 1);
        itemToRemove.checked = true;
        const itemToKeep = new ItemGroup('Campaign 2', 2);
        itemToKeep.checked = true;
        underTest.campaignsForSelector = [itemToRemove, itemToKeep];
        underTest.searchedCampaigns = [itemToRemove, itemToKeep];
        spyOn(underTest, 'onMultiSelectCampaignChanged').and.stub();

        // when
        underTest.onRemoveSelectedItem(itemToRemove);

        // then
        expect(itemToRemove.checked).toBe(false);
        expect(underTest.onMultiSelectCampaignChanged).toHaveBeenCalled();
    });

    it('Method ngOnDestroy SHOULD clear pendingOpenTimeout WHEN called', () => {
        // given
        const mockTimeoutId = 12345;
        (underTest as any).pendingOpenTimeout = mockTimeoutId;
        spyOn(window, 'clearTimeout').and.stub();

        // when
        underTest.ngOnDestroy();

        // then
        expect(window.clearTimeout).toHaveBeenCalledWith(mockTimeoutId);
        expect((underTest as any).pendingOpenTimeout).toBeNull();
    });

    it('Method ngOnDestroy SHOULD handle null pendingOpenTimeout gracefully WHEN called', () => {
        // given
        (underTest as any).pendingOpenTimeout = null;
        spyOn(window, 'clearTimeout').and.stub();

        // when
        underTest.ngOnDestroy();

        // then
        expect(window.clearTimeout).not.toHaveBeenCalled();
        expect((underTest as any).pendingOpenTimeout).toBeNull();
    });

    it('Method onPeriodDropdownToggle SHOULD clear existing timeout and close picker WHEN picker is open', () => {
        // given
        underTest.isDateRangePickerOpen = true;
        (underTest as any).pendingOpenTimeout = 12345;
        spyOn(window, 'clearTimeout').and.stub();
        spyOn(underTest as any, 'closeDateRangePicker').and.stub();

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.clearTimeout).toHaveBeenCalledWith(12345);
        expect((underTest as any).pendingOpenTimeout).toBeNull();
        expect((underTest as any).closeDateRangePicker).toHaveBeenCalled();
    });

    it('Method onPeriodDropdownToggle SHOULD open picker with timeout WHEN picker is closed', (done) => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = { nativeElement: { click: jasmine.createSpy('click') } } as any;
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            callback();
            return 123 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect(underTest.dateRangeInput.nativeElement.click).toHaveBeenCalled();
        expect((underTest as any).pendingOpenTimeout).toBe(123);
        done();
    });

    it('Method onPeriodDropdownToggle SHOULD not open picker WHEN dateRangeInput is null', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = null;
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            callback();
            return 123 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect((underTest as any).pendingOpenTimeout).toBe(123);
    });

    it('Method onPeriodDropdownToggle SHOULD not open picker WHEN dateRangeInput.nativeElement is null', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = { nativeElement: null } as any;
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            callback();
            return 123 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect((underTest as any).pendingOpenTimeout).toBe(123);
    });

    it('Method onPeriodDropdownToggle SHOULD not open picker WHEN picker is already open', () => {
        // given
        underTest.isDateRangePickerOpen = true;
        (underTest as any).pendingOpenTimeout = null;
        spyOn(window, 'setTimeout').and.stub();

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).not.toHaveBeenCalled();
    });

    it('Method onDateRangePickerClosed SHOULD update flag immediately and clear timeout WHEN called', () => {
        // given
        underTest.isDateRangePickerOpen = true;
        (underTest as any).pendingOpenTimeout = 12345;
        spyOn(window, 'clearTimeout').and.stub();

        // when
        underTest.onDateRangePickerClosed();

        // then
        expect(underTest.isDateRangePickerOpen).toBe(false);
        expect(window.clearTimeout).toHaveBeenCalledWith(12345);
        expect((underTest as any).pendingOpenTimeout).toBeNull();
    });

    it('Method onDateRangePickerClosed SHOULD handle null timeout gracefully WHEN called', () => {
        // given
        underTest.isDateRangePickerOpen = true;
        (underTest as any).pendingOpenTimeout = null;
        spyOn(window, 'clearTimeout').and.stub();

        // when
        underTest.onDateRangePickerClosed();

        // then
        expect(underTest.isDateRangePickerOpen).toBe(false);
        expect(window.clearTimeout).not.toHaveBeenCalled();
        expect((underTest as any).pendingOpenTimeout).toBeNull();
    });

    it('Method onPeriodDropdownToggle SHOULD clear existing timeout before setting new one WHEN called multiple times', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = 12345;
        spyOn(window, 'clearTimeout').and.stub();
        spyOn(window, 'setTimeout').and.returnValue(456 as any);

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.clearTimeout).toHaveBeenCalledWith(12345);
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect((underTest as any).pendingOpenTimeout).toBe(456);
    });

    it('Method onPeriodDropdownToggle SHOULD handle timeout callback when picker becomes open during timeout', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = { nativeElement: { click: jasmine.createSpy('click') } } as any;
        
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            underTest.isDateRangePickerOpen = true;
            callback();
            return 789 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect(underTest.dateRangeInput.nativeElement.click).not.toHaveBeenCalled();
        expect((underTest as any).pendingOpenTimeout).toBe(789);
    });

    it('Method onPeriodDropdownToggle SHOULD handle timeout callback when dateRangeInput becomes null during timeout', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = { nativeElement: { click: jasmine.createSpy('click') } } as any;
        
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            underTest.dateRangeInput = null;
            callback();
            return 101 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect((underTest as any).pendingOpenTimeout).toBe(101);
    });

    it('Method onPeriodDropdownToggle SHOULD handle timeout callback when nativeElement becomes null during timeout', () => {
        // given
        underTest.isDateRangePickerOpen = false;
        (underTest as any).pendingOpenTimeout = null;
        underTest.dateRangeInput = { nativeElement: { click: jasmine.createSpy('click') } } as any;
        
        spyOn(window, 'setTimeout').and.callFake((callback: Function) => {
            underTest.dateRangeInput.nativeElement = null;
            callback();
            return 202 as any;
        });

        // when
        underTest.onPeriodDropdownToggle();

        // then
        expect(window.setTimeout).toHaveBeenCalledWith(jasmine.any(Function), 100);
        expect((underTest as any).pendingOpenTimeout).toBe(202);
    });
});
