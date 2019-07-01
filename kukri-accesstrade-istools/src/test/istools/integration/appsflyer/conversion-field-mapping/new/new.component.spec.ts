import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { NewComponent } from "../../../../../../app/istools/integration/";
import { CampaignService, FieldMappingService, PermissionService } from "../../../../../../app/shared/services/";

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName() {

    }
}

class MockFieldMappingService {
    getFieldMappingSetting() {

    }

    getFieldMappingSettingDefault() {

    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

class MockRouter {}

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;
    const mockActi vatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
               { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provid: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockPermissionService },
            ]
        } );
    } );

    beforeEach( inject( [ NewComponent ], ( component: NewComponent ) => {
        uderTest = component;
    }) );

    it( 'Method ngOnInit HOULD call ladCampaignDetails method WHEN called', () => {
        // given
       spyOn( underTest, 'loadCampaignDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
    } );
} );