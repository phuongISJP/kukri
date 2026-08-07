import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { EditComponent } from "../../../../../../app/istools/integration/";
import { AlertService, CampaignService, FieldMappingService, PermissionService } from "../../../../../../app/shared/services/";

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

class MockAlertService {
    showSuccess( msg: string ): void {
    }
    showError( msg: string ): void {
    }
}

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockAlertService = new MockAlertService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [EditComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: AlertService, useValue: mockAlertService }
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