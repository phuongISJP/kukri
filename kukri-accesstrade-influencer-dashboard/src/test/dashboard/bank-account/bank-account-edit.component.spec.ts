import { TestBed, inject } from '@angular/core/testing';
import {
    BankAccountEditorComponent
} from '../../../app';
import { Location } from '@angular/common';

export class MockLocation {
    back(): void { }
};

describe('BankAccountEditorComponent', () => {
    let underTest: BankAccountEditorComponent;
    const mockLocation: MockLocation = new MockLocation();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
           ]
         });
    });
 
    beforeEach( inject( [Location],
            (location: Location) => {
        underTest = new BankAccountEditorComponent(location);
    } ) );

    it( 'Method back SHOULD move to the previous page WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalledWith();
    });
});
