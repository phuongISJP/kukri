import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Component({
    selector: 'bonus-mapping',
    templateUrl: './bonus-mapping.component.html',
})
export class BonusMappingComponent {
    mappingId: string;
    constructor(
        activeRoute: ActivatedRoute,

    ) {
        this.mappingId = activeRoute.snapshot.params.id;
    }


    ngOnInit() {
    }

}
