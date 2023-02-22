import {Component} from "@angular/core";
import {BonusService} from "../../../../shared";
import {map} from "rxjs/operators";

@Component({
    selector: 'app-site-ids',
    templateUrl: './site-ids.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class SiteIdsComponent {
    value = '';
    siteIds: any;
    chunkSize = 5;
    idsData = [];
    constructor(
        private bonusService: BonusService,
    ) {
    }


    ngOnInit(): void {
        this.getSiteIds()
    }
    pageChanged($event: any) {
        
    }

    getSiteIds() {
        this.bonusService.getSiteIds().pipe().subscribe({
            next: (response) => {
                this.siteIds = response.map(item => item.siteId);
                console.log('siteIds', this.siteIds)
                for (let i = 0; i < this.siteIds.length; i += this.chunkSize) {
                    const chunk = this.siteIds.slice(i, i + this.chunkSize);
                    this.idsData.push({ ...chunk });
                }
                console.log('idsData', this.idsData)
            },
            error: (err) => {}
        })
    }
}
