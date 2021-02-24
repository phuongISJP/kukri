import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { NewComponent } from "../../../../../../app/istools/integration/influencers/";
import {
    CampaignService,
    CreativeService,
    PermissionService
} from "../../../../../../app/shared/services/";

class MockActivatedRoute {
}

class MockCampaignService {
}

class MockCreativeService {
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockRouter {
}

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ NewComponent ], ( newComponent: NewComponent ) => {
        underTest = newComponent;
    }) );

    it( 'Method ngOnInit SHOULD call methods and initialize settingDetails WHEN called', () => {
        // given
        const campaignId : number = 11;
        underTest.campaignId = campaignId;
       spyOn( underTest, 'loadCampaignParameter' ).and.stub();
       spyOn( underTest, 'loadCampaignDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignParameter ).toHaveBeenCalled();
        expect( underTest.loadCampaignDetails ).toHaveBeenCalledWith( campaignId );
        expect( underTest.settingDetails.state ).toBe( '0' );
        expect( underTest.settingDetails.brandName ).toBe( '' );
    } );
} );