import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { hasSiteTypeChildren, ItemGroup, SiteService, siteTypes } from '../../../shared';
import { BaseQuickQuestionsComponent } from '../base-quick-questions.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';

@Component( {
    templateUrl: 'second-question.component.html'
} )

export class SecondQuestionComponent extends BaseQuickQuestionsComponent {

    siteTypeGroups: ItemGroup[] = siteTypes;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;

    constructor(
            protected router: Router, protected siteService: SiteService, protected store: Store<AppState> ) {
        super(  router, siteService, store );
    }

    ngOnInit() {
        this.getSiteDetails();
    }

    nextQuestion() {
        this.site.type = this.selectedType.name;
        this.updateSite( '/dashboard/quick-questions/third-question' );
    }

    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }
}
