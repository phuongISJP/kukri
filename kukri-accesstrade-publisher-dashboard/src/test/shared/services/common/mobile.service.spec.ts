import { MobileService } from 'src/app/shared/services/common/mobile.service';

describe( 'MobileService Test', () => {
    let underTest: MobileService;

    it( 'Method isMobile SHOULD return false WHEN userAgent is not mobile', () => {
        // given
        const userAgent = "Mozilla/5.0 (Windows; U; Win98; en-US; rv:0.9.2) Gecko/20010725 Netscape6/6.1";
        spyOnProperty(window.navigator, 'userAgent').and.returnValue(userAgent);
  
        // when
        const actual = underTest.isMobile();
  
        // then
        expect( actual ).toBeFalsy();
    });
  
    it( 'Method isMobile SHOULD return true WHEN userAgent is mobile', () => {
        // given
        const userAgent= "Mozilla/5.0 (iPhone; CPU iPhone OS 10_3_1 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/10.0 Mobile/14E304 Safari/602.1";
        spyOnProperty(window.navigator, 'userAgent').and.returnValue(userAgent);
  
        // when
        const actual = underTest.isMobile();
  
        // then
        expect( actual ).toBeTruthy();
    });
});
