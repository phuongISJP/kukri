import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    AiOptimizerService, ApiService,
    MomentService
} from '../../../../app/shared/services';
import { kpiTypes } from './../../../../app/shared/constants/ai-optimizer/ai-optimizer';
import { AiOptimizerConditions } from './../../../../app/shared/models/ai-optimizer/ai-optimizer.model';


export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

describe( 'AiOptimizerService Test', () => {
    let underTest: AiOptimizerService;
    const mockApiService = new MockApiService();

    const zoneId: string = "Asia/Kuala_Lumpur";

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService },
                { provide: MomentService, useValue: MomentService }
            ]
        } );
    } );

    beforeEach(
        inject( [ApiService, MomentService], (
            apiService: ApiService,
            momentService: MomentService ) => {
            underTest = new AiOptimizerService(
                apiService,
                momentService );
        }
        ) );

    it( 'Method getWordTreeData SHOULD call correct API request and return correct data WHEN include all condition', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const conditions: AiOptimizerConditions = createAiOptimizerConditions( fromDate, toDate, '11' );
        const siteId = 1;
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );

        const expected: any = createWordTreeData();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getWordTreeData( siteId, conditions, zoneId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/sites/ai-optimizer?siteId=1&fromDate=2020-01-19&toDate=2020-01-19&kpiType=CVR&campaignId=11' );

        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    } );

    function createAiOptimizerConditions( fromDate: string, toDate: string, campaignId: string ): AiOptimizerConditions {
        const conditions: AiOptimizerConditions = new AiOptimizerConditions( fromDate, toDate );
        conditions.selectedCampaignId = campaignId;
        conditions.selectedCampaignName = 'selectedCampaign';
        conditions.selectedKpiBase = kpiTypes[0].name;
        return conditions;
    }

    function createWordTreeData() {
        return [];
    }
} );
