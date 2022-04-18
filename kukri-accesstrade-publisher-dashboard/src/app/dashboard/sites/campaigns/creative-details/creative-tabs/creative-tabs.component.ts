import { Component, Input, ViewEncapsulation  } from '@angular/core';
import { Banner, Campaign } from '../../../../../shared/models';

@Component({
  selector: 'app-creative-tabs',
  templateUrl: './creative-tabs.component.html',
  styleUrls: ['./creative-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CreativeTabsComponent {

    @Input() creative: Banner;
    @Input() campaignId: number;

    constructor() { }

    ngOnInit() {
    }

    changeTab(): void {
    }
}
