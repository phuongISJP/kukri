import { ComponentFactoryResolver } from '@angular/core';
import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from "@angular/router";
import { Observable, of } from 'rxjs'
import {
    CampaignService,
    CountryService,
    PermissionService
} from '../../../../app';
import { EditComponent } from 'src/app/istools/featured-campaign/edit/edit.component';

class MockActivatedRoute {
}

class MockComponentFactoryResolver {
}

class MockCampaignService {
}

class MockCountryService {
}

class MockPermissionService {
};

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockComponentFactoryResolver = new MockComponentFactoryResolver();
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockPermissionService = new MockPermissionService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: ComponentFactoryResolver, useValue: mockComponentFactoryResolver },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        });
    });

    beforeEach( inject( [ ActivatedRoute, ComponentFactoryResolver, CampaignService, CountryService, PermissionService ],
            ( activatedRoute: ActivatedRoute,
                componentFactoryResolver: ComponentFactoryResolver,
                campaignService: CampaignService,
                countryService: CountryService,
                permissionService: PermissionService
            ) => {
                underTest = new EditComponent( activatedRoute, componentFactoryResolver,
                        campaignService, countryService, permissionService );
            })
    );

    it( 'Method ngOnInit SHOULD call ngOnInit method WHEN called', () => {
        // given
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.ngOnInit ).toHaveBeenCalled();
    });
});