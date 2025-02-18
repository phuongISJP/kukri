import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { from, Observable } from 'rxjs';
import {
    CategoryService,
    CountryService,
    hasCategoryChildren,
    hasLeadGenerationChildren,
    hasSiteTypeChildren,
    hasTrafficChildren,
    Item,
    ItemGroup,
    leadGenerations,
    PropertyStatus,
    PropertyTabPaths,
    regexUrl,
    REQUIRED_KEY,
    Site,
    siteCategoryLimit,
    SiteService,
    siteTypes,
    traffics,
} from '../../../../shared';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { PropertiesState } from '../../../../store/states/properties.state';
import { selectPropertiesLoading, selectPropertyUpsert, selectUpsertError, } from '../../../../store/selectors/properties.selectors';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { resetUpsertPropertyId, upsertProperty } from '../../../../store/actions/properties.actions';
import { removeError, setControlError } from '../../../../shared/assets/scripts/customized/custom-validate';
import { Subscription } from 'rxjs';

@Component( {
    templateUrl: 'save-property-dialog.component.html',
    styleUrls: ['../../account-settings.component.scss', 'save-property-dialog.component.scss']
})

export class SavePropertyDialogComponent implements OnInit, OnDestroy {
    categoryGroups: ItemGroup[] = [];
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];
    siteCategoryLimit: number = siteCategoryLimit;

    siteTypeGroups: ItemGroup[] = siteTypes;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;
    selectedType: ItemGroup = siteTypes[0];

    trafficGroups: ItemGroup[] = traffics;
    hasTrafficChildren: boolean = hasTrafficChildren;
    selectedTraffic: ItemGroup = traffics[0];

    leadGenerationGroups: ItemGroup[] = leadGenerations;
    hasLeadGenerationChildren: boolean = hasLeadGenerationChildren;
    selectedLeadGeneration: ItemGroup = leadGenerations[0];

    site: Site = new Site();
    isLoading = false;
    isFailed = false;
    isFailedAccessUrl = false;
    isUrlAccessibleValidationEnabled = true;
    propertyEmpty = false;
    editMode = false;
    isCheckingUrl = false;
    FAILED_UPDATE_MESSAGE = 'Failed to update a site.';
    FAILED_CREATE_MESSAGE = 'Failed to create a site.';
    propertyForm: UntypedFormGroup;
    subscriptions: Subscription[] = [];

    protected readonly PropertyTabPaths = PropertyTabPaths;

    constructor(
        private siteService: SiteService,
        private categoryService: CategoryService,
        private countryService: CountryService,
        private store: Store<PropertiesState>,
        @Inject(MAT_DIALOG_DATA) public data: Site,
        public dialog: MatDialog,
        public dialogRef: MatDialogRef<SavePropertyDialogComponent>
    ) {
        if ( data && data.id ) {
            this.editMode = true;
        }
    }

    get siteUrl() {
        return this.propertyForm.get( 'url' );
    }

    get siteName() {
        return this.propertyForm.get( 'name' );
    }

    get siteType() {
        return this.propertyForm.get( 'type' );
    }

    get siteTraffic() {
        return this.propertyForm.get( 'traffic' );
    }

    get siteLeadGeneration() {
        return this.propertyForm.get( 'leadGeneration' );
    }

    get siteCategories() {
        return this.propertyForm.get( 'categories' );
    }

    get siteDescription() {
        return this.propertyForm.get( 'description' );
    }

    ngOnInit() {
        this.initForm();
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );
        this.countryService.isUrlAccessibleValidationEnabled().subscribe( isUrlAccessibleValidationEnabled => {
            this.isUrlAccessibleValidationEnabled = isUrlAccessibleValidationEnabled;
        } );
        this.siteService.sitesIsEmpty$.subscribe( isEmpty => {
            this.propertyEmpty = isEmpty;
        } );
        this.subscriptions.push( this.store.select( selectPropertyUpsert ).subscribe( ( upsertPropertyId ) => {
            if ( upsertPropertyId ) {
                this.site = { ...this.site, id: upsertPropertyId }
                this.dialogRef.close( this.site );
                this.store.dispatch( resetUpsertPropertyId() );
            }
        } ) );
        this.subscriptions.push( this.store.select( selectUpsertError ).subscribe( ( createFailed ) => {
            this.isFailed = createFailed;
        } ) );
        this.subscriptions.push( this.store.select( selectPropertiesLoading ).subscribe( ( isLoading ) => {
            this.isLoading = isLoading;
        } ) );

        if ( this.editMode ) {
            this.getSiteDetails();
        }
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    initForm( ) {
        this.propertyForm = new UntypedFormGroup( {
            url: new UntypedFormControl( '', [Validators.required, Validators.pattern( regexUrl )] ),
            name: new UntypedFormControl( '', [Validators.required, Validators.maxLength( 255 )] ),
            description: new UntypedFormControl( ''),
            type: new UntypedFormControl( 0, [Validators.required] ),
            traffic: new UntypedFormControl( 0, [Validators.required] ),
            leadGeneration: new UntypedFormControl( 0, [Validators.required] ),
            categories: new UntypedFormControl( [], [Validators.required] )
        } );
    }

    getSiteDetails() {
        this.siteService.getSite( this.data.id ).subscribe(
            {
                next: ( site: Site ) => {
                    this.site = site;
                    this.selectedType = siteTypes.find( type => type.name === site.type ) || siteTypes[0];
                    this.selectedTraffic = traffics.find( traffic => traffic.name === site.traffic ) || traffics[0];
                    this.selectedLeadGeneration = leadGenerations.find( lead => lead.name === site.leadGeneration ) || leadGenerations[0];
                    this.selectedCategories = site.categories.map( category => new ItemGroup( category.name, category.value ) );
                    this.isLoading = false;
                    this.setFormValues();
                },
                error: error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            }
        );
    }

    setFormValues() {
        this.propertyForm.patchValue({
            url: this.site.url,
            name: this.site.name,
            description: this.site.description,
            type: this.selectedType,
            traffic: this.selectedTraffic,
            leadGeneration: this.selectedLeadGeneration,
            categories: this.selectedCategories
        });
    }

    fetch( url: string ): Observable<any> {
        return from( fetch( url, { mode: 'no-cors' } ) );
    }

    save() {
        this.isFailedAccessUrl = false;
        const handleError = () => this.isFailedAccessUrl = true;
        const handleSuccess = () => this.sendSiteRequest();
        const fetchUrl = () => {
            this.isCheckingUrl = true;
            this.fetch(this.siteUrl.value).subscribe(result => {
                this.isCheckingUrl = false;
                result ? handleSuccess() : handleError();
            });
        };

        if (this.isUrlAccessibleValidationEnabled) {
            this.isCheckingUrl = true;
            this.siteService.isAccessibleUrl(
                this.siteUrl.value,
            ).subscribe(isAccessible => {
                this.isCheckingUrl = false;
                isAccessible ? handleSuccess() : fetchUrl();
            });
        } else {
            handleSuccess();
        }
    }

    sendSiteRequest() {
        this.site.name = this.siteName.value;
        this.site.url = this.siteUrl.value;
        this.site.type = this.selectedType.name;
        this.site.traffic = this.selectedTraffic.name;
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.site.categories = this.selectedCategories.map(item => new Item(item.name, item.value));
        this.site.description = this.siteDescription.value;

        if (this.editMode) {
            this.site.id = this.data.id;
        } else {
            this.site.status = PropertyStatus.approved;
        }
        this.store.dispatch(upsertProperty({ property: this.site }));
    }

    onTypeChanged(selectedType: Item) {
        this.selectedType = selectedType as ItemGroup;
        this.siteType.setValue(selectedType);
        const errorAction = selectedType.value === 0 ? setControlError : removeError;
        errorAction(this.siteType, REQUIRED_KEY);
        this.siteType.markAsDirty();
    }

    onCategoryChanged(selectedCategories: Item[]) {
        this.selectedCategories = selectedCategories as ItemGroup[];
        const errorAction = this.selectedCategories.length ? removeError : setControlError;
        errorAction(this.siteCategories, REQUIRED_KEY);
        this.siteCategories.setValue(selectedCategories);
        this.siteCategories.markAsDirty();
    }

    onTrafficChanged(selectedTraffic: Item) {
        this.selectedTraffic = selectedTraffic as ItemGroup;
        this.siteTraffic.setValue(selectedTraffic);
        const errorAction = selectedTraffic.value === 0 ? setControlError : removeError;
        errorAction(this.siteTraffic, REQUIRED_KEY);
        this.siteTraffic.markAsDirty();
    }

    onLeadGenerationChanged( selectedLeadGeneration: Item ) {
        this.selectedLeadGeneration = selectedLeadGeneration as ItemGroup;
        this.siteLeadGeneration.setValue( selectedLeadGeneration );
        const errorAction = selectedLeadGeneration.value === 0 ? setControlError : removeError;
        errorAction( this.siteLeadGeneration, REQUIRED_KEY );
        this.siteLeadGeneration.markAsDirty();
    }

    onSiteUrlChanged() {
        this.isFailedAccessUrl = false;
    }

    closeDialog() {
        this.dialogRef.close();
    }
}
