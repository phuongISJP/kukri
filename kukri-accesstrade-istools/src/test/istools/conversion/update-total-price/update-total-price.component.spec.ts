import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    CountryService,
    LocalizationService,
    ConversionService,
    MonthlyClosureService,
    MomentService,
    PermissionService,
    StaffAccountService,
    DateRangePickerService,
    SharedFunctions
} from '../../../../app';
import { UpdateTotalPriceComponent } from '../../../../app/istools/conversion/update-total-price/update-total-price.component';
import { ToastrService } from 'ngx-toastr';
import { HttpCancelService } from 'src/app/shared/services/common/http-cancel.service';
import { ElementRef } from '@angular/core';

class MockCampaignService {
}

class MockConversionService {
    updateTotalPrice(param: any): Observable<boolean> {
        return null;
    }
}

class MockCountryService { }

class MockLocalizationService {
    localize( localizationString: string ): Observable<string> {
        return of( '' );
    }
}

class MockMomentService { }

class MockMonthlyClosureService { }

class MockPermissionService {
    hasPermission(params: string): Observable<any> {
        return of(null);
    }
}

class MockStaffAccountService { }
class MockElementRef implements ElementRef {
    nativeElement = { value : 'test' };
}
class MockToastrService {
    show(msg: string): any {
        return null;
    }
}

class MockHttpCancelService {
    cancelPendingRequests(): void {
        return;
    }
}

class MockDateRangePickerService {
}

class MockSharedFunctions {
}

describe('UpdateTotalPriceComponent Test', () => {
    let underTest: UpdateTotalPriceComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockConversionService = new MockConversionService();
    const mockLocalizationService = new MockLocalizationService();
    const mockHttpCancelService = new MockHttpCancelService();
    const mockToastrService = new MockToastrService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockSharedFunctions = new MockSharedFunctions();
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], { type: 'text/csv' });
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return blob as File;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: ConversionService, useValue: mockConversionService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: HttpCancelService, useValue: mockHttpCancelService },
                { provide: ToastrService, useValue: mockToastrService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        });
    });

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, StaffAccountService, ConversionService, LocalizationService,
            ToastrService, HttpCancelService, DateRangePickerService, SharedFunctions],
        ( campaignService: CampaignService,
          countryService: CountryService,
          momentService: MomentService,
          monthlyClosureService: MonthlyClosureService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          conversionService: ConversionService,
          localizationService: LocalizationService,
          toastr: ToastrService,
          httpCancelService: HttpCancelService,
          dateRangePickerService: DateRangePickerService,
          sharedFn: SharedFunctions
        ) => {
            underTest = new UpdateTotalPriceComponent(
                campaignService,
                countryService,
                momentService,
                monthlyClosureService,
                permissionService,
                staffAccountService,
                conversionService,
                localizationService,
                toastr,
                httpCancelService,
                dateRangePickerService,
                sharedFn
            );
            underTest.myFileInput = new MockElementRef();
        } ) );

    it('Method getFileInfo SHOULD call showError and clearFile WHEN file type is not CSV', () => {
        // given
        const event = [
            {
                name: 'fileName',
                type: 'text/html',
                size: 100
            }
        ];
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        // when
        underTest.getFileInfo(event);

        // then
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();

    });

    it('Method getFileInfo SHOULD be return correct data WHEN file type is CSV', () => {
        // given
        const event = [
            {
                name: 'fileName',
                type: 'text/csv',
                size: 100
            }
        ];

        // when
        underTest.getFileInfo(event);

        // then
        expect(underTest.progress).toBe(-1);
        expect(underTest.file.name).toBe('fileName');
        expect(underTest.file.size).toBe(100);
    });

    it('Method showSuccess SHOULD be call WHEN upload file success', () => {
        // given
        spyOn(mockToastrService, 'show' ).and.stub();

        // when
        underTest.showSuccess('successMsg');

        // then
        expect(mockToastrService.show).toBeTruthy();
    });

    it('Method showError SHOULD be call WHEN upload file error', () => {
        // given
        spyOn(mockToastrService, 'show').and.stub();

        // when
        underTest.showError('errorMsg');

        // then
        expect(mockToastrService.show).toBeTruthy();
    });

    it('Method upload SHOULD be call updateTotalPrice method WHEN upload file success', () => {
        // given
        const file = createMockFile();
        underTest.conditions.uploadedFile = [file];
        spyOn(mockConversionService, 'updateTotalPrice').and.returnValue(of(true));
        spyOn(underTest, 'showSuccess').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        // when
        underTest.upload();

        // then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.showSuccess).toBeTruthy();
        expect(underTest.clearFile).toBeTruthy();
    });

    it('Method upload SHOULD be call updateTotalPrice method WHEN upload file error', () => {
        // given
        const file = createMockFile();
        underTest.conditions.uploadedFile = [file];
        spyOn(mockConversionService, 'updateTotalPrice').and.returnValue(throwError('error'));
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        // when
        underTest.upload();

        // then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();
    });

    it('Method clearFile SHOULD work well WHEN called', () => {
        // given
        spyOn(underTest, 'cancelPendingRequests').and.stub();

        // when
        underTest.clearFile();

        // then
        expect(underTest.file).toBeNull();
        expect(underTest.uploading).toBeFalsy();
        expect(underTest.progress).toBe(-1);
        expect(underTest.cancelPendingRequests).toHaveBeenCalled();
        expect(underTest.myFileInput.nativeElement.value).toBe('');
    });

    it('Method cancelPendingRequests SHOULD call cancelPendingRequests successfully WHEN called', () => {
        // given
        spyOn(mockHttpCancelService, 'cancelPendingRequests').and.stub();
    
        // when
        underTest.cancelPendingRequests();

        // then
        expect(mockHttpCancelService.cancelPendingRequests).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD call hasAccess WHEN called', () => {
        // given
        spyOn(underTest, 'hasAccess').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.hasAccess).toHaveBeenCalled();
    });
});
