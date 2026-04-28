import { Injectable } from "@angular/core";

import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { catchError, timeout } from "rxjs/operators";
import {
  apiParamSeparator,
  apiParamValueSeparator,
  conversionStatus,
  csvFileMIMEType,
  deviceType,
  exportConversionHeaderKeys,
  periodBase,
  refereeType,
} from "../../constants";
import { SUB_ID_TYPE_ALL } from "../../constants/reports/sub-id-report";
import {
  CampaignDetails,
  CampaignReport,
  ConversionProduct,
  ConversionReportConditions,
  ConversionReportDetails,
  ConversionReportDetailsResponse,
  CreativeReport,
  CustomReports,
  DailyCreativeReports,
  DailyDeviceReport,
  DailyReports,
  MonthlyDeviceReport,
  MonthlyReports,
  RefereeReportConditions,
  RefereeReportDetails,
  SummaryReportConditions,
  SummaryReports,
} from "../../models";
import { ConversionReportAsyncExport } from "../../models/reports/conversion-report/conversion-report-async-export.model";
import { ConversionSummary } from "../../models/reports/conversion-report/conversion-summary.model";
import { SubIdReport } from "../../models/reports/sub-report/sub-id-report.model";
import { ApiService, LocalizationService, MomentService } from "../common";
import { subIdTypes } from "../../constants/reports/sub-id-report";

@Injectable()
export class ReportService {
  triggerCampaignSummary = new BehaviorSubject<boolean>(false);
  triggerCampaignSummary$ = this.triggerCampaignSummary.asObservable();
  campaignDetail = new BehaviorSubject<CampaignDetails>(null);
  campaignDetail$ = this.campaignDetail.asObservable();

  constructor(
    private apiService: ApiService,
    private localizationService: LocalizationService,
    private momentService: MomentService,
  ) {}

  setCampaignDetail(campaignDetail: any) {
    this.campaignDetail.next(campaignDetail);
  }

  getDailyReport(
    siteId: number,
    conditions: ConversionReportConditions,
    isInDateRangeComparison: boolean,
    zoneId: string,
  ): Observable<DailyReports> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (isInDateRangeComparison) {
      parameters.push(
        `compareFromDate=` +
          this.createDateParameterForDays(conditions.compareFromDate, zoneId),
      );
      parameters.push(
        `compareToDate=` +
          this.createDateParameterForDays(conditions.compareToDate, zoneId, 1),
      );
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/custom?${parameters.join(apiParamSeparator)}`,
    );
  }

  getMonthlyReport(
    siteId: number,
    conditions: ConversionReportConditions,
    isInMonthRangeComparison: boolean,
    zoneId: string,
  ): Observable<MonthlyReports> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromMonth=` +
        this.createDateParameterForMonths(conditions.fromMonth, zoneId),
      `toMonth=` +
        this.createDateParameterForMonths(conditions.toMonth, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (isInMonthRangeComparison) {
      parameters.push(
        `compareFromMonth=` +
          this.createDateParameterForMonths(
            conditions.compareFromMonth,
            zoneId,
          ),
      );
      parameters.push(
        `compareToMonth=` +
          this.createDateParameterForMonths(
            conditions.compareToMonth,
            zoneId,
            1,
          ),
      );
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/monthly?${parameters.join(apiParamSeparator)}`,
    );
  }

  getCustomReport(
    siteId: number,
    conditions: ConversionReportConditions,
    isInDateRangeComparison: boolean,
    zoneId: string,
  ): Observable<CustomReports> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedDeviceType &&
      conditions.selectedDeviceType != deviceType.all
    ) {
      parameters.push(`deviceType=${conditions.selectedDeviceType}`);
    }

    if (isInDateRangeComparison) {
      parameters.push(
        `compareFromDate=` +
          this.createDateParameterForDays(conditions.compareFromDate, zoneId),
      );
      parameters.push(
        `compareToDate=` +
          this.createDateParameterForDays(conditions.compareToDate, zoneId, 1),
      );
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);

      if (
        conditions.selectedCreativeId &&
        Number(conditions.selectedCreativeId) > 0
      ) {
        parameters.push(`creativeId=${conditions.selectedCreativeId}`);
      }
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/custom?${parameters.join(apiParamSeparator)}`,
    );
  }

  getSummaryReport(
    conditions: SummaryReportConditions,
    zoneId: string,
  ): Observable<SummaryReports> {
    const parameters: string[] = [
      `fromDate=${this.createDateParameterForDays(conditions.fromDate, zoneId)}`,
      `toDate=${this.createDateParameterForDays(conditions.toDate, zoneId, 1)}`,
      `compareFromDate=${this.createDateParameterForDays(conditions.compareFromDate, zoneId)}`,
      `compareToDate=${this.createDateParameterForDays(conditions.compareToDate, zoneId, 1)}`,
    ];
    return this.apiService.getData(
      `/v1/publishers/me/reports/summary?${parameters.join(apiParamSeparator)}`,
    );
  }

  getConversionCampaignSummaryReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
    page: number,
    limit: number,
  ): Observable<ConversionReportDetails> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `page=${page}`,
      `limit=${limit}`,
      `periodBase=${conditions.selectedPeriodBase}`,
    ];
    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatuses=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedCampaignIds &&
      conditions.selectedCampaignIds.trim() !== ""
    ) {
      parameters.push(`campaignIds=${conditions.selectedCampaignIds}`);
    } else if (conditions.selectedCampaignId) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    if (conditions.invoiceNumber) {
      parameters.push(`invoiceNumber=${conditions.invoiceNumber}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/conversion/campaign-summary?${parameters.join(apiParamSeparator)}`,
    );
  }

  getConversionReportDetails(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
    campaignId: number,
  ): Observable<ConversionReportDetailsResponse> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
      `campaignId=${campaignId}`,
      `page=${conditions.page || 1}`,
      `limit=${conditions.limit || 10}`,
    ];

    if (
      conditions.selectedConversionStatus ==
      conversionStatus.approvedAndPendingForMerchant
    ) {
      parameters.push(`isPendingForMerchantPayment=true`);
    } else if (
      conditions.selectedConversionStatus ==
      conversionStatus.merchantPaymentApproved
    ) {
      parameters.push(`isMerchantPaymentApproved=true`);
    } else if (conditions.selectedConversionStatus != conversionStatus.all) {
      parameters.push(
        `conversionStatuses=${conditions.selectedConversionStatus}`,
      );
    }

    if (conditions.invoiceNumber) {
      parameters.push(`invoiceNumber=${conditions.invoiceNumber}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/conversion/detail?${parameters.join(apiParamSeparator)}`,
    );
  }

  getConversionProducts(
    verificationId: string,
    status: string,
    campaignId: number,
    confirmationtime: string,
    conversionTime: string,
    zoneId: string,
    customerType: string
  ): Observable<ConversionProduct[]> {
    const conversionTimeDate = this.createDateParameterForDays(
      conversionTime,
      zoneId,
    );
    const parameters: string[] = [
      `transactionId=${encodeURIComponent(verificationId)}`,
      `status=${status}`,
      `campaignId=${campaignId}`,
      `conversionTime=${conversionTimeDate}`,
    ];
    if (confirmationtime) {
      const date = this.createDateParameterForDays(confirmationtime, zoneId);
      parameters.push(`confirmationTime=${date}`);
    }
    if (customerType) {
      parameters.push(`customerType=${customerType}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/conversion/product-detail?${parameters.join(apiParamSeparator)}`,
    );
  }

  requestConversionReportForAsyncExport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
    locale: string,
  ): Observable<any> {
    let conditionsForDownload: ConversionReportAsyncExport =
      new ConversionReportAsyncExport(
        this.createDateForDays(conditions.fromDate, zoneId),
        this.createDateForDays(conditions.toDate, zoneId, 1),
      );
    conditionsForDownload.siteIds.push(siteId);
    conditionsForDownload.periodBase = conditions.selectedPeriodBase;
    conditionsForDownload.locale = locale;

    if (
      conditions.selectedConversionStatus &&
      conditions.selectedConversionStatus != conversionStatus.all
    ) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        conditionsForDownload.isPendingForMerchantPayment = true;
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        conditionsForDownload.isMerchantPaymentApproved = true;
      } else {
        conditionsForDownload.conversionStatuses.push(
          conditions.selectedConversionStatus,
        );
      }
    }

    if (
      conditions.selectedCampaignIds &&
      conditions.selectedCampaignIds.trim() !== ""
    ) {
      const campaignIdArray = conditions.selectedCampaignIds.split(
        apiParamValueSeparator,
      );
      const validCampaignIds = campaignIdArray
        .map((id) => Number(id))
        .filter((id) => !isNaN(id) && id > 0);
      if (validCampaignIds.length > 0) {
        conditionsForDownload.campaignIds.push(...validCampaignIds);
      }
    }

    if (
      conditions.selectedFields &&
      Array.isArray(conditions.selectedFields) &&
      conditions.selectedFields.length > 0
    ) {
      conditionsForDownload.selectedFields = [...conditions.selectedFields];
    }

    if (
      conditions.invoiceNumber &&
      conditions.selectedPeriodBase == periodBase.paidDate
    ) {
      conditionsForDownload.invoiceNumber = conditions.invoiceNumber;
    }

    return this.apiService.putDataAndExtractResult(
      `/v1/publishers/me/reports/conversion/async-export`,
      conditionsForDownload,
    );
  }

  exportConversionReportData(
    siteId: number,
    conditions: ConversionReportConditions,
    campaignIds: string,
    zoneId: string,
    locale: string,
    fileName: string,
  ): Observable<any> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `campaignIds=${campaignIds}`,
      `locale=${locale}`,
    ];

    if (conditions.selectedPeriodBase) {
      parameters.push(`periodBase=${conditions.selectedPeriodBase}`);
    }

    if (
      conditions.selectedConversionStatus &&
      conditions.selectedConversionStatus != conversionStatus.all
    ) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatuses=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (conditions.invoiceNumber) {
      parameters.push(`invoiceNumber=${conditions.invoiceNumber}`);
    }

    if (
      conditions.selectedFields &&
      Array.isArray(conditions.selectedFields) &&
      conditions.selectedFields.length > 0
    ) {
      parameters.push(`selectedFields=${conditions.selectedFields.join("|")}`);
    }
    return this.apiService
      .getBinaryFileData(
        `/v1/publishers/me/reports/conversion/download-report?${parameters.join(apiParamSeparator)}`,
        fileName,
        csvFileMIMEType,
      )
      .pipe(
        timeout(300000),
        catchError((error) => {
          return throwError(error);
        }),
      );
  }

  getCreativeReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
  ): Observable<CreativeReport[]> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/creative?${parameters.join(apiParamSeparator)}`,
    );
  }

  getCampaignReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
  ): Observable<CampaignReport[]> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/campaign?${parameters.join(apiParamSeparator)}`,
    );
  }

  getMonthlyDeviceReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
  ): Observable<MonthlyDeviceReport[]> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromMonth=` +
        this.createDateParameterForMonths(conditions.fromMonth, zoneId),
      `toMonth=` +
        this.createDateParameterForMonths(conditions.toMonth, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/monthly/device?${parameters.join(apiParamSeparator)}`,
    );
  }

  getDailyDeviceReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
  ): Observable<DailyDeviceReport[]> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/daily/device?${parameters.join(apiParamSeparator)}`,
    );
  }

  getDailyCreativeReport(
    siteId: number,
    conditions: ConversionReportConditions,
    isInDateRangeComparison: boolean,
    zoneId: string,
  ): Observable<DailyCreativeReports> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (isInDateRangeComparison) {
      parameters.push(
        `compareFromDate=${this.createDateParameterForDays(conditions.compareFromDate, zoneId)}`,
      );
      parameters.push(
        `compareToDate=${this.createDateParameterForDays(conditions.compareToDate, zoneId, 1)}`,
      );
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    if (
      conditions.selectedCreativeId &&
      Number(conditions.selectedCreativeId) > 0
    ) {
      parameters.push(`creativeId=${conditions.selectedCreativeId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/custom?${parameters.join(apiParamSeparator)}`,
    );
  }

  getRefereeReport(
    conditions: RefereeReportConditions,
    zoneId: string,
  ): Observable<RefereeReportDetails> {
    let parameters: string[] = [
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
      `refereeRegistrationFromDate=` +
        this.createDateParameterForDays(
          conditions.refereeRegistrationFromDate,
          zoneId,
        ),
      `refereeRegistrationToDate=` +
        this.createDateParameterForDays(
          conditions.refereeRegistrationToDate,
          zoneId,
          1,
        ),
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    if (conditions.selectedRefereeType != refereeType.all) {
      parameters.push(`refereeType=${conditions.selectedRefereeType}`);
    }
    return this.apiService.getData(
      `/v1/publishers/me/reports/referee?${parameters.join(apiParamSeparator)}`,
    );
  }

  getRefereeCampaignReport(
    conditions: RefereeReportConditions,
    zoneId: string,
  ): Observable<CampaignReport[]> {
    let parameters: string[] = [
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId, 1),
      `periodBase=${conditions.selectedPeriodBase}`,
      `refereeRegistrationFromDate=` +
        this.createDateParameterForDays(
          conditions.refereeRegistrationFromDate,
          zoneId,
        ),
      `refereeRegistrationToDate=` +
        this.createDateParameterForDays(
          conditions.refereeRegistrationToDate,
          zoneId,
          1,
        ),
    ];

    if (conditions.selectedConversionStatus != conversionStatus.all) {
      if (
        conditions.selectedConversionStatus ==
        conversionStatus.approvedAndPendingForMerchant
      ) {
        parameters.push(`isPendingForMerchantPayment=true`);
      } else if (
        conditions.selectedConversionStatus ==
        conversionStatus.merchantPaymentApproved
      ) {
        parameters.push(`isMerchantPaymentApproved=true`);
      } else {
        parameters.push(
          `conversionStatus=${conditions.selectedConversionStatus}`,
        );
      }
    }

    if (conditions.selectedRefereeType != refereeType.all) {
      parameters.push(`refereeType=${conditions.selectedRefereeType}`);
    }
    return this.apiService.getData(
      `/v1/publishers/me/reports/referee-campaign?${parameters.join(apiParamSeparator)}`,
    );
  }

  getSubIdReport(
    siteId: number,
    conditions: ConversionReportConditions,
    zoneId: string,
  ): Observable<SubIdReport[]> {
    let parameters: string[] = [
      `siteId=${siteId}`,
      `fromDate=` +
        this.createDateParameterForDays(conditions.fromDate, zoneId),
      `toDate=` + this.createDateParameterForDays(conditions.toDate, zoneId),
    ];

    if (
      conditions.selectedSubIdType &&
      conditions.selectedSubIdType !== SUB_ID_TYPE_ALL
    ) {
      parameters.push(`subIdType=${conditions.selectedSubIdType}`);
    }

    parameters.push(`conversionStatus=${conditions.selectedConversionStatus}`);

    if (
      conditions.selectedCampaignId &&
      Number(conditions.selectedCampaignId) > 0
    ) {
      parameters.push(`campaignId=${conditions.selectedCampaignId}`);
    }

    return this.apiService.getData(
      `/v1/publishers/me/reports/sub-id?${parameters.join(apiParamSeparator)}`,
    );
  }

  getConversionSummary(siteId: number): Observable<ConversionSummary> {
    return this.apiService.getData(
      `/v1/publishers/me/reports/conversion-summary?siteId=${siteId}`,
    );
  }

  getDatePeriodsBy(invoiceId: string): Observable<any> {
    return this.apiService.getData(
      `/v1/publishers/me/reports/payment/find-pay-date?invoiceId=${invoiceId}`,
    );
  }

  /**
   * Flattens propertyToFlatten in originalReport. For example:
   *[
   *    {
   *        "conversionId": 123456,
   *        "products": [
   *            {
   *                "id": "someProductId",
   *                "reward": 15,
   *                "productConversionId": 123456
   *            },
   *            {
   *                "id": "someOtherProductId",
   *                "reward": 150,
   *                "productConversionId": 654321
   *            }
   *        ]
   *    }
   *]
   *
   * Will become
   *
   *[
   *    {
   *        "conversionId": 123456,
   *        "id": "someProductId",
   *        "reward": 15,
   *        "productConversionId": 123456
   *    },
   *    {
   *        "conversionId": 123456,
   *        "id": "someOtherProductId",
   *        "reward": 150,
   *        "productConversionId": 654321
   *    }
   *]
   * @param {Object} originalReport - an Object has structure like example above
   * @param {string} propertyToFlatten - should be key of un-flattened element, this exp case it should be "products"
   * @returns {any[]} every element of Object propertyToFlatten will be attached with originalReport element to make a new record, then return a set of these records
   */
  flattenPropertyOfReport(
    originalReport: { [index: number]: Object },
    propertyToFlatten: string,
  ): { [index: number]: Object } {
    let reportWithFlattenedProperty: { [index: number]: Object } = {};
    let currentIndex: number = 0;
    for (let originalReportIndex in originalReport) {
      let originalReportItem: Object = originalReport[originalReportIndex];
      let originalPropertyToFlatten: Object =
        originalReportItem[propertyToFlatten];
      reportWithFlattenedProperty[currentIndex] = {};
      if (
        originalPropertyToFlatten &&
        Object.keys(originalPropertyToFlatten).length > 0
      ) {
        for (let recordIndex in originalPropertyToFlatten) {
          reportWithFlattenedProperty[currentIndex++] =
            this.getFlattenedProperties(
              originalPropertyToFlatten[recordIndex],
              originalReportItem,
              propertyToFlatten,
            );
        }
      } else {
        originalReportItem[
          exportConversionHeaderKeys[
            exportConversionHeaderKeys.productConversionId
          ]
        ] =
          originalReportItem[
            exportConversionHeaderKeys[exportConversionHeaderKeys.conversionId]
          ];
        reportWithFlattenedProperty[currentIndex++] = originalReportItem;
      }
    }
    return reportWithFlattenedProperty;
  }

  /**
   * Get all properties from  originalPropertyToFlatten and all properties from originalReportItem except originalPropertyToFlattenRecord
   * @param {Object} originalPropertyToFlattenRecord - 1 record of un-flattened data;
   * @param {Object} originalReportItem - 1 record of Report data
   * @param {string} propertyToFlatten - un-flattened property name
   * @return {Object} - return a flattened record
   */
  getFlattenedProperties(
    originalPropertyToFlatten: Object,
    originalReportItem: Object,
    propertyToFlatten: string,
  ) {
    let reportItemWithFlattenedProperty = Object.assign({}, originalReportItem);
    delete reportItemWithFlattenedProperty[propertyToFlatten];
    reportItemWithFlattenedProperty = Object.assign(
      reportItemWithFlattenedProperty,
      originalPropertyToFlatten,
    );
    if (
      propertyToFlatten ==
      exportConversionHeaderKeys[exportConversionHeaderKeys.products]
    ) {
      reportItemWithFlattenedProperty[
        exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice]
      ] =
        originalPropertyToFlatten[
          exportConversionHeaderKeys[exportConversionHeaderKeys.unitPrice]
        ] *
        originalPropertyToFlatten[
          exportConversionHeaderKeys[exportConversionHeaderKeys.quantity]
        ];
    }
    return reportItemWithFlattenedProperty;
  }

  /**
   * Use toFixed function to round number
   * @param {({[index: number]: Object } | any[][])} report
   * @param {number} fractionalDigitCount - the number of number want to round
   */
  roundNumericReportData(
    report: { [index: number]: Object } | any[][],
    fractionalDigitCount: number,
  ) {
    for (let index1 in report) {
      for (let index2 in report[index1]) {
        report[index1][index2] =
          typeof report[index1][index2] === "number" &&
          !Number.isInteger(report[index1][index2])
            ? report[index1][index2].toFixed(fractionalDigitCount)
            : report[index1][index2];
      }
    }
  }

  /**
   * Add headers to Export Data and base on headers to get suitable data;
   * @param rawReport
   * @param exportHeader
   * @returns {string[][]}
   */
  addHeadersToExportData(
    rawReport: { [index: number]: Object },
    exportHeader: string[],
  ): string[][] {
    const localizedExportHeader: string[] = exportHeader.slice();
    this.localizationService.localizeMultiple(localizedExportHeader);
    return [].concat([localizedExportHeader]).concat(
      Object.keys(rawReport).map((key) => {
        const datum = rawReport[key];
        exportHeader.forEach((headerKey) => {
          datum[headerKey] = datum[headerKey] != null ? datum[headerKey] : "--";
        });
        return datum;
      }),
    );
  }

  /**
   * Returns date parameter for day.
   * @param {string} date - the raw date.
   * @param {string} zoneId of publisher's country.
   * @param {number} numberOfDays - number of days need to be added.
   * @return encoded date with timezone
   */
  createDateParameterForDays(
    date: string | any,
    zoneId: string,
    numberOfDays: number = 0,
  ) {
    const dateTime = this.momentService.addDaysWithTimezone(
      date,
      zoneId,
      numberOfDays,
    );
    return this.encodeURIComponent(dateTime.format());
  }

  /**
   * Returns date for day.
   * @param {string} date - the raw date.
   * @param {string} zoneId of publisher's country.
   * @param {number} numberOfDays - number of days need to be added.
   * @return date with timezone
   */
  createDateForDays(date: string, zoneId: string, numberOfDays: number = 0) {
    const dateTime = this.momentService
      .addDaysWithTimezone(date, zoneId, numberOfDays)
      .format();
    const lastIndexOfColon = dateTime.lastIndexOf(":");
    return dateTime
      .substring(0, lastIndexOfColon)
      .concat(dateTime.substring(lastIndexOfColon + 1));
  }

  /**
   * Returns date parameter for month.
   * @param {string} date - the raw date.
   * @param {string} zoneId of publisher's country.
   * @param {number} numberOfMonths - number of months need to be added.
   * @return encoded date with timezone
   */
  createDateParameterForMonths(
    date: string,
    zoneId: string,
    numberOfMonths: number = 0,
  ) {
    const dateTime = this.momentService.addMonthsWithTimezone(
      date,
      zoneId,
      numberOfMonths,
    );
    return this.encodeURIComponent(dateTime.format());
  }

  /**
   * Returns encoded string.
   * @param {string} str - the string to encode
   * @return encoded string
   */
  encodeURIComponent(str: string) {
    return encodeURIComponent(str).replace(/[- _.!~*'()]/g, function (c) {
      return "%" + c.charCodeAt(0).toString(16);
    });
  }

  public triggerCampaignSummaryPage() {
    this.triggerCampaignSummary.next(true);
  }

  public onTriggerCampaignSummary() {
    return this.triggerCampaignSummary.asObservable();
  }

  /**
   * Check error message for conversion limit keywords
   * @param errorMessage The error message to check
   * @returns boolean indicating if it's a conversion limit error
   */
  public checkErrorMessage(errorMessage: string): boolean {
    const hasConversionKeyword = errorMessage.includes("conversion");
    const hasCountKeyword = errorMessage.includes("count");
    const hasExceedsKeyword = errorMessage.includes("exceeds");
    const hasLimitKeyword =
      errorMessage.includes("limit") || errorMessage.includes("maximum");

    if (
      hasConversionKeyword &&
      hasCountKeyword &&
      hasExceedsKeyword &&
      hasLimitKeyword
    ) {
      return true;
    }
    return false;
  }

  /**
   * Process Blob error content asynchronously and determine error type (Observable version)
   * @param errorBlob The Blob error content
   * @returns Observable<boolean> indicating if it's a conversion limit error
   */
  public processBlobErrorObservable(errorBlob: Blob): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      try {
        const reader = new FileReader();

        reader.onload = (event: any) => {
          const errorText = event.target.result;

          let errorData: any;
          try {
            errorData = JSON.parse(errorText);
          } catch (parseError) {
            const errorMessage = errorText.toLowerCase();
            const isLimitError = this.checkErrorMessage(errorMessage);
            observer.next(isLimitError);
            observer.complete();
            return;
          }

          if (
            errorData.errorMessage &&
            typeof errorData.errorMessage === "string"
          ) {
            const errorMessage = errorData.errorMessage.toLowerCase();
            const isLimitError = this.checkErrorMessage(errorMessage);
            observer.next(isLimitError);
          } else {
            observer.next(false);
          }
          observer.complete();
        };

        reader.onerror = () => {
          observer.next(false);
          observer.complete();
        };

        reader.readAsText(errorBlob);
      } catch (error) {
        observer.next(false);
        observer.complete();
      }
    });
  }

  /**
   * Process Blob error content asynchronously and determine error type (Legacy callback version)
   * @param errorBlob The Blob error content
   * @param callback Callback function to handle the result (isConversionLimitError: boolean)
   */
  public processBlobError(
    errorBlob: Blob,
    callback: (isConversionLimitError: boolean) => void,
  ): void {
    try {
      const reader = new FileReader();

      reader.onload = (event: any) => {
        const errorText = event.target.result;

        let errorData: any;
        try {
          errorData = JSON.parse(errorText);
        } catch (parseError) {
          const errorMessage = errorText.toLowerCase();
          const isLimitError = this.checkErrorMessage(errorMessage);
          callback(isLimitError);
          return;
        }

        if (
          errorData.errorMessage &&
          typeof errorData.errorMessage === "string"
        ) {
          const errorMessage = errorData.errorMessage.toLowerCase();
          const isLimitError = this.checkErrorMessage(errorMessage);
          callback(isLimitError);
        } else {
          callback(false);
        }
      };

      reader.onerror = () => {
        callback(false);
      };

      reader.readAsText(errorBlob);
    } catch (error) {
      callback(false);
    }
  }

  /**
   * Handle export error detection for conversion limit errors (Observable version)
   * @param error The error object to check
   * @returns Observable<boolean> indicating if it's a conversion limit error
   */
  public handleExportErrorDetectionObservable(error: any): Observable<boolean> {
    if (error.status === 400) {
      if (error.error && error.error instanceof Blob) {
        return this.processBlobErrorObservable(error.error);
      } else if (error.errorMessage && typeof error.errorMessage === "string") {
        const errorMessage = error.errorMessage.toLowerCase();
        return of(this.checkErrorMessage(errorMessage));
      } else if (error.error && typeof error.error === "string") {
        const errorMessage = error.error.toLowerCase();
        return of(this.checkErrorMessage(errorMessage));
      }
    }

    return of(false);
  }

  /**
   * Handle export error detection for conversion limit errors (Legacy callback version)
   * @param error The error object to check
   * @param callback Callback function to handle the result (isConversionLimitError: boolean)
   */
  public handleExportErrorDetection(
    error: any,
    callback: (isConversionLimitError: boolean) => void,
  ): void {
    this.handleExportErrorDetectionObservable(error).subscribe(callback);
  }
}
