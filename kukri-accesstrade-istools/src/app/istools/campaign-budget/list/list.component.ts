import { HttpErrorResponse } from "@angular/common/http";
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import {
    campaignBudgetType,
    defaultPopupActionsButtonName,
    emailSenderStatus,
    monthlyReportDefaultFromMonthsBefore,
    newLineHtml
} from '../../../shared/constants'
import { CampaignBudget, PopupConfiguration } from "../../../shared/models/";
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    templateUrl: './list.component.html',
    styleUrls: [ './list-style.css' ]
} )
export class ListComponent extends BaseComponent {

    deleteMessage: string = "Delete";
    breakLine: string = "<br/>";
    monthPeriod: number = 11;

    campaignBudgets: CampaignBudget[] = [];
    campaignBudgetToDelete: CampaignBudget = null;

    monthRangePicker: any;
    fromMonth: string = "";
    toMonth: string = "";
    fromMonthsBefore: number = 0;

    popupConfiguration = new PopupConfiguration();
    isVisible = false;

    constructor(
            protected route: ActivatedRoute,
            protected campaignService: CampaignService,
            protected dateRangePickerService: DateRangePickerService,
            protected momentService: MomentService,
            protected permissionService: PermissionService,
            protected router: Router ) {
        super( route, campaignService, dateRangePickerService, momentService, permissionService, router );
        this.isNew = false;
        this.isEdit = false;
    }

    ngOnInit() {
        super.loadCampaignDetails();
        this.initMonthRangePicker();
        this.loadCampaignBudgets();
    }

    initMonthRangePicker() {
        this.fromMonth = this.momentService.getMonthMonthsBefore( this.fromMonthsBefore );
        this.toMonth = this.momentService.getMonthToday();
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( this.fromMonth, this.toMonth );
        this.monthRangePicker.options.maxDate = this.momentService.getMomentDate( this.toMonth );
        this.monthRangePicker.options.minDate = this.momentService.getMomentDate( this.momentService.getMonthMonthsBefore( this.monthPeriod ) );
    }

    loadCampaignBudgets() {
        this.isLoading = true;
        this.campaignService.getCampaignBudgets( this.campaignId, this.fromMonth, this.toMonth )
            .subscribe(
                ( campaignBudgets: CampaignBudget[] ) => {
                    this.campaignBudgets = campaignBudgets;
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `Campaign budgets is not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                    this.isLoading = false;
                }
        );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.toMonth = this.momentService.formatMonth( momentRange.end );
    }

    showCampaignBudget() {
        this.loadCampaignBudgets();
    }

    confirmDeletion( budgetId: number ) {
        this.campaignBudgetToDelete = this.campaignBudgets.find(item => item.id === budgetId);
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = 'Confirmation';
        this.popupConfiguration.actionCancellationButtonName = defaultPopupActionsButtonName.cancellation;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.deletion;
        this.popupConfiguration.isActionConfirmationButtonLeft = true;
        this.popupConfiguration.leftButtonStyle = 'btn-danger';
        this.popupConfiguration.messageWithInnerHtml = `Delete ${this.breakLine}`
            + `- Campaign: [${this.campaignId}] ${this.campaignName} ${this.breakLine}`
            + `- Month: ${this.campaignBudgetToDelete.month} ${this.breakLine}`
            + `- Budget: [${this.campaignBudgetToDelete.id}] ${this.campaignBudgetToDelete.name}`;
        this.isVisible = true;
    }

    confirmPopup( isDeletionConfirmed: boolean ) {
        this.isVisible = false;
        if ( isDeletionConfirmed ) {
            this.deleteCampaignBudget( this.campaignBudgetToDelete.id );
        } else {
              this.cancelDeletion();
        }
    }

    deleteCampaignBudget( budgetId: number ) {
        this.isLoading = true;
        this.campaignService.deleteCampaignBudget( budgetId ).subscribe(
            ( isDelete ) => {
                this.isLoading = false;
                this.isVisible = false;
                this.loadCampaignBudgets();
            },
            ( error: HttpErrorResponse ) => {
                this.isLoading = false;
                this.isVisible = false;
                this.handleError( `Campaign budgets is not deleted ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
        )
    }

    cancelDeletion() {
        this.campaignBudgetToDelete = null;
        this.isVisible = false;
    }
}
