import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { NewComponent } from "../../../../../../app/istools/integration/";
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

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ NewComponent ], ( newComponent: NewComponent ) => {
        underTest = newComponent;
    }) );

    it( 'Method ngOnInit SHOULD call ladCampaignDetails method WHEN called', () => {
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