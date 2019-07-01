import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable } from "rxjs/Observable";
import { EditComponent } from "../../../../../../app/istools/integration/";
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

class MockRouter { }

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [EditComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockPermissionService },
            ]
        });
    });

    beforeEach( inject( [EditComponent], ( editComponent: EditComponent ) => {
        underTest = editComponent;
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