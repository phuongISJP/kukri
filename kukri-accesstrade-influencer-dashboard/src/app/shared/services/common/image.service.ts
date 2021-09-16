import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable()
export class ImageService {

    constructor( private httpClient: HttpClient ) {
    }

    downloadImage( imgUrl: string ) {
        const imgName = imgUrl.substr( imgUrl.lastIndexOf( '/' ) + 1 );
        this.httpClient.get( imgUrl, { responseType: 'blob' } )
            .subscribe( ( res: any ) => {
                const file = new Blob( [res], { type: res.type } );

                if ( window.navigator && window.navigator.msSaveOrOpenBlob ) {
                    window.navigator.msSaveOrOpenBlob( file );
                    return;
                }

                const blob = window.URL.createObjectURL( file );
                this.downloadFile(blob, imgName);
            } );
    }

    downloadFile( data: any, imgName) {
        const aTag: HTMLElement = document.createElement( "a" );
        document.body.appendChild( aTag );
        aTag.setAttribute( "href", data );
        aTag.setAttribute( "visibility", "hidden" );
        aTag.setAttribute( "download", imgName );
        aTag.click();
        setTimeout(() => {
            window.URL.revokeObjectURL( data );
            aTag.remove();
        }, 1000 );
    }
}