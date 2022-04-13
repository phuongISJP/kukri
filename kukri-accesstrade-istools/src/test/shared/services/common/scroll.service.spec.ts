import { TestBed, inject, fakeAsync } from '@angular/core/testing';
import { ScrollService } from '../../../../app';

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

    afterAll(() => {
      TestBed.resetTestingModule();
  });
});
