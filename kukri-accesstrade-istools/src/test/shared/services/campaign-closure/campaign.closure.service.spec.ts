import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { CampaignClosureConditions, MomentService , UpsertValidatingCampaignClosure} from 'src/app';
import { ApiService } from 'src/app/shared/services/common/api.service';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';
import * as moment from 'moment';
import { Assert } from 'src/test/assert';

export class MockApiService {
    getData(path: string): Observable<any> {
        return of(path);
    }

    getPlainText(): Observable<any> {
        return of(null);
    }

    postDataAndGetResponseStatus(path: string, data: any): Observable<any> {
        return null;
    }

    putDataAndExtractResult(path: string, data: any): Observable<any> {
        return null;
    }
}

export class MockMomentService {
    getStartOfMonthsUtcBy(date: string): moment.Moment {
        return null;
    }
    getEndOfMonthsUtcBy(date: string): moment.Moment {
        return null;
    }
}

describe('CampaignClosureService Test', () => {
    let underTest: CampaignClosureService;
    const mockApiService = new MockApiService();
    const mockMomentService = new MockMomentService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CampaignClosureService,
                { provide: ApiService, useValue: mockApiService },
                { provide: MomentService, useValue: mockMomentService }]
        });
    });

    beforeEach(inject([CampaignClosureService], (
        campaignClosureService: CampaignClosureService) => {
        underTest = campaignClosureService;
    }));

    it('Method getDefaultCampaignClosures SHOULD return correct data WHEN called', () => {
        // given
        const limit: number = 10;
        const page: number = 1;
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        const expected: string = '/v1/staff/campaign-closure?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&page=1&limit=10&status=VALIDATING';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );

        // when
        const actual = underTest.getDefaultCampaignClosures(conditions, limit, page);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getDefaultCampaignClosures SHOULD return correct data WHEN country code is not null', () => {
        // given
        const limit: number = 10;
        const page: number = 1;
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.countryCode = "MY"
        const expected: string = '/v1/staff/campaign-closure?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&page=1&limit=10&countryCode=MY&status=VALIDATING';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );

        // when
        const actual = underTest.getDefaultCampaignClosures(conditions, limit, page);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getDefaultCampaignClosures SHOULD return correct data WHEN campaignIds is not null', () => {
        // given
        const limit: number = 10;
        const page: number = 1;
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.countryCode = "MY"
        conditions.campaignIds = "1";
        const expected: string = '/v1/staff/campaign-closure?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&page=1&limit=10&countryCode=MY&status=VALIDATING&campaignIds=1';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );

        // when
        const actual = underTest.getDefaultCampaignClosures(conditions, limit, page);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method findSummary SHOULD return correct data WHEN called', () => {
        // given
        const cacheKey = 'anc';
        const expected: string = '/v1/staff/campaign-closure/find-summary?key=anc';

        // when
        const actual = underTest.findSummary(cacheKey);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method requestSummary SHOULD return correct data WHEN called', () => {
        // given
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        const expected: string = '/v1/staff/campaign-closure/request-summary?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&status=VALIDATING';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestSummary(conditions);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method requestSummary SHOULD return correct data WHEN country code is not null', () => {
        // given
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.countryCode = "MY"
        const expected: string = '/v1/staff/campaign-closure/request-summary?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&countryCode=MY&status=VALIDATING';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestSummary(conditions);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method requestSummary SHOULD return correct data WHEN campaignIds is not null', () => {
        // given
        const fromDate: string = "2021-11";
        const toDate: string = "2021-11";
        const expectedFromDate = moment.parseZone( '2021-11-01T00:00:00Z' );
        const expectedToDate = moment.parseZone( '2021-11-30T23:59:59Z' );
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.countryCode = "MY"
        conditions.campaignIds = "1";
        const expected: string = '/v1/staff/campaign-closure/request-summary?fromDate=2021%2d11%2d01T00%3A00%3A00Z&toDate=2021%2d11%2d30T23%3A59%3A59Z&countryCode=MY&status=VALIDATING&campaignIds=1';
        spyOn( mockMomentService, 'getStartOfMonthsUtcBy' ).and.returnValue( expectedFromDate );
        spyOn( mockMomentService, 'getEndOfMonthsUtcBy' ).and.returnValue( expectedToDate );
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestSummary(conditions);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getPagingCampaignClosures SHOULD return correct data WHEN called', () => {
        // Given
        const expected = "/v1/staff/campaign-closure?limit=10&page=1&fromDate=2021-01-01T00:00:00.000Z&countryCode=ID&toDate=2021-11-10T00:00:00.000Z&status=VALIDATING";

        // when
        const actual = underTest.getPagingCampaignClosures(expected);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method updateCampaignClosureStatus SHOULD return correct data WHEN called', () => {
        // Given
        const expected = 200;
        const campaignClosureIds: number[] = [1];
        const campaignClosureActionType: string = 'CLOSED_CAMPAIGN';
        const countryCode = 'ID';
        spyOn( mockApiService, 'postDataAndGetResponseStatus' ).and.returnValue( of(200) );

        // when
        const actual = underTest.updateCampaignClosureStatus(campaignClosureIds, campaignClosureActionType, countryCode);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method encodeURIComponent SHOULD return encoded string WHEN called', () => {
        // given
        const zonedDateTime = '2018-08-01T00:00:00+07:00';
        const expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';

        // when
        const actual = underTest.encodeURIComponent( zonedDateTime );

        // then
        Assert.assertSame( expected, actual );
    });

    it('Method asyncExport SHOULD return correct data WHEN called', () => {
        // Given
        const conditions = new CampaignClosureConditions('2022-02', '2022-03');
        const expected = 200;
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( ['1', '2'] );
        spyOn( underTest, 'createDateParameterStartDate' ).and.returnValue( '2022-02' );
        spyOn( underTest, 'createDateParameterEndDate' ).and.returnValue( '2022-02' );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of(200) );

        // when
        const actual = underTest.asyncExport(conditions);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it( 'Method createCampaignIds SHOULD create correct parameters WHEN given campaign IDs and selected campaigns', () => {
        // given
        const campaignIds = '1\n2\n3';
        const selectedCampaigns = '10|15';
        const expectedParameters: string[] = ['1', '2', '3', '10', '15'];
  
        // when
        const actual = underTest.createCampaignIds( campaignIds, selectedCampaigns );
  
        // then
        expect( actual ).toEqual( expectedParameters );
    });

    it('Method upsertValidating SHOULD return correct data WHEN called', () => {
        // Given
        const upsert = new UpsertValidatingCampaignClosure(100, 'note1', '2022-07-04');
        const expected = 200;
        spyOn( mockApiService, 'putDataAndExtractResult' ).withArgs('/v1/staff/campaign-closure/upsert-validating', upsert ).and.returnValue( of(200) );

        // when
        const actual = underTest.upsertValidating(upsert);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });
});
