import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CreativeLinks } from '../../../../../../shared/models';

@Component({
  selector: 'app-creative-tabs',
  templateUrl: './creative-tabs.component.html',
  styleUrls: ['./creative-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CreativeTabsComponent {

    @Input() creative: CreativeLinks;
    @Input() campaignId: number;

    constructor() { }

    ngOnInit() {
    }

    changeTab(): void {
    }
}
