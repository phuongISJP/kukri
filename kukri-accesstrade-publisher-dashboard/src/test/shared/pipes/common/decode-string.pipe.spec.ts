import {
    DecodeStringPipe
} from './../../../../app/shared/pipes/common/decode-string.pipe';

describe( 'DecodeStringPipe', () => {

    const underTest: DecodeStringPipe = new DecodeStringPipe();

    it('Method transform SHOULD return empty WHEN the encodeString is undefined', () => {
        // given 
        const encodeString = undefined;
        const expected = '';

        // when
        const actual = underTest.transform(encodeString)

        // then
        expect( actual ).toEqual( expected );
    });

    it('Method transform SHOULD return correct string WHEN the encodeString is valid', () => {
        // given 
        const encodeString = '%5BWEB%20&%20WAP%20%5D%20AirAsia%20Food_CPS%20%5BSG%5D';
        const expected = '[WEB & WAP ] AirAsia Food_CPS [SG]';

        // when
        const actual = underTest.transform(encodeString)

        // then
        expect( actual ).toEqual( expected );
    });

    it('Method transform SHOULD return the original encodeString WHEN the encodeString is invalid', () => {
        // given 
        const encodeString = 'StarPrice_[/ "%&$Ariticle Share Campaign@  %s@!*()_+@#$%';
        const expected = 'StarPrice_[/ "%&$Ariticle Share Campaign@  %s@!*()_+@#$%';

        // when
        const actual = underTest.transform(encodeString)

        // then
        expect( actual ).toEqual( expected );
    });

});
