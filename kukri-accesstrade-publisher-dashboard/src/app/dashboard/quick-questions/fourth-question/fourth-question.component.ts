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

@Component( {
    templateUrl: 'fourth-question.component.html'
} )

export class FourthQuestionComponent extends BaseQuickQuestionsComponent {

    leadGenerationGroups: ItemGroup[] = leadGenerations;
    hasLeadGenerationChildren: boolean = hasLeadGenerationChildren;

    constructor( protected publisherAccountService: PublisherAccountService,
            protected router: Router, protected siteService: SiteService ) {
        super( publisherAccountService, router, siteService );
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