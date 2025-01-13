import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    leadGenerations,
    hasLeadGenerationChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';
import { BaseQuickQuestionsComponent } from "../base-quick-questions.component";
import { PublisherAccountService, SiteService } from "../../../shared/services";
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';

@Component( {
    templateUrl: 'fourth-question.component.html'
} )

export class FourthQuestionComponent extends BaseQuickQuestionsComponent {

    leadGenerationGroups: ItemGroup[] = leadGenerations;
    hasLeadGenerationChildren: boolean = hasLeadGenerationChildren;

    constructor( protected router: Router, protected siteService: SiteService, protected store: Store<AppState> ) {
        super( router, siteService, store );
    }

    ngOnInit() {
        this.getSiteDetails();
    }

    finish() {
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.updateSite( '/dashboard' );
    }

    onLeadGenerationChanged(selectedLeadGeneration: ItemGroup) {
        this.selectedLeadGeneration = selectedLeadGeneration;
    }
}
