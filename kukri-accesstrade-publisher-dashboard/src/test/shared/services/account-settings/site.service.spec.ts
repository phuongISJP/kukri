import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, LocalizationService, SiteService
} from '../../../../app';
import { of, Observable } from 'rxjs';
import { Http } from '@angular/http';

export class MockApiService {
    getDataAndExtractDataWithoutJwt(): Observable<any> {
        return of( null );
    }
}

export class MockHttp {
}

export class MockLocalizationService {
}

describe( 'SiteService Test', () => {
    let underTest: SiteService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [SiteService,
                { provide: Http, useValue: new MockHttp() },
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService }]
        } );
    } );

    beforeEach( inject( [SiteService], (
        siteService: SiteService ) => {
        underTest = siteService;
    } ) );

} );