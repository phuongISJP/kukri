import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';

@Component({
    selector: 'app-creative-customize-links-tab',
    templateUrl: './custom-links-tab.component.html',
    encapsulation: ViewEncapsulation.None
})
export class CustomLinksTabComponent implements OnInit {

    @Input() campaignId: number;

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor(  ) { }

    ngOnInit() {
    }
}
