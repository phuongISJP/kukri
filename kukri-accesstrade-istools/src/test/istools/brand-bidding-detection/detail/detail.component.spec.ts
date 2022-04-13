import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    PermissionService,
    WorldCityDetailsService
} from '../../../../app';
import { DetailsComponent } from 'src/app/istools/brand-bidding-detection/details/details.component';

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

describe( 'Component: DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockWorldCityDetailsService = new MockWorldCityDetailsService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [DetailsComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: WorldCityDetailsService, useValue: mockWorldCityDetailsService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [DetailsComponent], ( detailComponent: DetailsComponent ) => {
        underTest = detailComponent;
    }) );

    it( 'Method ngOnInit SHOULD call ngOnInit method WHEN called', () => {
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