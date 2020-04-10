import { Component, Input, Output } from "@angular/core";
import { Location } from '@angular/common';

@Component({
    selector: "page-title",
    templateUrl: 'page-title.component.html'
})

export class PageTitleComponent {
    @Input() title: string;

    constructor(private location: Location ) {
    }
    
    back() {
        this.location.back();
    }
}
