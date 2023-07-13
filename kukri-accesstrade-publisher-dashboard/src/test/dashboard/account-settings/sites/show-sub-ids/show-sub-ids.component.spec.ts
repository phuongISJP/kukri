import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { SiteService, SubId } from '../../../../../app';
import {
    ShowSubIdsComponent
} from '../../../../../app/dashboard/account-settings/sites/show-sub-ids/show-sub-ids.component';

class MockRoute {
}

class MockSiteService {
    createSite() {
    };

    isAccessibleUrl() {
    };
}


describe( 'ShowSubIdsComponent Test', () => {
    let underTest: ShowSubIdsComponent;
    const mockRoute = new MockRoute();
    const mockSiteService = new MockSiteService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockRoute }
            ]
        } );
    } );

    beforeEach( inject( [SiteService, ActivatedRoute],
        ( siteService: SiteService, route: ActivatedRoute ) => {
            underTest = new ShowSubIdsComponent( siteService, route );
        } ) );
    it('Method prepareTrackingParams SHOULD prepare tracking params correctly WHEN called', () => {
        // given
        underTest.currentParams = '';
        const otpSubIds: SubId[] = [
            new SubId('label1', 'name1', 'name1'),
            new SubId('label2', 'name2', 'name2'),
        ];
        const customSubIds: SubId[] = [
            new SubId('label3', 'value3', 'name3'),
            new SubId('label4', 'value4', 'name4'),
        ];
        const expectParams = 'name1={name1}&name2={name2}&name3=value3&name4=value4';
        const expectedReviewSubIdsList: SubId[] = [
            new SubId('label1', '{name1}', 'name1'),
            new SubId('label2', '{name2}', 'name2'),
            new SubId('label3', 'value3', 'name3'),
            new SubId('label4', 'value4', 'name4'),
        ];

        // when
        underTest.prepareTrackingParams(otpSubIds, customSubIds);

        // then
        expect(underTest.currentParams).toBe(expectParams);
        expect(underTest.reviewSubIdsList).toEqual(expectedReviewSubIdsList);
    });
} );
