import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import {
    campaignBudgetType,
    defaultPopupActionsButtonName,
    emailSenderStatus,
    monthlyReportDefaultFromMonthsBefore 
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
    }

    loadCampaignBudgets() {
        this.campaignBudgets.push(new CampaignBudget( 782, 'Aug Regular budget', 'Aug 2021', campaignBudgetType[1].name, 10000, 85.64, emailSenderStatus[1].value, 9000 ));
        this.campaignBudgets.push(new CampaignBudget( 781, 'Aug Regular budget', 'Aug 2021', campaignBudgetType[0].name, 20000000, 34.54, emailSenderStatus[1].value, 19000000 ));
        this.campaignBudgets.push(new CampaignBudget( 780, 'Jun Regular budget', 'Jun 2021', campaignBudgetType[3].name, 300000, 12.54, emailSenderStatus[0].value, 290000 ));
        this.campaignBudgets.push(new CampaignBudget( 776, 'May Regular budget', 'May 2021', campaignBudgetType[2].name, 40000000, 65.54, emailSenderStatus[0].value, 39000000 ));
    }

    onMonthRangeSelected( momentRange: any ) {
        this.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.toMonth = this.momentService.formatMonth( momentRange.end );
    }

    confirmDeletion( budgetId: number ) {
        this.campaignBudgetToDelete = this.campaignBudgets.find(item => item.id === budgetId);
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = "Confirmation";
        this.popupConfiguration.actionCancellationButtonName = defaultPopupActionsButtonName.cancellation;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.deletion;
        this.popupConfiguration.isActionConfirmationButtonLeft = true;
        this.popupConfiguration.leftButtonStyle = 'btn-danger';
        let message: { [ key:string ]: string } = {};
        this.popupConfiguration.messageWithInnerHtml = `Delete ${this.breakLine}`
            + `- Campaign: [${this.campaignId}] ${this.campaignName} ${this.breakLine}`
            + `- Month: ${this.campaignBudgetToDelete.month} ${this.breakLine}`
            + `- Budget: [${this.campaignBudgetToDelete.id}] ${this.campaignBudgetToDelete.name}`;
        this.isVisible = true;
    }

    confirmPopup( isDeletionConfirmed: boolean ) {
        this.isVisible = false;
        if (isDeletionConfirmed) {
            this.deleteCampaignBudget();
        } else {
              this.cancelDeletion();
        }
    }

    deleteCampaignBudget() {
        this.isLoading = true;
        this.isLoading = false;
        this.isVisible = false;
    }

    cancelDeletion() {
        this.campaignBudgetToDelete = null;
        this.isVisible = false;
    }
}
