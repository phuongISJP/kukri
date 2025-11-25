import {
    Component,
    Input,
    OnInit
} from '@angular/core';
import { CustomCreative } from '../../../../../../../shared';

@Component({
    selector: 'app-creative-customize-links-tab',
    templateUrl: './custom-links-tab.component.html'
})
export class CustomLinksTabComponent implements OnInit {

    @Input() campaignId: number;
    @Input() isCustomCreativeAvailable = false;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

    constructor(  ) { }

    ngOnInit() {
    }
}
