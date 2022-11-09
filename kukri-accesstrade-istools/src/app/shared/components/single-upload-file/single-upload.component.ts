import {Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild} from '@angular/core';
import {bonusLocalizationMessages} from '../../constants';
import {LocalizationService} from '../../services';

@Component({
    selector: 'at-single-upload',
    templateUrl: './single-upload.component.html',
    styleUrls: ['./single-upload.component.scss']
})
export class SingleUploadComponent {
    @ViewChild('fileInput', {static: false}) uploadFileInput: ElementRef;
    @Input() files: File[] = [];
    @Input() class?: string
    @Output() onFileUpload = new EventEmitter<File[]>();

    dragAreaClass: string;

    constructor(
        public localizationService: LocalizationService
    ) {
    }

    ngOnInit() {
    }

    @HostListener('dragover', ['$event']) onDragOver(event: any) {
        this.dragAreaClass = 'drag-area';
        event.preventDefault();
    }

    @HostListener('dragenter', ['$event']) onDragEnter(event: any) {
        this.dragAreaClass = 'drag-area';
        event.preventDefault();
    }

    @HostListener('dragend', ['$event']) onDragEnd(event: any) {
        this.dragAreaClass = 'drag-area';
        event.preventDefault();
    }

    @HostListener('dragleave', ['$event']) onDragLeave(event: any) {
        this.dragAreaClass = 'drag-area';
        event.preventDefault();
    }

    @HostListener('drop', ['$event']) onDrop(event: any) {
        this.dragAreaClass = 'drag-area';
        event.preventDefault();
        event.stopPropagation();
        if (event.dataTransfer.files) {
            let files: FileList = event.dataTransfer.files;
            this.saveFiles(files);
        }
    }

    saveFiles(files: FileList) {
        if(files[0].type !== 'text/csv') {
            alert(this.localizationService.localize(bonusLocalizationMessages.invalidFileFormat));
        }
        else {
            this.files = [];
            this.files.push(files[0]);
            this.onFileUpload.emit(this.files);
        }
    }

    onFileChange(event) {
        let files: FileList = event.target.files;
        this.saveFiles(files);
    }
}