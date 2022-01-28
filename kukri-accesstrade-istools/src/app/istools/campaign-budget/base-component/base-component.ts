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
    private duplicateBudgetErrorMessage: string = 'Budget with the same month and type has existed. Please confirm in the budget list and update it if necessary.';
    private previousDateAvailable: number = 0;
    private nextDateAvailable: number = -330;
    private firstDay: string = '01';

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
    budgetMonth: string = '';

    monthPicker: any;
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
                        if ( this.isNew ) {
                            this.campaignBudget = new CampaignBudget( 0, '', this.momentService.getMonthToday(), campaignBudgetType[0].value, null, null, emailSenderStatus[0].value, null, '' );
                            this.initPage();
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
        if ( this.budgetId ) {
            this.isLoading = true;
            this.campaignService.getCampaignBudget( this.budgetId ).subscribe(
                ( campaignBudget: CampaignBudget ) => {
                    this.campaignBudget = campaignBudget;
                    const campaignBudgetTypeName: string = this.getCampaignBudgetTypeName( campaignBudget.type );
                    if ( this.isEdit ) {
                        this.onBudgetTypeChanged( new ItemGroup( campaignBudgetTypeName, campaignBudget.type ) );
                        if ( this.campaignBudget.emailSenderLimit == 0 ) {
                            this.campaignBudget.emailSenderLimit = null;
                        }
                        this.budgetMonth = this.momentService.formatMonth( 
                                this.momentService.getMomentDate( this.campaignBudget.month + '-' + this.firstDay),
                                this.momentService.longMonthFormat );
                    } else {
                        this.campaignBudgetTypeName = campaignBudgetTypeName;
                    }
                    this.initPage();
                    this.isLoading = false;
                    this.errorMessage = '';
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
        if ( this.isNew ) {
            this.monthPicker = this.dateRangePickerService.generateDateSinglePickerOptions(
                this.momentService.getDateToday(),
                this.previousDateAvailable,
                this.nextDateAvailable,
                this.momentService.longMonthFormat
            );
        }
    }

    onBudgetTypeChanged( selectedBudgetType: ItemGroup ): void {
        this.selectedBudgetType = selectedBudgetType;
        this.campaignBudget.type = selectedBudgetType.value.toString();
    }

    onMonthSelected( date ) {
        this.campaignBudget.month = this.momentService.formatMonth( date.start );
    }

    submitCampaignBudget(): void {
        if ( this.isNew ) {
            this.createCampaignBudget();
        } else if ( this.isEdit ){
            this.updateCampaignBudget();
        }
    }

    createCampaignBudget(): void {
        this.isLoading = true;
        if ( this.isOptionalEmailSenderLimit( this.campaignBudget.status, this.campaignBudget.emailSenderLimit ) ) {
            this.campaignBudget.emailSenderLimit = 0;
        }
        this.campaignService.insertCampaignBudget( this.campaignId, this.campaignBudget )
            .subscribe(
                ( response ) => {
                    if ( response.data != 0 ) {
                        this.moveToDetailPage( '../../detail/', response.data );
                    } else {
                        this.handleError( `${this.duplicateBudgetErrorMessage}` );
                    }
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `${this.submitErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                    this.isLoading = false;
                }
            );
    }

    updateCampaignBudget(): void {
        this.isLoading = true;
        if ( this.isOptionalEmailSenderLimit( this.campaignBudget.status, this.campaignBudget.emailSenderLimit ) ) {
            this.campaignBudget.emailSenderLimit = 0;
        }
        this.campaignService.updateCampaignBudget( this.campaignId, this.campaignBudget )
            .subscribe(
                ( response ) => {
                    if ( response.data != 0 ) {
                        this.moveToDetailPage( '../../../detail/', response.data );
                    } else {
                        this.handleError( `${this.duplicateBudgetErrorMessage}` );
                    }
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `${this.submitErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                    this.isLoading = false;
                } 
            );
    }

    moveToDetailPage( path: string, budgetId: number ): void {
        this.router.navigate( [ `${path}/${this.campaignId}/${budgetId}` ], { relativeTo: this.route } );
    }

    isValidEmailSenderLimit(): boolean {
        return ( Number( this.campaignBudget.emailSenderLimit ) <= Number( this.campaignBudget.cap) );
    }

    isValidBudgetName(): boolean {
        return this.campaignBudget.name.trim().length > 0;
    }

    isOptionalEmailSenderLimit( status: string, emailSenderLimit: number ): boolean {
        return status == emailSenderStatus[1].value && ( emailSenderLimit == null || emailSenderLimit.toString() == '' );
    }

    isInvalidCap(): boolean {
        return this.campaignBudget.cap != null && this.campaignBudget.cap < 1;
    }

    isInvalidEmailSenderLimit(): boolean {
        return this.campaignBudget.emailSenderLimit != null && this.campaignBudget.emailSenderLimit.toString() != '' && this.campaignBudget.emailSenderLimit < 1;
    }
}