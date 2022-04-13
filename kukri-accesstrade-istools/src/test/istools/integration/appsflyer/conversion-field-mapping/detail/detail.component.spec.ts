import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { DetailComponent } from "../../../../../../app/istools/integration/";
import { CampaignService, FieldMappingService, PermissionService } from "../../../../../../app/shared/services/";

class MockActivatedRoute {
}

class MockCampaignService {
}

class MockFieldMappingService {
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockRouter {
}

describe( 'Component: DetailComponent test', () => {
    let underTest: DetailComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ DetailComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ DetailComponent ], ( detailComponent: DetailComponent ) => {
        underTest = detailComponent;
    } ) );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method WHEN called', () => {
        // given
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    });
} );