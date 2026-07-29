import {
    CampaignConversionFieldMappings,
    CampaignConversionFieldMappingItem
} from "../models/integration/appsflyer/";

export module FieldMappingNames {

    export const transactionId = 'Transaction Id';
    export const salesAmount = 'Sales Amount';
    export const productId = 'Product ID';
    export const productCategoryId = 'Product Category ID';
    export const productQuantity = 'Product Quantity';
    export const productUnitPrice = 'Product Unit Price';
    export const transactionDiscount = 'Transaction Discount';
    export const customerType = 'Customer Type';
    export const branchCode = 'Branch Code';
}

export const defaultFieldMapping: CampaignConversionFieldMappings = new CampaignConversionFieldMappings;
defaultFieldMapping.transactionId = new CampaignConversionFieldMappingItem('af_order_id');
defaultFieldMapping.salesAmount = new CampaignConversionFieldMappingItem('af_revenue');
defaultFieldMapping.productId = new CampaignConversionFieldMappingItem('af_content_id');
defaultFieldMapping.productCategoryId = new CampaignConversionFieldMappingItem('af_content_type');
defaultFieldMapping.productQuantity = new CampaignConversionFieldMappingItem('af_quantity');
defaultFieldMapping.productUnitPrice = new CampaignConversionFieldMappingItem('af_price');
defaultFieldMapping.transactionDiscount = new CampaignConversionFieldMappingItem('af_discount');
defaultFieldMapping.customerType = new CampaignConversionFieldMappingItem('af_customer_type');
defaultFieldMapping.branchCode = new CampaignConversionFieldMappingItem('');
