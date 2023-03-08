import {TestBed, inject} from '@angular/core/testing';
import {
    ApiService, BonusService, RegisterFixedBonusCsvConditions,
} from '../../../../app';
import {of, Observable} from 'rxjs';
import {Assert} from 'src/test/assert';
import {HttpClient} from "@angular/common/http";

export class MockApiService {
    postFormDataAndExtractResult(path: string, data: any): Observable<any> {
        return of(path);
    }
}

describe('BonusService Test', () => {
    let underTest: BonusService;
    const mockApiService = new MockApiService();
    const mockHttpClient = new HttpClient(null);
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], {type: 'text/html'});
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File> blob;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [BonusService,
                {provide: ApiService, useValue: mockApiService},
                {provide: HttpClient, useValue: mockHttpClient}
            ]
        });
    });

    beforeEach(inject([BonusService], (
        bonusService: BonusService) => {
        underTest = bonusService;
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
});
