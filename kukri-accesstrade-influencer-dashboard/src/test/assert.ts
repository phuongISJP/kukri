export class Assert {

    static assertSame( expected: any, actual: any ) {
        expect( actual ).not.toBeNull();
        expect( actual ).toBe( expected );
    }
}
