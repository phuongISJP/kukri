import { TestBed, inject } from '@angular/core/testing';
import { CheckboxService, Checkbox } from '../../../../app';

describe('CheckboxService Test', () => {
  let underTest: CheckboxService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ CheckboxService ]
     });
  });

  beforeEach(inject([CheckboxService], (
          checkboxService: CheckboxService) => {
      underTest = checkboxService;
  }));

  it('Method initCheckboxes SHOULD return correct checkboxes WHEN called', () => {
      // given
      const array: string[] = ['a', 'b', 'c'];

      // when
      const actual = underTest.initCheckboxes(array);

      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(3);
      expect(actual[0]).toEqual(new Checkbox('a', false));
      expect(actual[1]).toEqual(new Checkbox('b', false));
      expect(actual[2]).toEqual(new Checkbox('c', false));
  });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});
