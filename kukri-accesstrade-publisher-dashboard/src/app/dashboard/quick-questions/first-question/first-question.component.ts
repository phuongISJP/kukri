import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';
import { BaseQuickQuestionsComponent } from "../base-quick-questions.component";
import { PublisherAccountService, SiteService } from "../../../shared/services";
import { CorporateAccount, IndividualAccount } from '../../../shared/models';

@Component( {
    templateUrl: 'first-question.component.html'
} )
export class FirstQuestionComponent extends BaseQuickQuestionsComponent {

    constructor(protected publisherAccountService: PublisherAccountService,
            protected router: Router, protected siteService: SiteService ) {
        super( publisherAccountService, router, siteService );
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