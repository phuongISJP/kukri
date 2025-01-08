import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'loader',
    templateUrl: 'loader.component.html',
})

export class LoaderComponent implements OnInit {
    @Input() isLoaderVisible: boolean;

    constructor(
        private cdr: ChangeDetectorRef,
    ) {
    }

    ngOnInit(): void {
        this.cdr.detectChanges();
    }
}
