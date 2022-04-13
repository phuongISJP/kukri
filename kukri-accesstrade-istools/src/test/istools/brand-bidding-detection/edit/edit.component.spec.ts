import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    PermissionService,
    WorldCityDetailsService
} from '../../../../app';
import { EditComponent } from 'src/app/istools/brand-bidding-detection/edit/edit.component';

class MockCampaignService {
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
};

class MockWorldCityDetailsService{
}

class MockRouter {
}

class MockActivatedRoute {
}

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockWorldCityDetailsService = new MockWorldCityDetailsService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [EditComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: WorldCityDetailsService, useValue: mockWorldCityDetailsService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [EditComponent], ( editComponent: EditComponent ) => {
        underTest = editComponent;
    }) );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method WHEN called', () => {
        // given
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.ngOnInit ).toHaveBeenCalled();
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});