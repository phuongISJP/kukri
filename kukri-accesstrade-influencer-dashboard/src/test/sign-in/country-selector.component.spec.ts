import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { async, ComponentFixture, TestBed, inject } from '@angular/core/testing';

import { CountrySelectorComponent } from '../../app/sign-in/country-selector/country-selector.component';
import { ActivatedRoute, Router } from '@angular/router';
import { Country } from 'src/app/shared';
import { Observable } from 'rxjs';

export class MockRouter {
    navigate(): void { }
}
export class MockActivatedRoute {
    queryParams = {
    };
}
export class MockMatDialogRef {
    close(): void { }
}
describe( 'CountrySelectorComponent Test', () => {
    let underTest: CountrySelectorComponent;
    let mockRouter = new MockRouter();
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();
    const country1: Country = new Country( 'SG', 'Singapore' );
    const country2: Country = new Country( 'ID', 'Indonesia' );
    const country3: Country = new Country( 'MY', 'Malaysia' );
    const activeCountries: Country[] = [country1, country2, country3];
    beforeEach( async(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: activeCountries },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
            ],
            declarations: [CountrySelectorComponent]
        } )
            .compileComponents();
    } ) );

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' )
        }
        TestBed.configureTestingModule( {
            providers: [
            ]
        } );
    } );
    beforeEach( inject( [MAT_DIALOG_DATA, Router, ActivatedRoute, MatDialogRef],
        ( activeCountries: Country[], router: Router, activatedRoute: ActivatedRoute, matDialogRef: MatDialogRef<CountrySelectorComponent> ) => {
            underTest = new CountrySelectorComponent( activeCountries, router, activatedRoute, matDialogRef );
        } ) );

    it( 'Method chooseCountry SHOULD work correctly WHEN called', () => {
        // given
        const countryCode = 'SG';
        spyOn( mockMatDialogRef, 'close' ).and.stub();

        // when
        underTest.chooseCountry( countryCode );

        // then
        expect( underTest.selectedCountryCode ).toEqual( countryCode );
    } );
} );
