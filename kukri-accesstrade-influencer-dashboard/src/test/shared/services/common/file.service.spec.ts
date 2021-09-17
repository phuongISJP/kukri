import { TestBed, inject } from '@angular/core/testing';
import { FileService } from "../../../../app/shared/services/common/file.service";

describe( 'FileService Test', () => {
    let underTest: FileService;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [FileService]
        } );
    } );

    beforeEach( inject( [FileService], ( fileService: FileService ) => {
        underTest = fileService;
    } ) );

    it( 'Method downloadImageFileFromBase64Data SHOULD not call downloadFile and return false WHEN given base64EncodedImage is null', () => {
        // given
        const base64EncodedImage = null;
        let fileName = 'fileName';
        spyOn( underTest, 'downloadFile' );

        // when
        const actual = underTest.downloadImageFileFromBase64Data( base64EncodedImage, fileName );

        // then
        expect(actual).toBeFalsy();
        expect( underTest.downloadFile ).not.toHaveBeenCalled();
    } );

    it( 'Method downloadImageFileFromBase64Data SHOULD call downloadFile and return true WHEN given base64EncodedImage is not null', () => {
        // given
        const base64EncodedImage = 'base64EncodedImage data';
        let fileName = 'fileName';
        spyOn( underTest, 'downloadFile' );

        // when
        const actual = underTest.downloadImageFileFromBase64Data( base64EncodedImage, fileName );

        // then
        expect(actual).toBeTruthy();
        expect( underTest.downloadFile ).toHaveBeenCalled();
    } );

    it( 'Method downloadBinaryFile SHOULD call downloadFile WHEN called', () => {
        // given
        const blob = new Blob();
        const fileName = 'fileName';
        const fileType = 'fileType';
        spyOn( underTest, 'downloadFile' );

        // when
        underTest.downloadBinaryFile( blob, fileName, fileType );

        // then
        expect( underTest.downloadFile ).toHaveBeenCalledWith( blob, fileName, fileType );
    } );
} );
