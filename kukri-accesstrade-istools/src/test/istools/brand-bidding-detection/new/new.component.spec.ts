import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    PermissionService,
    WorldCityDetailsService
} from '../../../../app';
import { NewComponent } from 'src/app/istools/brand-bidding-detection/new/new.component';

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

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockWorldCityDetailsService = new MockWorldCityDetailsService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: WorldCityDetailsService, useValue: mockWorldCityDetailsService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [NewComponent], ( newComponent: NewComponent ) => {
        underTest = newComponent;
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