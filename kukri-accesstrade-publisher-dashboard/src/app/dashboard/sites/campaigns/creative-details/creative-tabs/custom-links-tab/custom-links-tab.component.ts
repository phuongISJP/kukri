import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';
import { Campaign, ProductFeed } from '../../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../../shared/services';

@Component({
    selector: 'app-creative-customize-links-tab',
    templateUrl: './custom-links-tab.component.html',
    styleUrls: [ './custom-links-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class CustomLinksTabComponent implements OnInit {

    @Input() campaignId: number;

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
console.log('CustomLinksTabComponent');
console.log(this.campaignId);
    }
}
