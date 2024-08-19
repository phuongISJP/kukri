import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BaseQuickQuestionsComponent } from '../base-quick-questions.component';
import { PublisherAccountService, SiteService } from '../../../shared';
import { CorporateAccount, IndividualAccount } from '../../../shared';
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';

@Component( {
    templateUrl: 'first-question.component.html'
} )
export class FirstQuestionComponent extends BaseQuickQuestionsComponent {

    constructor( protected router: Router, protected siteService: SiteService, protected store: Store<AppState>, private publisherAccountService: PublisherAccountService ) {
        super(  router, siteService, store );
    }

    ngOnInit() {
        this.getPublisherDetails();
    }

    nextQuestion() {
        if ( this.individual ) {
            this.individualSubmit();
        } else if ( this.corporate ) {
            this.corporateSubmit();
        }
    }

    individualSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateIndividual( this.createAccountFormData( this.individual ) ).subscribe(
            result => {
                this.router.navigate( ['/dashboard/quick-questions/second-question'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    corporateSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateCorporate( this.createAccountFormData( this.corporate ) ).subscribe(
            result => {
                this.router.navigate( ['/dashboard/quick-questions/second-question'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    private createAccountFormData( account: ( CorporateAccount | IndividualAccount ) ): FormData {
        let formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( account ) );
        formData.append( '_content_type', 'application/json' );
        return formData;
    }
}
