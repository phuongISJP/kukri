import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    PermissionService,
    BrandBiddingSettingsDetails
} from '../../../../app';
import { DetailsComponent } from 'src/app/istools/brand-bidding-detection/details/details.component';

class MockCampaignService {
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
};

class MockRouter {
}

class MockActivatedRoute {
}

describe( 'Component: DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [DetailsComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [DetailsComponent], ( detailComponent: DetailsComponent ) => {
        underTest = detailComponent;
    }) );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method WHEN called', () => {
        // given
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
    });
});