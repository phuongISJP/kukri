import { TestBed, inject } from '@angular/core/testing';
import { CacheService } from "../../../../app/shared/services/common";

describe( 'CacheService Test', () => {
    let underTest: CacheService;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [CacheService]
        } );
    } );

    beforeEach( inject( [CacheService], ( cacheService: CacheService ) => {
        underTest = cacheService;
        underTest.cacheData = new Map();
    } ) );

    it( 'Method has SHOULD return false WHEN data is not existing', () => {
        // when
        const actual = underTest.has("test");

        // then
        expect(actual).toBeFalsy();
    } );

    it( 'Method has SHOULD return true WHEN data is existing', () => {
        // given
        underTest.cacheData.set("test", "value");

        // when
        const actual = underTest.has("test");

        // then
        expect(actual).toBeTruthy();
    } );

    it( 'Method set SHOULD set correct data WHEN called', () => {
        // when
        underTest.set("test", "value")

        // then
        expect(underTest.cacheData.get("test")).toEqual("value");
    } );

    it( 'Method pop SHOULD get and delete correct data WHEN called', () => {
        // given
        underTest.cacheData.set("test", "value");

        // when
        underTest.pop("test")

        // then
        expect(underTest.cacheData.get("test")).toBeUndefined();
    } );
} );
