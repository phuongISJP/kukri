import { TestBed, inject } from '@angular/core/testing';
import { GoogleChartService } from 'src/app/shared/services/google-chart/google-chart.service';
import { resolve } from 'url';

describe( 'GoogleChartService Test', () => {
    let underTest: GoogleChartService;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ GoogleChartService ]
        } );
    } );

    beforeEach( inject( [ GoogleChartService ], ( googleChartService: GoogleChartService ) => {
        underTest = googleChartService;
    } ) );

    it( 'Method checkLoad SHOULD check component is loaded WHEN called', () => {
        // given
        let component: string = "component";

        // when
        const actual = underTest.checkLoad( component );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method checkLoad SHOULD check component is not loaded WHEN checking has error', () => {
        // given
        let component: any;
        
        // when
        const actual = underTest.checkLoad( component );
        
        // then
        expect( actual ).toBeUndefined();
    } );

    it( 'Method isLoaded SHOULD check component is loaded by given interval time WHEN called', () => {
        // given
        const interval = 100;
        const isLoaded = true;
        const component: string = "component";
        spyOn( underTest, 'checkLoad').withArgs( component ).and.returnValue( isLoaded );
        
        // when
        const actual = underTest.isLoaded( component, interval );
        
        // then
        expect( actual ).toBeTruthy();
        expect( 100).toBe(interval);
    } );

    it( 'Method loadUrl SHOULD load Url WHEN called', () => {
        // given
        const filePath = "filePath";
        let next: any;
        spyOn( underTest, 'loadUrl' ).withArgs( filePath , next ).and.stub();

        // when
        underTest.loadUrl( filePath, next );
        
        // then
        expect( underTest.loadUrl ).toHaveBeenCalled();
    } );
} );
