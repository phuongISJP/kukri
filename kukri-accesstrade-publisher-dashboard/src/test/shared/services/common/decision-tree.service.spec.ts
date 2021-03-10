import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { DecisionTreeService } from 'src/app/shared/services/common/decision-tree.service';
import { ApiService, MomentService } from '../../../../app/shared/services';
import { kpiTypes } from './../../../../app/shared/constants/ai-optimizer/ai-optimizer';
import { AiOptimizerConditions } from './../../../../app/shared/models/ai-optimizer/ai-optimizer.model';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

describe( 'DecisionTreeService Test', () => {
    let underTest: DecisionTreeService;

    const mockApiService = new MockApiService();

    const zoneId: string = "Asia/Kuala_Lumpur";

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ 
                { provide: ApiService, useValue: mockApiService },
                { provide: MomentService, useValue: MomentService } ]
        } );
    } );

    beforeEach( inject( [ ApiService, MomentService ], ( apiService: ApiService, momentService: MomentService ) => {
        underTest = new DecisionTreeService( apiService, momentService );
    } ) );

    it( 'Method checkLoad SHOULD check component is loaded WHEN called', () => {
        // given
        let component: string = "component";

        // when
        const actual = underTest.checkLoad( component );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method checkLoad SHOULD check component is not loaded WHEN checking has error', () => {
        // given
        let component: any;
        
        // when
        const actual = underTest.checkLoad( component );
        
        // then
        expect( actual ).toBeUndefined();
    } );

    it( 'Method isLoaded SHOULD check component is loaded by given interval time WHEN called', () => {
        // given
        const interval = 100;
        const isLoaded = true;
        const component: string = "component";
        spyOn( underTest, 'checkLoad').withArgs( component ).and.returnValue( isLoaded );
        
        // when
        const actual = underTest.isLoaded( component, interval );
        
        // then
        expect( actual ).toBeTruthy();
        expect( 100).toBe(interval);
    } );

    it( 'Method loadUrl SHOULD load Url WHEN called', () => {
        // given
        const filePath = "filePath";
        let next: any;
        spyOn( underTest, 'loadUrl' ).withArgs( filePath , next ).and.stub();

        // when
        underTest.loadUrl( filePath, next );
        
        // then
        expect( underTest.loadUrl ).toHaveBeenCalled();
    } );

    it( 'Method get SHOULD call correct API request and return correct data WHEN include all condition', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const conditions: AiOptimizerConditions = createAiOptimizerConditions( fromDate, toDate, '11' );
        const siteId = 1;
        const publisherId = 1;
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );

        const expected: any = createDecisionTreeData();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.get( publisherId, siteId, conditions, zoneId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/sites/decision-tree?publisherId=1&siteId=1&fromDate=2020-01-19&toDate=2020-01-19&kpiType=CVR&campaignId=11' );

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

    function createDecisionTreeData() {
        return [];
    }
} );
