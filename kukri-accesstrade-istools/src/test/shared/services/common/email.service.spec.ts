import { TestBed, inject } from '@angular/core/testing';
import { EmailService } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { Observable, of } from 'rxjs';
import { Assert } from "../../../assert";

export class MockApiService {
    getPlainText() {
    }
}

describe('EmailService Test', () => {
  let underTest: EmailService;
  const mockApiService: MockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [EmailService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([ EmailService ], (
          emailService: EmailService) => {
      underTest = emailService;
  }));

    afterAll( () => {
        TestBed.resetTestingModule();
    } );

  it('Method findStaffEmail SHOULD return correct data WHEN called', () => {
      // given
      const expected:string = 'email';
      spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

      // when
      let actual = underTest.findStaffEmail();

      // then
      actual.subscribe(
              value => {
                  expect( value ).toBe( expected );
              }
          )
  });
});

