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
        let object: Object = { "key1": "value1", "key2": "value2", "key3": "value3" };
        let expected: any[] = [
            { key: "key1", value: "value1" },
            { key: "key2", value: "value2" },
            { key: "key3", value: "value3" },
        ];
        // when
        let actual = underTest.transform( object );

        // then
        Assert.assertSame( actual[0].key, expected[0].key );
        Assert.assertSame( actual[0].value, expected[0].value );
        Assert.assertSame( actual[1].key, expected[1].key);
        Assert.assertSame( actual[1].value, expected[1].value);
        Assert.assertSame( actual[2].key, expected[2].key );
        Assert.assertSame( actual[2].value, expected[2].value );
    } );
} );