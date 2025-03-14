import { inject, TestBed } from '@angular/core/testing';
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

    it( 'Method downloadImageFileFromBase64Data SHOULD call downloadFile WHEN called', () => {
        // given
        const base64EncodedImage = 'base64EncodedImage data';
        const fileName = 'fileName';
        const fileExtension = 'jpg';
        spyOn( underTest, 'downloadFile' );

        // when
        underTest.downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension );

        // then
        expect( underTest.downloadFile ).toHaveBeenCalled();
    } );
} );
