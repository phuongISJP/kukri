import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { SanitizeHtmlPipe } from 'src/app';
import { NewComponent } from "../../../../../../app/istools/integration/influencers/";
import {
    CampaignService,
    CreativeService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../../app/shared/services/";

class MockActivatedRoute {
}

class MockCampaignService {
}

class MockCreativeService {
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockRouter {
}

class MockProductFeedSynchronizationService {
}

class MockSanitizeHtmlPipe {
    transform() {
    }
}

class MockExternalFileReaderService {
    read( path: string ) {
    }
}

describe( 'Component: NewComponent test', () => {
    let underTest: NewComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockProductFeedSynchronizationService = new MockProductFeedSynchronizationService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockExternalFileReaderService = new MockExternalFileReaderService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ NewComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ProductFeedSynchronizationService, useValue: mockProductFeedSynchronizationService },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe },
                { provide: ExternalFileReaderService, useValue: mockExternalFileReaderService }
            ]
        } );
    } );

    beforeEach( inject( [ NewComponent ], ( newComponent: NewComponent ) => {
        underTest = newComponent;
    }) );

    it( 'Method ngOnInit SHOULD call methods and initialize settingDetails WHEN called', () => {
        // given
        const campaignId : number = 11;
        underTest.campaignId = campaignId;
        spyOn( underTest, 'loadCampaignParameter' ).and.stub();
        spyOn( underTest, 'loadSettings' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignParameter ).toHaveBeenCalled();
        expect( underTest.loadSettings ).toHaveBeenCalledWith( campaignId );
    } );
} );