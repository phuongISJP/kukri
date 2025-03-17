import { inject, TestBed } from '@angular/core/testing';
import { ApiService, BonusService, MomentService, RegisterFixedBonusCsvConditions, } from '../../../../app';
import { Observable, of } from 'rxjs';
import { Assert } from 'src/test/assert';

export class MockApiService {
    postFormDataAndExtractResult(path: string, data: any): Observable<any> {
        return of(path);
    }

    putDataAndGetResponseStatus(path: string, data: any): Observable<any> {
        return null;
    }
}

class MockMomentService {
    getToday(): string {
        return '2020-01-01';
    }
}

describe('BonusService Test', () => {
    let underTest: BonusService;
    const mockApiService = new MockApiService();
    const mockMomentService = new MockMomentService();
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], {type: 'text/html'});
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File> blob;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: ApiService, useValue: mockApiService},
                {provide: MomentService, useValue: mockMomentService},
            ]
        });
    });

    beforeEach(inject([ApiService, MomentService], (
        apiService: ApiService,
        momentService: MomentService,
    ) => {
        underTest = new BonusService(apiService, momentService);
    }));

    it('Method registerFixedBonus SHOULD send correct conditions WHEN called', () => {
        // given
        const url: string = '/v1/staff/bonus/fixed-bonus/register-csv';
        const expected: any = 'result';
        const file = createMockFile();
        const conditions = new RegisterFixedBonusCsvConditions();
        conditions.uploadedFile = file;
        const formData = new FormData();
        formData.append('file', conditions.uploadedFile);

        spyOn(mockApiService, 'postFormDataAndExtractResult').and.returnValue(of(expected));

        // when
        let actual = underTest.registerFixedBonus(conditions);

        // then
        expect(mockApiService.postFormDataAndExtractResult).toHaveBeenCalledWith(url, formData);
        actual.subscribe(value => {
            Assert.assertSame(expected, value);
        });
    });

    it('Method updateBonusSettingStatus SHOULD change status WHEN called', () => {
        // given
        const url: string = '/v1/staff/bonus-settings/status';
        const bonusSettingId = 12;
        const status = true;
        spyOn(mockApiService, 'putDataAndGetResponseStatus').and.returnValue(of(200));

        // when
        let actual = underTest.updateBonusSettingStatus(bonusSettingId, status);

        // then
        expect(mockApiService.putDataAndGetResponseStatus).toHaveBeenCalledWith(url, {status: status, bonusSettingId: bonusSettingId});
        actual.subscribe(value => {
            Assert.assertSame(200, value);
        });
    });
});
