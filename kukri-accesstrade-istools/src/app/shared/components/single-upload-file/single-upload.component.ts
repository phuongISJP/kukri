import {Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild} from '@angular/core';
import {bonusLocalizationMessages, reportColumnType} from '../../constants';
import {LocalizationService} from '../../services';
import string = reportColumnType.string;

@Component({
    selector: 'at-single-upload',
    templateUrl: './single-upload.component.html',
    styleUrls: ['./single-upload.component.scss']
})
export class SingleUploadComponent {
    @ViewChild('fileInput', {static: false}) uploadFileInput: ElementRef;
    @Input() files: File[] = [];
    @Input() class?: string;
    @Output() onFileUpload = new EventEmitter<File[]>();
    @Output() onUploadFail = new EventEmitter<boolean>();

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
            let files: File[] = event.dataTransfer.files;
            this.saveFiles(files);
        }
    }

    saveFiles(files: File[]) {
        if (files[0].type !== 'text/csv') {
            this.onUploadFail.emit(true);
        } else {
            this.files = [];
            this.files.push(files[0]);
            this.onFileUpload.emit(this.files);
        }
    }

    onFileChange(event) {
        let files: File[] = event.target.files;
        this.saveFiles(files);
    }

    handleBrowseFile(event) {
        event.preventDefault();
        this.uploadFileInput.nativeElement.click();
    }

    clipText(name: string, maxLength: number, last: number) {
        let newText = name;
        if (name.length > maxLength && name.length > last) {
            const first = name.slice(0, maxLength);
            const last3 = name.slice(name.length - last);
            newText = `${first}....${last3}`;
        }
        return newText;
    }

    clearFile() {
        this.onFileUpload.emit([]);
    }
}