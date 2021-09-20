import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { async, ComponentFixture, TestBed, inject } from '@angular/core/testing';

import { CountrySelectorComponent } from '../../app/sign-in/country-selector/country-selector.component';
import { Country } from 'src/app/shared';
import { TranslateModule } from '@ngx-translate/core';

export class MockMatDialogRef {
    close(): void { }
}
describe( 'CountrySelectorComponent Test', () => {
    let underTest: CountrySelectorComponent;
    const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();
    const country1: Country = new Country( 'SG', 'Singapore' );
    const country2: Country = new Country( 'ID', 'Indonesia' );
    const country3: Country = new Country( 'MY', 'Malaysia' );
    const activeCountries: Country[] = [country1, country2, country3];
    beforeEach( async(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: activeCountries },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
            ],
            declarations: [CountrySelectorComponent],
            imports: [TranslateModule.forRoot()]
        } )
            .compileComponents();
    } ) );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
            ]
        } );
    } );
    beforeEach( inject( [MAT_DIALOG_DATA, MatDialogRef],
        ( activeCountries: Country[], matDialogRef: MatDialogRef<CountrySelectorComponent> ) => {
            underTest = new CountrySelectorComponent( activeCountries, matDialogRef );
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
