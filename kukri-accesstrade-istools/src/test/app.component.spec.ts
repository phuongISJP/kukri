import { TestBed, async } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent, LocalizationService } from '../app';

export class MockLocalizationService {

};

describe( 'App: KukriAccesstradeIstools', () => {
    let mockLocalizationService = new MockLocalizationService();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService }
            ],
            declarations: [
                AppComponent
            ],
            imports: [RouterTestingModule]
        });
    });

    it( 'should create the app', async(() => {
        let fixture = TestBed.createComponent( AppComponent );
        let app = fixture.debugElement.componentInstance;
        expect( app ).toBeTruthy();
    }) );
});
