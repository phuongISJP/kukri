import { TestBed, inject } from '@angular/core/testing';
import { Assert } from '../../../assert';
import { KeyValuePipe } from "../../../../app/shared/pipes/common/key-value.pipe";

describe( 'CheckboxNamesPipe Test', () => {
    let underTest: KeyValuePipe;
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ KeyValuePipe ]
        } );
    } );
    beforeEach( inject( [ KeyValuePipe ], ( keyValuePipe: KeyValuePipe ) => {
        underTest = keyValuePipe;
    } ) );

    it( 'Method transform SHOULD return correct data WHEN called', () => {
        // given
        const object: Object = { "key4": "value1", "key0": "value2", "abc": "value3" };
        const expected: any[] = [
            { key: "key4", value: "value1" },
            { key: "key0", value: "value2" },
            { key: "abc", value: "value3" },
        ];
        // when
        const actual = underTest.transform( object );

        // then
        Assert.assertSame( actual[0].key, expected[0].key );
        Assert.assertSame( actual[0].value, expected[0].value );
        Assert.assertSame( actual[1].key, expected[1].key);
        Assert.assertSame( actual[1].value, expected[1].value);
        Assert.assertSame( actual[2].key, expected[2].key );
        Assert.assertSame( actual[2].value, expected[2].value );
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    });
} );