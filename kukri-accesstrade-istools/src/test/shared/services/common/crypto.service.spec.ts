import { TestBed, inject } from '@angular/core/testing';
import { CryptoService } from '../../../../app';


describe('CryptoService Test', () => {
  let underTest: CryptoService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ CryptoService ]
     });
  });

  beforeEach(inject([CryptoService], (
          cryptoService: CryptoService) => {
      underTest = cryptoService;
  }));

  it('Method decryptAES256 SHOULD return correct string WHEN called', () => {
      // given
      const encryptedMessage = '0P0URT++aBQZM7iSKVT4OQ==';
      const key = 'P98ODns9K1pMwXrY6iO39x6PGripKvjx';
      const iv = '1pMwXrPGripKODns';
      const expected = 'accesstrade';

      // when
      const actual = underTest.decryptAES256(encryptedMessage, key, iv);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toContain(expected);
  });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});
