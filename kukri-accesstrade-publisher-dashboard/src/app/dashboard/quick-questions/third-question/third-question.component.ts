import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    traffics,
    hasTrafficChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';
import { BaseQuickQuestionsComponent } from "../base-quick-questions.component";
import { PublisherAccountService, SiteService } from "../../../shared/services";

@Component( {
    templateUrl: 'third-question.component.html'
} )

export class ThirdQuestionComponent extends BaseQuickQuestionsComponent {

    trafficGroups: ItemGroup[] = traffics;
    hasTrafficChildren: boolean = hasTrafficChildren;

    constructor( protected publisherAccountService: PublisherAccountService,
            protected router: Router, protected siteService: SiteService ) {
        super( publisherAccountService, router, siteService );
    }

    ngOnInit() {
        this.getSiteDetails();
    }

    nextQuestion() {
        console.log(this.selectedTraffic.name);
        this.site.traffic = this.selectedTraffic.name;
        console.log(this.site.traffic);
        this.updateSite( '/dashboard/quick-questions/fourth-question' );
    }

    onTrafficChanged(selectedTraffic: ItemGroup) {
        this.selectedTraffic = selectedTraffic;
    }
}