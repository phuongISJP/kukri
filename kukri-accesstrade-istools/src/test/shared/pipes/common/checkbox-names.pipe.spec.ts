import { TestBed, inject } from '@angular/core/testing';
import { CheckboxNamesPipe, ApiService } from '../../../../app';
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

  it('Method getMerchantAccounts SHOULD return correct data WHEN called', () => {
      // given
      let checkboxes: Checkbox[] = [new Checkbox('a', true),
                                    new Checkbox('b', false),
                                    new Checkbox('c', true)];
      let expected = 'a||c';

      // when
      let actual = underTest.transform(checkboxes, '|');

      // then
      Assert.assertSame(expected, actual);
  });
});
