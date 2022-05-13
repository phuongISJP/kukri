import { Component, Input, Output } from "@angular/core";
import { Location } from '@angular/common';
import { Router } from "@angular/router";

@Component({
    selector: "page-title",
    templateUrl: 'page-title.component.html'
})

export class PageTitleComponent {
    @Input() title: string;
    @Input() href: string;
    @Input() hideBackButton: boolean = false;
    @Input() isTextCenter: boolean = false;
    @Input() isPageEdit: boolean = false;
    constructor(private location: Location,
        private router: Router ) {
    }
    
    back() {
        if(this.href){
            this.router.navigate([this.href]);
        }else{
            this.location.back();
        }
    }
}
