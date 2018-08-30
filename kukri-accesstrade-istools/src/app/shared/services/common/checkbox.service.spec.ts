import { TestBed, inject, async } from '@angular/core/testing';
import { CheckboxService } from "./checkbox.service";
import { Checkbox } from '../../models';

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

  it('#initCheckboxes should return correct checkboxes when called', () => {
      // given
      let array: string[] = ['a', 'b', 'c'];

      // when
      let actual = underTest.initCheckboxes(array);
  
      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(3);
      expect(actual[0]).toEqual(new Checkbox('a', false));
      expect(actual[1]).toEqual(new Checkbox('b', false));
      expect(actual[2]).toEqual(new Checkbox('c', false));
  })
});
