
import { FieldMappingSetting } from "../models/integration/appsflyer/";
import { FieldMappingSettingItem } from "../models/integration/appsflyer/";

export module FieldMappingNames {

    export const transactionId = 'Transaction Id';
    export const salesAmount = 'Sales Amount';
    export const productId = 'Product ID';
    export const productCategoryId = 'Product Category ID';
    export const productQuantity = 'Product Quantity';
    export const productUnitPrice = 'Product Unit Price';
    export const transactionDiscount = 'Transaction Discount';
}

export const defaultFieldMapping: FieldMappingSetting = new FieldMappingSetting;
defaultFieldMapping.transactionId = new FieldMappingSettingItem('af_order_id');
defaultFieldMapping.salesAmount = new FieldMappingSettingItem('af_revenue');
defaultFieldMapping.productId = new FieldMappingSettingItem('af_content_id');
defaultFieldMapping.productCategoryId = new FieldMappingSettingItem('af_content_type');
defaultFieldMapping.productQuantity = new FieldMappingSettingItem('af_quantity');
defaultFieldMapping.productUnitPrice = new FieldMappingSettingItem('af_price');
defaultFieldMapping.transactionDiscount = new FieldMappingSettingItem('af_discount');
