import { Component } from "@angular/core";
import { FieldMappingDetails } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import { ActivatedRoute } from "@angular/router";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent {
    private campaignId: number;
    private campaignName: string;
    private fieldsMapping: FieldMappingDetails[] = [];
    private alertFailSwitch: boolean;

    constructor( private route: ActivatedRoute ) {
        this.alertFailSwitch = true;
    }

    ngOnInit() {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignName = this.findCampaignName( this.campaignId );
                this.setFieldsMappingFromDatabase();
            }
        )
    }

    submitFieldMapping() {
        console.log( this.fieldsMapping );
    }

    testkp( element ) {
        console.log( "Run key up" );
        console.log( element );
    }

    setFieldsMappingFromDatabase() {
        let transactionId = new FieldMappingDetails( 'Transaction ID', 'af_order_id' );
        let salesAmount = new FieldMappingDetails( 'Sales Amount', 'af_revenue' );
        let productId = new FieldMappingDetails( 'Product ID', 'af_content_id' );
        let productCategoryId = new FieldMappingDetails( 'Product Category ID', 'af_content_type', true, '|', 0 );
        let productQuantity = new FieldMappingDetails( 'Product Quantity', 'af_quantity' );
        let productUnitPrice = new FieldMappingDetails( 'Product Unit Price', 'af_price' );
        let transactionDiscount = new FieldMappingDetails( 'Transaction Discount', 'af_discount' );
        this.fieldsMapping[ 0 ] = transactionId;
        this.fieldsMapping[ 1 ] = salesAmount;
        this.fieldsMapping[ 2 ] = productId;
        this.fieldsMapping[ 3 ] = productCategoryId;
        this.fieldsMapping[ 4 ] = productQuantity;
        this.fieldsMapping[ 5 ] = productUnitPrice;
        this.fieldsMapping[ 6 ] = transactionDiscount;
    }

    findCampaignName( campaignId: number ): string {
        return "Shopee Malaysia";
    }
}