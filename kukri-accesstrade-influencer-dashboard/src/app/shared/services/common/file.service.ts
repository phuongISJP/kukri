import {Injectable} from '@angular/core';

@Injectable()
export class FileService {

    /**
     * Download an image file by given base64 encoded data.
     *
     * @param base64EncodedImage
     *      given base 64 encoded data
     */
    downloadImageFileFromBase64Data( base64EncodedImage ) {
        if ( base64EncodedImage != null ) {
            const byteString = window.atob( base64EncodedImage );
            const arrayBuffer = new ArrayBuffer( byteString.length );
            const int8Array = new Uint8Array( arrayBuffer );
            for ( let i = 0; i < byteString.length; i++ ) {
                int8Array[i] = byteString.charCodeAt( i );
            }
            const name = 'image' + new Date().getTime() + '.jpg';
            this.downloadFile( int8Array, name, 'jpg' );
        }
    }

    /**
     * Download a file with received blob data type
     * @param {any} data
     * @param {string} fileName
     * @param {string} fileType - actually it's MIME type
     */
    downloadBinaryFile(data: any, fileName: string, fileType: string): void {
        this.downloadFile(data, fileName, fileType);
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
