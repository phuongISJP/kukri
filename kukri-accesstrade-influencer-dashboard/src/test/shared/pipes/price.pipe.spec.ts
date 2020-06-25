import { PricePipe } from './../../../app/shared/pipes'

describe( 'PricePipe', () => {
    const underTest: PricePipe = new PricePipe();
    it( 'Method transform SHOULD set return correct data for ID country WHEN called', () => {
        // given
        const amount = 1024.01;
        const countryCode = 'ID';
        const customerType = '';
        const expected = 'Rp1.025';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data for MY country WHEN called', () => {
        // given
        const amount = 1024;
        const countryCode = 'MY';
        const customerType = '';
        const expected = 'RM1,024.00';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data for SG country WHEN called', () => {
        // given
        const amount = 1024;
        const countryCode = 'SG';
        const customerType = '';
        const expected = '$1,024.00';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data for TH country WHEN called and amount in double', () => {
        // given
        const amount = 1024.10;
        const countryCode = 'TH';
        const customerType = '';
        const expected = '฿1,024.10';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data for TH country WHEN called and amount not in double', () => {
        // given
        const amount = 1024;
        const countryCode = 'TH';
        const customerType = '';
        const expected = '฿1,024';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data for VN country WHEN called', () => {
        // given
        const amount = 1024;
        const countryCode = 'VN';
        const customerType = '';
        const expected = '₫1.024';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data WHEN called with customerType available', () => {
        // given
        const amount = 1024;
        const countryCode = 'ID';
        const customerType = 'new';
        const expected = 'Customer Type: new - Rp1.024';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data WHEN amount is Zero and excludeZeroAmount is false', () => {
        // given
        const amount = 0;
        const countryCode = 'ID';
        const customerType = '';
        const excludeZeroAmount = false;
        const expected = 'Rp0';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType, excludeZeroAmount);

        // then
        expect( actual ).toEqual( expected );
    });
    
    it( 'Method transform SHOULD set return correct data WHEN amount is Zero and excludeZeroAmount is true', () => {
        // given
        const amount = 0;
        const countryCode = 'ID';
        const customerType = '';
        const excludeZeroAmount = true;
        const expected = '';
        // when
        
        const actual = underTest.transform(amount, countryCode, customerType, excludeZeroAmount);

        // then
        expect( actual ).toEqual( expected );
    });
});
