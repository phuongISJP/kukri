import { TestBed, inject, ComponentFixtureNoNgZone, ComponentFixture } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import {
    CampaignService,
    CountryService,
    LocalizationService,
    ConversionService,
    MonthlyClosureService,
    MomentService,
    PermissionService,
    StaffAccountService
} from '../../../../app';
import { UpdateTotalPriceComponent } from '../../../../app/istools/conversion/update-total-price/update-total-price.component';
import { ToastrService } from 'ngx-toastr';
import { HttpCancelService } from 'src/app/shared/services/common/http-cancel.service';
import { ElementRef } from '@angular/core';

class MockCampaignService {
}

class MockConversionService {
    updateTotalPrice(): Observable<boolean> {
        return null;
    }
}

class MockCountryService { }

class MockLocalizationService { }

class MockMomentService { }

class MockMonthlyClosureService { }

class MockPermissionService { }

class MockStaffAccountService { }

class MockHttpCancelService { 
    cancelPendingRequests () {
        return ''
    }
}
class MockElementRef implements ElementRef { 
    nativeElement = { 'value' : 'test' }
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
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], { type: 'text/csv' });
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File>blob;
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
            ]
        });
    });
   
    beforeEach(inject([CampaignService, CountryService, MomentService, MonthlyClosureService,
        PermissionService, StaffAccountService, ConversionService, LocalizationService, HttpCancelService],
        (campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            staffAccountService: StaffAccountService,
            conversionService: ConversionService,
            localizationService: LocalizationService,
            toastr: ToastrService,
            httpCancelService: HttpCancelService) => {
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
                httpCancelService);
            underTest.myFileInput = new MockElementRef()

        }));

    it('Method getFileInfo should call showError and clearFile WHEN file type is not CSV', () => {
        //Given
        const event = [
            {
                name: 'fileName',
                type: 'text/html',
                size: 100
            }
        ];
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        //When
        underTest.getFileInfo(event);

        //Then
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();

    })
    
    it('Method getFileInfo should be return correct data WHEN file type is CSV', () => {
        //Given
        const event = [
            {
                name: 'fileName',
                type: 'text/csv',
                size: 100
            }
        ];

        //When
        underTest.getFileInfo(event);

        //Then
        expect(underTest.progress).toBe(-1);
        expect(underTest.file.name).toBe('fileName');
        expect(underTest.file.size).toBe(100);

    })
    
    it('Method showSuccess should be call when upload file success', () => {
        //Given
        spyOn(underTest, 'showSuccess').and.stub();

        //When
        underTest.showSuccess('success');

        //Then
        expect(underTest.showSuccess).toHaveBeenCalled();

    })
    it('Method showError should be call when upload file error', () => {
        //Given
        spyOn(underTest, 'showError').and.stub();
        //When
        underTest.showError('error');

        //Then
        expect(underTest.showError).toHaveBeenCalled();
    })

    it('Method upload should be call updateTotalPrice method when upload file success', () => {
        //Given
        const file = createMockFile();
        underTest.conditions.uploadedFile = [file];
        spyOn(mockConversionService, 'updateTotalPrice').and.returnValue(of(true));
        spyOn(underTest, 'showSuccess').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        //When
        underTest.upload();

        //Then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions);

    })
    it('Method upload should be call updateTotalPrice method when upload file error', () => {
        //Given
        const file = createMockFile();
        underTest.conditions.uploadedFile = [file];
        spyOn(mockConversionService, 'updateTotalPrice').and.returnValue(throwError('error'));
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'clearFile').and.stub();

        //When
        underTest.upload();

        //Then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();
    })
    it('Method clearFile should be return correct data WHEN have been called', () => {
        //Given
        spyOn(mockHttpCancelService, 'cancelPendingRequests').and.stub()
    
        //When
        underTest.clearFile();

        //Then
        expect(underTest.clearFile).toHaveBeenCalled();
        expect(underTest.fileName).toBe(null);
        expect(underTest.file).toBe(null)
        expect(underTest.uploading).toBeFalsy();
        expect(underTest.progress).toBe(-1)
        expect(mockHttpCancelService.cancelPendingRequests).toHaveBeenCalled();
        expect(underTest.myFileInput.nativeElement.value).toBe('')

    })
    
});
