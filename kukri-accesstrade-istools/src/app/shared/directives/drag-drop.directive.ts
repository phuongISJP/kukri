import {
    Directive,
    EventEmitter,
    Output,
    HostListener,
    HostBinding,
} from '@angular/core';

@Directive( {
    selector: '[appDragDropFileUpload]',
} )
export class DragDropFileUploadDirective {
    @Output() fileDropped = new EventEmitter<any>();
    @HostBinding( 'style.background-color' ) private background = '#ffffff';

    @HostListener( 'dragover', ['$event'] ) dragOver( event: any ) {
        event.preventDefault();
        event.stopPropagation();
        this.background = '#e2eefd';
    }

    @HostListener( 'dragleave', ['$event'] )
    public dragLeave( event: any ) {
        event.preventDefault();
        event.stopPropagation();
        this.background = '#ffffff';
    }

    @HostListener( 'drop', ['$event'] )
    public drop( event: any ) {
        event.preventDefault();
        event.stopPropagation();
        this.background = '#ffffff';
        this.fileDropped.emit( event.dataTransfer.files );
    }
}
