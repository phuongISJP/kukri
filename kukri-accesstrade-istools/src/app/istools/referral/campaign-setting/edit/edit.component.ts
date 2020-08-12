import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { isNumeric } from "rxjs/internal/util/isNumeric";
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../../shared/services/";
import { CampaignResultDetailModel } from "../../../../shared/models";
import { newLineHtml } from "../../../../shared/constants/";

declare let $: any;

@Component( {
    selector: 'app-edit',
    templateUrl: './edit.component.html'
} )
export class EditComponent extends CampaignSettingBaseComponent implements OnInit {

    minValueAllowed: number = 0;
    maxValueForStart: number = 999999999;
    maxValueForGoal: number = 999999999;
    maxValueForPeriod: number = 99999;

    constructor( protected countryService: CountryService,
                 protected campaignService: CampaignService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, campaignService, permissionService, router, route );
    }

    ngOnInit() {
        super.ngOnInit();
    }

    submit() {

        this.isLoading = true;
        this.referralCampaignSetting.refereeActions = this.getChangedRefereeActions();
        this.campaignService.upsertCampaignReferralSetting( this.referralCampaignSetting, this.campaignName ).subscribe(
            response => {
                this.isLoading = false;
                this.redirectToDetailPage();
            },
            error => {
                this.setErrorLogMessage( 'Could not save referral setting' + newLineHtml + newLineHtml + JSON.stringify( error.error ) );
                this.isLoading = false;
            }
        );
    }

    submitEnter( event ) {
        event.preventDefault();
        this.submit();
    }

    onResultIdChanged( even: CampaignResultDetailModel, id: string, referralResultName: string ) {
        this.getAllSplittedRefereeActions().map( refereeAction => {
            if ( refereeAction.id == id ) {
                refereeAction[referralResultName] = even.id;
            }
        } );
    }

    getChangedRefereeActions() {
        return this.getAllSplittedRefereeActions()
            .filter( refereeAction => {
                if ( refereeAction.start != 0 || refereeAction.goal != 0 || refereeAction.isActivated == true || refereeAction.refereeResultId > 0 || refereeAction.referrerResultId > 0 ) {
                    return refereeAction
                }
            } );
    }

    isValidStart( target: number ) {
        return target == null ? true : this.validateTargetNumber( target, this.minValueAllowed, this.maxValueForStart );
    }

    isValidGoal( target: number ) {
        return target == null ? true : this.validateTargetNumber( target, this.minValueAllowed, this.maxValueForGoal );
    }

    isValidPeriod( target: number ) {
        return this.validateTargetNumber( target, this.minValueAllowed, this.maxValueForPeriod );
    }

    validateTargetNumber( target: number, min: number, max: number ): boolean {
        return isNumeric( target ) && target >= min && target <= max;
    }

    showErrorMessage( min: number, max: number ) {
        return `Value should be between ${min} and ${max}.`;
    }

    isInt( target: number ) {
        return target % 1 === 0;
    }

    isFormValid() {
        return $( '.text-danger' ).length == 0;
    }
}
