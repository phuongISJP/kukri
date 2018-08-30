import { TestBed, inject, async } from '@angular/core/testing';
import { CryptoService } from "./crypto.service";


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

  it('#decryptAES256 should return correct string when called', () => {
      // given
      let encryptedMessage = '0P0URT++aBQZM7iSKVT4OQ==';
      let key = 'P98ODns9K1pMwXrY6iO39x6PGripKvjx';
      let iv = '1pMwXrPGripKODns';
      let expected: string = 'accesstrade';
      
      // when
      let actual = underTest.decryptAES256(encryptedMessage, key, iv);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toContain(expected);
  });
});
