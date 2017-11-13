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
}

export const fixedExportHeaders: { [key: string]: string } = {
    [exportConversionHeaderKeys[exportConversionHeaderKeys.siteName]]: 'Site',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.campaignName]]: 'Campaign Name',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.verificationId]]: 'Transaction ID',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.status]]: 'Status',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.clickTime]]: 'Click Time',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.conversionTime]]: 'Conversion Time',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.confirmationTime]]: 'Confirmation Time',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.categoryId]]: 'Category ID',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.id]]: 'Product ID',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.unitPrice]]: 'Unit Price',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.quantity]]: 'Quantity',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice]]: 'Total Price',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.reward]]: 'Reward',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.productConversionId]]: 'Sequence Number',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.creativeId]]: 'Creative ID',
    [exportConversionHeaderKeys[exportConversionHeaderKeys.sessionId]]: 'Session ID',
};