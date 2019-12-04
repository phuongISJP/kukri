import { conversionStatus } from './report-conditions';

/**
 *  Conversion statuses
 */
export const conversionStatuses: string[] = [conversionStatus.approved, conversionStatus.pending, conversionStatus.rejected];
export module conversionStatusIconClass {
    export const approved: string = 'btn-info ion-checkmark';
    export const pending: string = 'btn-primary ion-ios-clock';
    export const rejected: string = 'btn-danger ion-close';
};

export enum exportConversionHeaderKeys {
    siteName,
    campaignName,
    verificationId,
    status,
    clickTime,
    conversionTime,
    confirmationTime,
    categoryId,
    id,
    unitPrice,
    quantity,
    transactionAmount,
    reward,
    productConversionId,
    creativeId,
    sessionId,
    products,
    conversionId,
    totalPrice,
    customerType
}

export const fixedExportHeaders: { [key: string]: string } = {
    'Site': exportConversionHeaderKeys[exportConversionHeaderKeys.siteName],
    'Campaign Name': exportConversionHeaderKeys[exportConversionHeaderKeys.campaignName],
    'Transaction ID': exportConversionHeaderKeys[exportConversionHeaderKeys.verificationId],
    'Customer Type': exportConversionHeaderKeys[exportConversionHeaderKeys.customerType],
    'Status': exportConversionHeaderKeys[exportConversionHeaderKeys.status],
    'Click Time': exportConversionHeaderKeys[exportConversionHeaderKeys.clickTime],
    'Conversion Time': exportConversionHeaderKeys[exportConversionHeaderKeys.conversionTime],
    'Confirmation Time': exportConversionHeaderKeys[exportConversionHeaderKeys.confirmationTime],
    'Category ID': exportConversionHeaderKeys[exportConversionHeaderKeys.categoryId],
    'Product ID': exportConversionHeaderKeys[exportConversionHeaderKeys.id],
    'Unit Price': exportConversionHeaderKeys[exportConversionHeaderKeys.unitPrice],
    'Quantity': exportConversionHeaderKeys[exportConversionHeaderKeys.quantity],
    'Total Price': exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice],
    'Reward': exportConversionHeaderKeys[exportConversionHeaderKeys.reward],
    'Sequence Number': exportConversionHeaderKeys[exportConversionHeaderKeys.productConversionId],
    'Creative ID': exportConversionHeaderKeys[exportConversionHeaderKeys.creativeId],
    'Session ID': exportConversionHeaderKeys[exportConversionHeaderKeys.sessionId],
};

export const fixedExportHeaderLabels = Object.keys(fixedExportHeaders);
 