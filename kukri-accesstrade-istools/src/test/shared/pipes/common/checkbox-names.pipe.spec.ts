import { TestBed, inject } from '@angular/core/testing';
import { CheckboxNamesPipe } from '../../../../app';
import { Checkbox } from '../../../../app';
import { Assert } from '../../../assert';

describe('CheckboxNamesPipe Test', () => {
  let underTest: CheckboxNamesPipe;

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [CheckboxNamesPipe]
      });
  });

  beforeEach(inject([CheckboxNamesPipe], (
          checkboxNamesPipe: CheckboxNamesPipe) => {
      underTest = checkboxNamesPipe;
  }));

  it('Method transform SHOULD return correct data WHEN called', () => {
      // given
      const checkboxes: Checkbox[] = [new Checkbox('a', true),
                                    new Checkbox('b', false),
                                    new Checkbox('c', true)];
      const expected = 'a||c';

      // when
      const actual = underTest.transform(checkboxes, '|');

      // then
      Assert.assertSame(expected, actual);
  });

    afterAll( () => {
        TestBed.resetTestingModule();
    } );
});
