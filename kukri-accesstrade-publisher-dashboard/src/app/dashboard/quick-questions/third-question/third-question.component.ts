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
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';

@Component( {
    templateUrl: 'third-question.component.html'
} )

export class ThirdQuestionComponent extends BaseQuickQuestionsComponent {

    trafficGroups: ItemGroup[] = traffics;
    hasTrafficChildren: boolean = hasTrafficChildren;

    constructor(
            protected router: Router, protected siteService: SiteService, protected store: Store<AppState> ) {
        super( router, siteService, store );
    }

    ngOnInit() {
        this.getSiteDetails();
    }

    nextQuestion() {
        this.site.traffic = this.selectedTraffic.name;
        this.updateSite( '/dashboard/quick-questions/fourth-question' );
    }

    onTrafficChanged(selectedTraffic: ItemGroup) {
        this.selectedTraffic = selectedTraffic;
    }
}
