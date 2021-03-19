import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { EditComponent } from "../../../../../../app/istools/integration/influencers/";
import {
    CampaignService,
    CreativeService,
    PermissionService,
    ProductFeedSynchronizationService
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


class MockProductFeedSynchronizationService {
}

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockProductFeedSynchronizationService = new MockProductFeedSynchronizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ EditComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ProductFeedSynchronizationService, useValue: mockProductFeedSynchronizationService }
            ]
        } );
    } );

    beforeEach( inject( [ EditComponent ], ( newComponent: EditComponent ) => {
        underTest = newComponent;
    }) );

    it( 'Method ngOnInit SHOULD call methods WHEN called', () => {
        // given
        const campaignId : number = 11;
        underTest.campaignId = campaignId;
        spyOn( underTest, 'loadCampaignParameter' ).and.stub();
        spyOn( underTest, 'loadSettings' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignParameter ).toHaveBeenCalled();
        expect( underTest.loadSettings ).toHaveBeenCalledWith( campaignId );
    } );
} );