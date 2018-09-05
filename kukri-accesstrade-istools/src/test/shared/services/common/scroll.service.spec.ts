import { TestBed, inject, fakeAsync } from '@angular/core/testing';
import { ScrollService } from '../../../../app';
import { Observable } from 'rxjs';

describe('ScrollService Test', () => {
  let underTest: ScrollService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ScrollService]
     });
  });

  beforeEach(inject([ScrollService], (scrollService: ScrollService) => {
      underTest = scrollService;
  }));

  it('Method enable SHOULD not occurred exception WHEN called', fakeAsync((done: DoneFn) => {
      // when
      underTest.enable();
  }));

  it('Method disable SHOULD not occurred exception WHEN called', fakeAsync((done: DoneFn) => {
      // when
      underTest.disable();
  }));
});

function assert(actual: any, expected: any) {
    expect(actual).not.toBeNull();
    expect(actual).toBe(expected);
}