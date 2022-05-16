import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';
import {
    CustomCreative
} from 'src/app/shared/models';
import { CreativeLinks } from 'src/app/shared';

@Component({
    selector: 'app-creative-customize-links-tab',
    templateUrl: './custom-links-tab.component.html',
    encapsulation: ViewEncapsulation.None
})
export class CustomLinksTabComponent implements OnInit {

    @Input() campaignId: number;
    @Input() isCustomCreativeAvailable: boolean= false;
    @Input()  newCustomCreative: CustomCreative = new CustomCreative();

    constructor(  ) { }

    ngOnInit() {
    }
}
