import { inject, TestBed } from '@angular/core/testing';
import { ApiService, EmailService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getPlainText(): Observable<any> {
        return null;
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

  it('Method findStaffEmail SHOULD return correct data WHEN called', () => {
      // given
      const expected = 'email';
      spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

      // when
      const actual = underTest.findStaffEmail();

      // then
      actual.subscribe(
              value => {
                  expect( value ).toBe( expected );
              }
          );
  });
});

