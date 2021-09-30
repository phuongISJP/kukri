import {Injectable} from '@angular/core';

@Injectable()
export class FileService {

    /**
     * Create a file from base 64 data.
     *
     * @param base64EncodedImage
     *      given base 64 encoded data
     * @param fileName
     *      given file name to download
     * @param fileExtension
     *      given extension of the file to download
     * @return {Blob} a file generated from base 64 data
     */
    createFileFromBase64Data( base64EncodedImage, fileName, fileExtension ) {
        const byteString = window.atob( base64EncodedImage );
        const arrayBuffer = new ArrayBuffer( byteString.length );
        const int8Array = new Uint8Array( arrayBuffer );
        for ( let i = 0; i < byteString.length; i++ ) {
            int8Array[i] = byteString.charCodeAt( i );
        }
        const blob = new Blob( [int8Array], { type: fileExtension });
        return new File( [blob], fileName, { type: blob.type } );
    }

    /**
     * Download an image file by given base64 encoded data.
     *
     * @param base64EncodedImage
     *      given base 64 encoded data
     * @param fileName
     *      given file name to download
     * @param fileExtension
     *      given extension of the file to download
     */
    downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension ) {
        const byteString = window.atob( base64EncodedImage );
        const arrayBuffer = new ArrayBuffer( byteString.length );
        const int8Array = new Uint8Array( arrayBuffer );
        for ( let i = 0; i < byteString.length; i++ ) {
            int8Array[i] = byteString.charCodeAt( i );
        }
        this.downloadFile( int8Array, fileName + '.' + fileExtension, fileExtension );
    }

    downloadFile(data: any, fileName: string, fileType: string) {
        const blob = new Blob( [data], { type: fileType });
        const isChromeIOS = navigator.userAgent.match( 'CriOS' );
        if ( isChromeIOS ) {
            const reader = new FileReader();
            reader.onloadend = function() { window.open( reader.result as string ); };
            reader.readAsDataURL( blob );
        } else {
            const url = window.URL.createObjectURL( blob );
            const aTag: HTMLElement = document.createElement( "a" );
            document.body.appendChild( aTag );
            aTag.setAttribute( "href", url );
            aTag.setAttribute( "visibility", "hidden" );
            aTag.setAttribute( "download", fileName );
            aTag.click();
            setTimeout(() => {
                window.URL.revokeObjectURL( url );
                aTag.remove();
            }, 1000 );
        }
    }
}
