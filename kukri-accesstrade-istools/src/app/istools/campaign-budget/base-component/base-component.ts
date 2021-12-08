import { ActivatedRoute, Router } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { OnInit } from "@angular/core";
import {
    campaignBudgetType,
    emailSenderStatus,
    newLineHtml,
    Permissions
} from "../../../shared/constants/";
import { CampaignBudget, ItemGroup } from "../../../shared/models/";
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from "../../../shared/services/";

export class BaseComponent implements OnInit {

    prefixErrorMessage: string = 'Failed to show the campaign budget settings. Please try again.';
    submitErrorMessage: string = 'Failed to submit the campaign budget settings. Please try again.';
    maxCap: number = 999999999999; 
    maxEmailSenderLimit: number = 999999999999;

    campaignId: number;
    campaignName: string;
    budgetId: number;
    isPermissibleToEdit: boolean = true;
    isNew: boolean = false;
    isEdit: boolean = false;
    errorMessage: string = '';
    successMessage: string = '';
    isLoading: boolean = false;
    buttonName: string = '';
    campaignBudget: CampaignBudget = null;

    monthPicker: any;
    today: string = "";
    readonly previousMonthAvailable: number = 0;
    readonly nextMonthAvailable: number = 0;
    budgetTypes: ItemGroup[] = [];
    selectedBudgetType: ItemGroup = new ItemGroup( campaignBudgetType[0].name, campaignBudgetType[0].value );
    hasbudgetTypeChildren: boolean = false;
    emailSenderStatus: ItemGroup[] = [];

    constructor(
            protected route: ActivatedRoute,
            protected campaignService: CampaignService,
            protected dateRangePickerService: DateRangePickerService,
            protected momentService: MomentService,
            protected permissionService: PermissionService,
            protected router: Router ) {
    }

    ngOnInit() {
        this.loadCampaignDetails();
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isPermissibleToEdit = hasPermission;
                if ( this.isPermissibleToEdit ) {
                    this.initPage();
                } else {
                    this.route.params.subscribe(
                        parameter => {
                            this.campaignId = parameter['campaignId'];
                            this.router.navigate( ['../../list', this.campaignId ], { relativeTo: this.route } );
                        }
                    );
                }
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
        );
    }

    loadCampaignDetails(): void {
        this.isLoading = true;
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter['campaignId'];
                this.campaignService.getCampaignName( this.campaignId ).subscribe(
                    ( campaignName: string ) => {
                        this.campaignName = campaignName;
                        this.budgetId = parameter['budgetId'];
                        if ( this.isNew ) {
                            this.campaignBudget = new CampaignBudget( 0, '', 'Nov 2021', campaignBudgetType[0].value, null, null, emailSenderStatus[0].value, null );
                        } else {
                            this.getCampaignBudget();
                        }
                        this.isLoading = false;
                    },
                    ( error: HttpErrorResponse ) => {
                        this.handleError( `Campaign name not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                        this.isLoading = false;
                    }
                );
            }
        )
    }

    getCampaignBudget(): void {
        let selectedBudgetType: string = campaignBudgetType[2].value;
        let selectedBudgetTypeName: string = this.getCampaignBudgetTypeName( selectedBudgetType );
        if ( this.isEdit ) {
            this.onBudgetTypeChanged( new ItemGroup( selectedBudgetTypeName, selectedBudgetType ) );
        } else {
            selectedBudgetType = selectedBudgetTypeName;
        }
        this.campaignBudget = new CampaignBudget( 457, 'Lazada CPI budget', 'Nov 2021', selectedBudgetType, 10000, 89.15, emailSenderStatus[1].value, 1000 );
        this.isLoading = false;
    }
    
    getCampaignBudgetTypeName( campaignBudgetTypeValue: string ): string {
        let budgetType = campaignBudgetType.filter(campaignBudgetType => campaignBudgetType.value == campaignBudgetTypeValue );
        return budgetType[0].name;
    }

    handleError( errorMessage: string = "" ): void {
        this.errorMessage = errorMessage;
        this.isLoading = false;
    }

    initPage(): void {
        this.setMonthPicker();

        campaignBudgetType.forEach(type => {
            this.budgetTypes.push(new ItemGroup(type.name, type.value));
        });
        emailSenderStatus.forEach(status => {
            this.emailSenderStatus.push(new ItemGroup(status.name, status.value));
        });
    }

    setMonthPicker(): void {
        this.today = this.momentService.getDateToday();
        this.monthPicker = this.dateRangePickerService.generateDateSinglePickerOptions(
            this.today,
            this.previousMonthAvailable,
            this.nextMonthAvailable,
            this.momentService.longMonthFormat
        );
    }

    onMonthSelected( momentRange: any ): void {
        this.today = this.momentService.formatDate( momentRange.end );
    }

    onBudgetTypeChanged( selectedBudgetType: ItemGroup ): void {
        this.selectedBudgetType = selectedBudgetType;
    }

    submitCampaignBudget(): void {
        this.isLoading = true;
        this.isLoading = false;
        let url: string = '';
        if ( this.isNew ) {
            url = `../../detail/${this.campaignId}/${this.budgetId}`;
        } else {
            url = `../../../detail/${this.campaignId}/${this.budgetId}`;
        }
        this.router.navigate( [url], { relativeTo: this.route } );
    }

    isEmailSenderLimit(): boolean {
        return ( Number( this.campaignBudget.emailSenderLimit ) <= Number( this.campaignBudget.cap ) );
    }

    isValidCampaignBudget(): boolean {
        return ( ( this.campaignBudget.name != null && this.campaignBudget.name.trim().length > 0 )
                && ( this.campaignBudget.cap != null && ( this.campaignBudget.cap > 0 || this.campaignBudget.cap <= this.maxCap ) )
                && ( this.campaignBudget.status == emailSenderStatus[1].value && this.campaignBudget.emailSenderLimit != null && ( this.campaignBudget.emailSenderLimit > 0 || this.campaignBudget.emailSenderLimit <= this.maxEmailSenderLimit ) 
                        || ( this.campaignBudget.status == emailSenderStatus[0].value && ( this.campaignBudget.emailSenderLimit == null || ( this.campaignBudget.emailSenderLimit > 0 || this.campaignBudget.emailSenderLimit <= this.maxEmailSenderLimit ) ) ) )
                && ( ( this.campaignBudget.status == emailSenderStatus[1].value && this.isEmailSenderLimit() ) || this.campaignBudget.status == emailSenderStatus[0].value ) );
    }
}