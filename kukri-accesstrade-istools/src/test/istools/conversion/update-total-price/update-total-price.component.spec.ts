import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import { env } from "../../../../environments/environment";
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
import { Response, ResponseOptions } from "@angular/http";
import {UpdateTotalPriceComponent} from '../../../../app/istools/conversion/update-total-price/update-total-price.component';
import {ToastrService} from 'ngx-toastr';
import { UpdateTotalPriceConditions } from 'src/app/shared/models/conversion/update-total-price.model';

class MockCampaignService {
};

class MockConversionService {
    updateTotalPrice( conditions: UpdateTotalPriceConditions ): Observable<boolean> {
        return null;
    }
};

class MockCountryService {
};

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {}): Observable<string> {
        return of( "" );
    }
};

class MockMomentService {
    getDateToday() {
    }
};

class MockMonthlyClosureService {
};

class MockPermissionService {
};

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
};

describe( 'UpdateTotalPriceComponent Test', () => {
    let underTest: UpdateTotalPriceComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockConversionService = new MockConversionService();
    const mockLocalizationService = new MockLocalizationService();

    const createMockFile = ( fileName: string = 'fileName' ): File => {
        const blob = new Blob( [''], { type: 'text/csv' });
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File>blob;
    };

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: ConversionService, useValue: mockConversionService },
                { provide: LocalizationService, useValue: mockLocalizationService },
            ]
        });
    });

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, StaffAccountService, ConversionService, LocalizationService],
        ( campaignService: CampaignService,
          countryService: CountryService,
          momentService: MomentService,
          monthlyClosureService: MonthlyClosureService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          conversionService: ConversionService,
          localizationService: LocalizationService, toastr : ToastrService ) => {
            underTest = new UpdateTotalPriceComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, conversionService, localizationService, toastr );
        }) );

    it('Method getFileInfo should be call when drag file and return file info', () => {
        //Given
        const file = createMockFile();
        const fileInfo = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type
        };
        spyOn(underTest, 'getFileInfo').and.returnValue(fileInfo);

        //When
        underTest.getFileInfo(Event, 'drop');

        //Then
        expect(underTest.getFileInfo).toHaveBeenCalledWith(file);
        expect(underTest.getFileInfo).toEqual(fileInfo);
    })
    it('Method getFileInfo should be call when change file and return file info', () => {
        //Given
        const file = createMockFile();
        const fileInfo = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type
        };
        spyOn(underTest, 'getFileInfo').and.returnValue(fileInfo);

        //When
        underTest.getFileInfo(Event, 'change');

        //Then
        expect(underTest.getFileInfo).toHaveBeenCalledWith(file);
        expect(underTest.getFileInfo).toEqual(fileInfo);
    })
    it('Method upload should be call when upload file', () => {
        //Given
        const file = createMockFile();
        spyOn(underTest, 'upload');

        //When
        underTest.upload();

        //Then
        expect(underTest.upload).toHaveBeenCalledWith(file);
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
    it ('Method clearFile should be call when upload file', () => {
        //Given
        spyOn(underTest, 'clearFile').and.stub();
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'showSuccess').and.stub();
        spyOn(underTest, 'upload').and.stub();

        //When
        underTest.clearFile();

        //Then
        expect(underTest.clearFile).toHaveBeenCalled();
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.showSuccess).toHaveBeenCalled();
        expect(underTest.upload).toHaveBeenCalled();

    })
    it('Method updateTotalPrice should be call when upload file success', () => {
        //Given
        spyOn(mockConversionService, 'updateTotalPrice').and.stub();
        spyOn(underTest, 'showSuccess').and.stub();
        spyOn(underTest, 'upload').and.stub();
        spyOn(underTest, 'clearFile').and.stub();
        spyOn(underTest, 'getFileInfo').and.returnValue({
            fileName: 'fileName',
            fileSize: 1,
            fileType: 'text/csv'
        });

        //When
        underTest.upload();

        //Then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions)
        expect(underTest.showSuccess).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();
        expect(underTest.getFileInfo).toHaveBeenCalled();

    })
    it('Method updateTotalPrice should be call when upload file error', () => {
        //Given
        spyOn(mockConversionService, 'updateTotalPrice').and.stub();
        spyOn(underTest, 'showError').and.stub();
        spyOn(underTest, 'clearFile').and.stub();
        spyOn(underTest, 'getFileInfo').and.returnValue({
            fileName: 'fileName',
            fileSize: 1,
            fileType: 'text/csv'
        });
        //When
        underTest.upload();

        //Then
        expect(mockConversionService.updateTotalPrice).toHaveBeenCalledWith(underTest.conditions)
        expect(underTest.showError).toHaveBeenCalled();
        expect(underTest.clearFile).toHaveBeenCalled();
        expect(underTest.getFileInfo).toHaveBeenCalled();

    })
});
