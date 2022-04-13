import { TestBed, inject } from '@angular/core/testing';
import { ApiService, WorldCityDetailsService } from '../../../../app';
import { Observable, of } from 'rxjs';
import {
    WorldCityDetails
} from "../../../../app/shared/models/";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('CampaignService Test', () => {
  let underTest: WorldCityDetailsService;
  const mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [WorldCityDetailsService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([WorldCityDetailsService], (
          worldCityDetailsService: WorldCityDetailsService) => {
      underTest = worldCityDetailsService;
  }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method getWorldCitiesAndCountries SHOULD return correct data WHEN called', () => {
        // given
        const city : string = 'kyo';
        const url : string = '/v1/staff/world-city-details?searchCity=kyo';
        const expected: WorldCityDetails[] = [
           new WorldCityDetails( 'Tokyo,Japan', 'Tokyo' ),
           new WorldCityDetails( 'Kyoto,Japan', 'Kyoto' )
       ];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getWorldCitiesAndCountries( city );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe(value => {
            expect( value ).toBe( expected );
        });
    });
});