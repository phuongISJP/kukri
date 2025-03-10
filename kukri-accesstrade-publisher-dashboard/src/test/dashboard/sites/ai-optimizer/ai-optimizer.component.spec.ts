import {
    DecisionTreeService
} from './../../../../app/shared/services/common/decision-tree.service';
import {
    AiOptimizerConditions
} from '../../../../app/shared/models/ai-optimizer/ai-optimizer.model';
import { async, inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { Item, ItemGroup } from 'src/app/shared/models/common';
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    SiteService
} from 'src/app/shared/services';

import {
    AiOptimizerComponent
} from '../../../../app/dashboard/sites/ai-optimizer/ai-optimizer.component';
import { periodFrom, periodTo } from 'src/app/shared/constants/ai-optimizer/ai-optimizer';

class MockCampaignService {

    listAffiliatedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return null;
    }
}

class MockDateRangePickerService {
    generateDateRangePickerAiOptimizerOptions(): void { }
}

class MockMomentService {

    getMomentStartDateOfThisMonth(): string {
        return '';
    }
    getDateToday(): string {
        return '';
    }
    getDateTimeToday(): string {
        return '';
    }
    formatDate( momentDate: any, dateFormat: string = 'YYYY-MM-DD' ) {
        return '';
    }

    getMomentDateDaysBefore( days: number ): string {
        return;
    }
    
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockDecisionTreeService {

    get() {
    }
}
describe( 'AiOptimizerComponent Test', () => {
    let underTest: AiOptimizerComponent;
    let mockCampaignService: MockCampaignService = new MockCampaignService();
    let mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    let mockMomentService: MockMomentService = new MockMomentService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockDecisionTreeService: MockDecisionTreeService = new MockDecisionTreeService();

    beforeEach( async(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DecisionTreeService, useValue: mockDecisionTreeService }
            ]
        } )
            .compileComponents();
    } ) );

    beforeEach( inject( [SiteService, CampaignService, DateRangePickerService, MomentService, DecisionTreeService], ( siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        decisionTreeService: DecisionTreeService
    ) => {
        underTest = new AiOptimizerComponent( siteService,
            campaignService,
            dateRangePickerService,
            momentService,
            decisionTreeService
            )
    } ) );

    it( 'Method initConditions SHOULD work correctly WHEN called', () => {
        // given
        const startDateOfThisMonth = '1538319600000';
        const yesterdayTime = '1538319500000';
        const fromDate = '2018-10-01';
        const yesterday = '2018-10-16';
        spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( startDateOfThisMonth );
        spyOn( mockMomentService, 'getMomentDateDaysBefore' ).and.returnValue( yesterdayTime );
        spyOn( mockMomentService, 'formatDate' ).withArgs(startDateOfThisMonth).and.returnValue( fromDate )
                                                    .withArgs(yesterdayTime).and.returnValue(yesterday);

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.fromDate );
        expect( yesterday ).toBe( underTest.toDate );
        const conditions = underTest.conditions;
        expect ( conditions).not.toBeNull;
        expect( fromDate ).toBe( conditions.fromDate );
        expect( yesterday ).toBe( conditions.toDate );
    } );

    it( 'Method initDateRangePicker SHOULD work correctly WHEN called', () => {
        // given
        const fromDate = '2018-10-01';
        const toDate = '2018-10-17';
        spyOn( mockDateRangePickerService, 'generateDateRangePickerAiOptimizerOptions' ).withArgs( fromDate, toDate, periodFrom, periodTo ).and.returnValue( 1 );

        // when
        underTest.initDateRangePicker( fromDate, toDate );

        // then
        expect( mockDateRangePickerService.generateDateRangePickerAiOptimizerOptions ).toHaveBeenCalledWith( fromDate, toDate, periodFrom, periodTo );
        expect( underTest.dateRangePicker ).toBe( 1 );
    } );

    it( 'Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatDate method WHEN called', () => {
        // given
        underTest.conditions = new AiOptimizerConditions( '', '' );
        let momentRange: any = {};
        momentRange.start = '2019-05-01';
        momentRange.end = '2019-06-01';
        let expectedFromDate: string = '2019-05-01';
        let expectedToDate: string = '2019-06-01';

        spyOn( mockMomentService, 'formatDate' ).and.callFake(( time: string ) => {
            if ( time == momentRange.start ) {
                return expectedFromDate;
            } else if ( time == momentRange.end ) {
                return expectedToDate;
            }
        } );

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( momentRange.start ).toBe( underTest.fromDate );
        expect( momentRange.end ).toBe( underTest.toDate );
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
        expect( mockMomentService.formatDate ).toHaveBeenCalledTimes( 2 );
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        underTest.conditions = new AiOptimizerConditions( '', '' );
        const currentSiteId: number = 2;
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( of( currentSiteId ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method onCampaignChanged SHOULD set correct selectedCampaign WHEN selectedCampaign is not null', () => {
        // given
        const selectedCampaign: Item = new Item( 'test', 1 );
        underTest.conditions = new AiOptimizerConditions( '', '' );
        underTest.isDecisionTreeDisplayed = true;

        // when
        underTest.onCampaignChanged( selectedCampaign );

        // then
        expect( underTest.selectedCampaign ).toBe( selectedCampaign );
        expect( underTest.conditions.selectedCampaignId ).toBe( 1 );
        expect( underTest.conditions.selectedCampaignName ).toBe( 'test' );
        expect( underTest.isDecisionTreeDisplayed ).toBeFalsy();

    } );

    it( 'Method onCampaignChanged SHOULD set null WHEN selectedCampaign is null', () => {
        // given
        const selectedCampaign = null;
        underTest.conditions = new AiOptimizerConditions( '', '' );
        underTest.isDecisionTreeDisplayed = true;

        // when
        underTest.onCampaignChanged( selectedCampaign );

        // then
        expect( underTest.selectedCampaign ).toBeNull();
        expect( underTest.conditions.selectedCampaignId ).toBeNull();
        expect( underTest.conditions.selectedCampaignName ).toBeNull();
        expect( underTest.isDecisionTreeDisplayed ).toBeFalsy();
    } );

    it( 'Method analyze SHOULD work correctly WHEN called', () => {
        // given
        const currentSiteId: number = 2;
        spyOn( underTest, 'saveConditions' ).and.stub();
        underTest.isDecisionTreeDisplayed = false;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( of( currentSiteId ) );
        spyOn( mockDecisionTreeService, 'get' ).and.returnValue( of( [] ));

        // when
        underTest.analyze();

        // then
        expect( mockDecisionTreeService.get ).toHaveBeenCalled();
        expect( underTest.saveConditions ).toHaveBeenCalled();
        expect( underTest.isDecisionTreeDisplayed ).toBeTruthy();
    } );
} );
