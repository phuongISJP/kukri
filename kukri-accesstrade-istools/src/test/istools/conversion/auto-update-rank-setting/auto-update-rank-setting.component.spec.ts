import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AutoUpdateRankSettingComponent } from 'src/app/istools/conversion/auto-update-rank-setting/auto-update-rank-setting.component';
import {
    ConversionService
} from '../../../../app';

class MockConversionService {
    updateRankSetting(): Observable<any> {
        return null;
    }
};

describe( 'AutoUpdateRankSettingComponent Test', () => {
    let underTest: AutoUpdateRankSettingComponent;
    const mockConversionService = new MockConversionService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ConversionService, useValue: mockConversionService }
            ]
        } );
    } );

    beforeEach( inject( [ ConversionService ],
        ( conversionService: ConversionService ) => {
            underTest = new AutoUpdateRankSettingComponent( conversionService );
        } ) );

    it( 'Method calculate SHOULD call correct data WHEN called', () => {
        // given
        spyOn( mockConversionService, 'updateRankSetting' ).and.returnValue( of( true ) );

        // when
        underTest.calculate();

        // then
        expect( mockConversionService.updateRankSetting ).toHaveBeenCalled();
    } );
} );