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

    private prefixErrorMessage: string = 'Failed to show the campaign budget settings. Please try again.';
    private submitErrorMessage: string = 'Failed to submit the campaign budget settings. Please try again.';
    private duplicateBudgetRrrorMessage: string =  'Budget with the same month and type has existed. Please confirm in the budget list and update it if necessary.';
    private maxCap: number = 999999999999; 
    private maxEmailSenderLimit: number = 999999999999;
    private previousMonthAvailable: number = 0;
    private nextMonthAvailable: number = 0;

    campaignId: number;
    campaignName: string;
    budgetId: number;
    isPermissibleToEdit: boolean = true;
    isNew: boolean = false;
    isEdit: boolean = false;
    errorMessage: string = '';
    isLoading: boolean = false;
    buttonName: string = '';
    campaignBudget: CampaignBudget = null;
    campaignBudgetTypeName: string = '';

    monthPicker: any;
    today: string = '';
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
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isPermissibleToEdit = hasPermission;
                if ( this.isPermissibleToEdit ) {
                    this.loadCampaignDetails();
                    this.initPage();
                } else {
                    this.route.params.subscribe(
                        parameter => {
                            this.campaignId = parameter['campaignId'];
                            this.moveToListPage( this.campaignId );
                        }
                    );
                }
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
        );
    }

    moveToListPage( campaignId: number ): void {
        this.router.navigate( ['../../list', campaignId ], { relativeTo: this.route } );
    }

    loadCampaignDetails(): void {
        this.isLoading = true;
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignService.getCampaignName( this.campaignId ).subscribe(
                    ( campaignName: string ) => {
                        this.campaignName = campaignName;
                        this.today = this.momentService.getDateToday();
                        if ( this.isNew ) {
                            const thisMonth: string = this.momentService.formatDate( this.momentService.getMoment(), this.momentService.longMonthFormat );
                            this.campaignBudget = new CampaignBudget( 0, '', thisMonth, campaignBudgetType[0].value, null, null, emailSenderStatus[0].value, null );
                        } else {
                            this.budgetId = parameter[ 'budgetId' ];
                            this.getCampaignBudget();
                        }
                        this.isLoading = false;
                    },
                    ( error: HttpErrorResponse ) => {
                        this.handleError( `Campaign name is not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                        this.isLoading = false;
                    }
                );
            }
        )
    }

    getCampaignBudget(): void {
        if ( this.budgetId != undefined ) {
            this.isLoading = true;
            this.campaignService.getCampaignBudget( this.budgetId ).subscribe(
                ( campaignBudget: CampaignBudget ) => {
                    this.campaignBudget = campaignBudget;
                    const campaignBudgetTypeName: string = this.getCampaignBudgetTypeName( campaignBudget.type );
                    this.campaignBudget.month = this.momentService.formatDate( this.momentService.getMomentDate( campaignBudget.month ), this.momentService.longMonthFormat );
                    if ( this.isEdit ) {
                        this.onBudgetTypeChanged( new ItemGroup( campaignBudgetTypeName, campaignBudget.type ) );
                    } else {
                        this.campaignBudgetTypeName = campaignBudgetTypeName;
                    }
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `Campaign budget is not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                    this.isLoading = false;
                }
            );
        }
    }

    getCampaignBudgetTypeName( campaignBudgetTypeValue: string ): string {
        let budgetType = campaignBudgetType.filter( campaignBudgetType => campaignBudgetType.value == campaignBudgetTypeValue );
        return budgetType[0].name;
    }

    handleError( errorMessage: string = "" ): void {
        this.errorMessage = errorMessage;
        this.isLoading = false;
    }

    initPage(): void {
        this.setMonthPicker();

        campaignBudgetType.forEach(type => {
            this.budgetTypes.push( new ItemGroup( type.name, type.value ) );
        });
        emailSenderStatus.forEach(status => {
            this.emailSenderStatus.push( new ItemGroup( status.name, status.value ) );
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
        this.campaignBudget.type = selectedBudgetType.value.toString();
    }

    submitCampaignBudget(): void {
        this.isLoading = true;
        if ( this.isNew ) {
            this.createCampaignBudget();
        } else if ( this.isEdit ){
            this.isLoading = false;
            this.router.navigate( [ `../../../detail/${this.campaignId}/${this.budgetId}` ], { relativeTo: this.route } );
        }
    }

    createCampaignBudget(): void {
        this.isLoading = true;
        this.campaignService.insertCampaignBudget( this.campaignId, this.campaignBudget )
            .subscribe(
                ( response ) => {
                    if (response.data != 0) { 
                        this.moveToDetailPage( response.data );
                    } else {
                        this.handleError( `${this.duplicateBudgetRrrorMessage}` );
                    }
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `${this.submitErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                } 
            );
    }

    moveToDetailPage( budgetId: number ): void {
        this.router.navigate( [ `../../detail/${this.campaignId}/${budgetId}` ], { relativeTo: this.route } );
    }

    isEmailSenderLimit(): boolean {
        return ( Number( this.campaignBudget.emailSenderLimit ) <= Number( this.campaignBudget.cap) );
    }

    isValidCampaignBudget(): boolean {
        return ( ( this.campaignBudget.name != null && this.campaignBudget.name.trim().length > 0 )
                && ( this.campaignBudget.cap != null && ( this.campaignBudget.cap > 0 && this.campaignBudget.cap <= this.maxCap ) )
                && ( this.campaignBudget.status == emailSenderStatus[1].value && this.campaignBudget.emailSenderLimit != null && ( this.campaignBudget.emailSenderLimit > 0 && this.campaignBudget.emailSenderLimit <= this.maxEmailSenderLimit ) 
                        || ( this.campaignBudget.status == emailSenderStatus[0].value && ( this.campaignBudget.emailSenderLimit == null || ( this.campaignBudget.emailSenderLimit > 0 && this.campaignBudget.emailSenderLimit <= this.maxEmailSenderLimit ) ) ) )
                && ( ( this.campaignBudget.status == emailSenderStatus[1].value && this.isEmailSenderLimit() ) || this.campaignBudget.status == emailSenderStatus[0].value ) );
    }
}