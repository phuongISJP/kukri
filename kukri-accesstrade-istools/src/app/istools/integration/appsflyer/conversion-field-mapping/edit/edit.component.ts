import { Component } from "@angular/core";
import { FieldMappingDetails } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import { ActivatedRoute } from "@angular/router";
import { ConversionFieldMappingComponent } from "../conversion-field-mapping.component";

@Component( {
    templateUrl: '../base-component/mapping-base.component.html'
} )

export class EditComponent extends ConversionFieldMappingComponent {
    private mappingFields: FieldMappingDetails[] = [];
    private buttonName: string = 'Update';

    constructor( protected route: ActivatedRoute ) {
        super( route );
        this.isFailed = true;
        this.errorMessage = "The operation has failed, please try again.";
    }

    ngOnInit() {
        this.setCampaignIdAndName();
        this.setMappingFieldsDefault();
    }

    setCampaignIdAndName() {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignName = this.findCampaignName( this.campaignId );
                this.validateCampaignIdAndName();
            }
        )
    }

    submitMappingField() {
        console.log( this.mappingFields );
    }

    setMappingFieldsDefault() {
        let transactionId = new FieldMappingDetails( 'Transaction ID', 'af_order_id' );
        let salesAmount = new FieldMappingDetails( 'Sales Amount', 'af_revenue' );
        let productId = new FieldMappingDetails( 'Product ID', 'af_content_id' );
        let productCategoryId = new FieldMappingDetails( 'Product Category ID', 'af_content_type', true, '|', 0 );
        let productQuantity = new FieldMappingDetails( 'Product Quantity', 'af_quantity' );
        let productUnitPrice = new FieldMappingDetails( 'Product Unit Price', 'af_price' );
        let transactionDiscount = new FieldMappingDetails( 'Transaction Discount', 'af_discount' );
        this.mappingFields[ 0 ] = transactionId;
        this.mappingFields[ 1 ] = salesAmount;
        this.mappingFields[ 2 ] = productId;
        this.mappingFields[ 3 ] = productCategoryId;
        this.mappingFields[ 4 ] = productQuantity;
        this.mappingFields[ 5 ] = productUnitPrice;
        this.mappingFields[ 6 ] = transactionDiscount;
    }
}