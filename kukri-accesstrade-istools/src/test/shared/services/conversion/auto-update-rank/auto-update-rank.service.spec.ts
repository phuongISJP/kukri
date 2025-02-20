import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    AutoUpdateConversionCondition,
    AutoUpdateConversionRankCreatePayload,
    AutoUpdateConversionRankUpdatePayload,
    AutoUpdateRankService,
    MomentService,
    RankSetting
} from '../../../../../app';
import { Observable, of } from 'rxjs';
import { Assert } from '../../../../assert';
import * as momentTz from 'moment-timezone';

export class MockApiService {
    getData(path: string): Observable<any> {
        return of(path);
    }

    putDataAndExtractData(path: string, data: any): Observable<any> {
        return null;
    }

    postDataAndGetResponseStatus(path: string): Observable<any> {
        return null;
    }

    putDataAndGetResponseStatus(path: string, date: string): Observable<any> {
        return null;
    }
}

export class MockMomentService {
    addDays(date: string, zoneId: string, duration: number): string {
        return null;
    }

    getMomentDate(date: string): any {
        return null;
    }

    changeDateFormatFor(date: string): any {
        return null;
    }
}

describe('AutoUpdateRankService Test', () => {
    let underTest: AutoUpdateRankService;
    const mockApiService = new MockApiService();
    const mockMomentService = new MockMomentService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [AutoUpdateRankService,
                {provide: ApiService, useValue: mockApiService}, {provide: MomentService, useValue: mockMomentService}]
        });
    });

    beforeEach(inject([AutoUpdateRankService], (
        autoUpdateRankService: AutoUpdateRankService) => {
        underTest = autoUpdateRankService;
    }));

    it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is set', () => {
        // given
        const date = '2023-08-01';
        const numberOfDays = 1;
        const addedDays = momentTz.parseZone('2023-08-02T00:00:00+07:00');
        const expected = '2023%2d08%2d02T00%3A00%3A00%2B07%3A00';
        const zoneId = 'Asia/Bangkok';
        spyOn(mockMomentService, 'addDays').and.returnValue(addedDays);
        spyOn(underTest, 'encodeURIComponent').and.returnValue(expected);

        // when
        const actual = underTest.createDateParameter(date, zoneId, numberOfDays);

        // then
        Assert.assertSame(expected, actual);
        expect(mockMomentService.addDays).toHaveBeenCalledWith(date, zoneId, numberOfDays);
        expect(underTest.encodeURIComponent).toHaveBeenCalledWith(addedDays.format());
    });

    it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is not set', () => {
        // given
        const date = '2023-08-01';
        const addedDays = momentTz.parseZone('2023-08-01T00:00:00+07:00');
        const expected = '2023%2d08%2d01T00%3A00%3A00%2B07%3A00';
        const numberOfDays = 0;
        const zoneId = 'Asia/Bangkok';
        spyOn(mockMomentService, 'addDays').and.returnValue(addedDays);
        spyOn(underTest, 'encodeURIComponent').and.returnValue(expected);

        // when
        const actual = underTest.createDateParameter(date, zoneId, numberOfDays);

        // then
        Assert.assertSame(expected, actual);
        expect(mockMomentService.addDays).toHaveBeenCalledWith(date, zoneId, numberOfDays);
        expect(underTest.encodeURIComponent).toHaveBeenCalledWith(addedDays.format());
    });

    it('Method encodeURIComponent SHOULD return encoded string WHEN called', () => {
        // given
        const zonedDateTime = '2023-08-01T00:00:00+07:00';
        const expected = '2023%2d08%2d01T00%3A00%3A00%2B07%3A00';

        // when
        const actual = underTest.encodeURIComponent( zonedDateTime );

        // then
        Assert.assertSame( expected, actual );
    });

    it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given Campaign IDs', () => {
        // given
        const campaignIds = [1, 2, 3];
        const parameters: string[] = [];
        const expectedParameters: string[] = [ 'campaignIds=1|2|3' ];

        // when
        underTest.createCampaignIdsParameter( campaignIds, parameters);

        // then
        expect( parameters ).toEqual( expectedParameters );
    });

    it('Method createCampaignIdsParameter SHOULD create empty parameters WHEN given empty Campaign IDs', () => {
        // given
        const campaignIds = [];
        const parameters: string[] = [];
        const expectedParameters: string[] = [];

        // when
        underTest.createCampaignIdsParameter( campaignIds, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
    });

    it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given Publisher IDs', () => {
        // given
        const publisherIds = [1, 2, 3];
        const parameters: string[] = [];
        const expectedParameters: string[] = [ 'publisherIds=1|2|3' ];

        // when
        underTest.createPublisherIdsParameter( publisherIds, parameters);

        // then
        expect( parameters ).toEqual( expectedParameters );
    });

    it('Method createPublisherIdsParameter SHOULD create empty parameters WHEN given empty Publisher IDs', () => {
        // given
        const publisherIds = [];
        const parameters: string[] = [];
        const expectedParameters: string[] = [];

        // when
        underTest.createPublisherIdsParameter( publisherIds, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
    });

    it('Method getRankSettings SHOULD return correct uri WHEN called', () => {
        // given
        const zoneId = 'Asia/Bangkok';
        const fromDate = '2023-07-01';
        const toDate = '2023-07-02';
        const conditions = new AutoUpdateConversionCondition(
            fromDate, toDate, 1, true,
            'NUMBER_OF_CONVERSIONS', 10, [30, 39], [369, 33]);
        const fromDateParameter = '2023%2d07%2d01T00%3A00%3A00%2B07%3A00';
        const toDateParameter = '2023%2d07%2d02T00%3A00%3A00%2B07%3A00';
        const expected = '/v1/staff/conversion/automatic-update-rank-settings?page=1&limit=10&calculationType=NUMBER_OF_CONVERSIONS&status=true&fromDate=2023%2d07%2d01T00%3A00%3A00%2B07%3A00&toDate=2023%2d07%2d02T00%3A00%3A00%2B07%3A00&campaignIds=30|39&publisherIds=369|33';
        spyOn(underTest, 'createDateParameter').and.callFake( (arg) =>  {
            if (arg === fromDate) {
                return fromDateParameter;
            } else if (arg === toDate) {
                return toDateParameter;
            }
        });

        // when
        const actual = underTest.getRankSettings(conditions, zoneId);

        // then
        actual.subscribe(value => {
            Assert.assertSame(expected, value);
        });
    });

    it('Method getRankSettingsHistories SHOULD return correct uri WHEN called', () => {
        // given
        const id = '649e3edb97ad34440d706201';
        const expected = '/v1/staff/conversion/automatic-update-conversion-rank-histories/649e3edb97ad34440d706201';

        // when
        const actual = underTest.getRankSettingsHistories(id);

        // then
        actual.subscribe(value => {
            Assert.assertSame(expected, value);
        });
    });

    it('Method getConversionRankSettingDetails SHOULD return correct uri WHEN called', () => {
        // given
        const id = '649e3edb97ad34440d706201';
        const expected = '/v1/staff/automatic-update-conversion-rank-settings/649e3edb97ad34440d706201';

        // when
        const actual = underTest.getConversionRankSettingDetails(id);

        // then
        actual.subscribe(value => {
            Assert.assertSame(expected, value);
        });
    });

    it('Method createConversionRankSettings SHOULD return correct data WHEN called', () => {
        // Given
        const expected = 200;
        const zoneId = 'Asia/Bangkok';
        const rankSettings: RankSetting[] = [{greaterThanEqual: 0, lessThan: 3, rank: 5}];
        const payload: AutoUpdateConversionRankCreatePayload =
            new AutoUpdateConversionRankCreatePayload( '2023-07-01', '2023-07-02',
            'NUMBER_OF_CONVERSIONS', rankSettings);
        payload.campaignIds = [30, 39];
        spyOn( mockApiService, 'postDataAndGetResponseStatus' ).and.returnValue( of(200) );

        // when
        const actual = underTest.createConversionRankSettings(payload, zoneId);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method updateConversionRankSettings SHOULD return correct data WHEN called', () => {
        // Given
        const expected = 200;
        const url = '/v1/staff/conversion/automatic-update-rank-settings/update';
        const id = '649e3edb97ad34440d706201';
        const rankSettings: RankSetting[] = [{greaterThanEqual: 0, lessThan: 3, rank: 5}];
        const payload: AutoUpdateConversionRankUpdatePayload =
            new AutoUpdateConversionRankUpdatePayload( id, rankSettings);
        spyOn( mockApiService, 'putDataAndExtractData' ).and.returnValue( of(200) );

        // when
        const actual = underTest.updateConversionRankSettings(payload);

        // then
        expect(mockApiService.putDataAndExtractData).toHaveBeenCalledWith(url, payload);
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method updateStatusConversionRankSettings SHOULD return correct data WHEN called', () => {
        // Given
        const expected = 200;
        const url = '/v1/staff/conversion/automatic-update-conversion-rank-settings/update-status';
        const payload = {id: '649e3edb97ad34440d706201', status: true};
        spyOn( mockApiService, 'putDataAndExtractData' ).and.returnValue( of(200) );

        // when
        const actual = underTest.updateStatusConversionRankSettings(payload);

        // then
        expect(mockApiService.putDataAndExtractData).toHaveBeenCalledWith(url, payload);
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it( 'Method calculateRankSetting SHOULD call correct method WHEN called', () => {
        // given
        spyOn( mockApiService, 'putDataAndGetResponseStatus' ).and.returnValue( of( true ) );

        // when
        underTest.calculateRankSetting();

        // then
        expect( mockApiService.putDataAndGetResponseStatus ).toHaveBeenCalledWith( '/v1/staff/conversion/automatic-update-rank-setting/calculate', '' );
    } );

});
