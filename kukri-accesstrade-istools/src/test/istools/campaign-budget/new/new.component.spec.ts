import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from '../../../../app';
import { NewComponent } from 'src/app/istools/campaign-budget/new/new.component';

class MockActivatedRoute {
};

class MockCampaignService {
};

class MockDateRangePickerService {
};

class MockMomentService {
};

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
};

class MockRouter {
};

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;

    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [NewComponent], ( newComponent: NewComponent ) => {
        underTest = newComponent;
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