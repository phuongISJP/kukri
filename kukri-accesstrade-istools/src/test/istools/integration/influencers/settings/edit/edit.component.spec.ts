import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { SanitizeHtmlPipe } from 'src/app';
import { EditComponent } from "../../../../../../app/istools/integration/influencers/";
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

describe( 'Component: EditComponent test', () => {
    let underTest: EditComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockProductFeedSynchronizationService = new MockProductFeedSynchronizationService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockExternalFileReaderService = new MockExternalFileReaderService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ EditComponent,
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ProductFeedSynchronizationService, useValue: mockProductFeedSynchronizationService },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe },
                { provide: ExternalFileReaderService, useValue: mockExternalFileReaderService }
            ]
        } );
    } );

    beforeEach( inject( [ EditComponent ], ( newComponent: EditComponent ) => {
        underTest = newComponent;
    }) );

    it( 'Method ngOnInit SHOULD call methods WHEN called', () => {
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