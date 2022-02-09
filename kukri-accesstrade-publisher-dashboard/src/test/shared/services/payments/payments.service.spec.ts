import { TestBed, inject } from "@angular/core/testing";
import { Observable } from 'rxjs';
import {
    ApiService,
    LocalStorageService,
    MomentService,
    PaymentsService,
    PaymentSummary,
    CampaignConversionsPending,
    CampaignReward
} from "../../../../app";
import { Assert } from "../../../assert";
import * as moment from "moment";
import { InvoiceDetail } from "src/app/shared/models/payments/invoice-detail.model";
import { CampaignRewardDetail } from "src/app/shared/models/payments/campaign-reward-detail.model";
import { PaymentProcessType } from "src/app/shared/models/payments/payment-process.model";

export class MockApiService {
    getData( path:string ): Observable<any> {
        return null;
    }

    getBinaryFileData( path: string, fileName: string, fileType: string ): Observable<any> {
        return null;
    }
}

export class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    }
}

export class MockMomentService {
    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }
    formatMonth( momentDate: any, monthFormat: string ): string {
        return null;
    }
    getDateTimeWithTimezone( zoneId: string ): moment.Moment {
        return null;
    }
    getMomentDate( date: string ): any {
        return null;
    }
    getStartDateOfMonth( month: string ): string {
        return null;
    }
}

describe( "PaymentsService Test", () => {
    let underTest: PaymentsService;
    const mockApiService = new MockApiService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockMomentService = new MockMomentService();

    const now: moment.Moment = moment( "2019-11-08T11:22:33" );
    const zoneId: string = "Asia/Ho_Chi_Minh";

    const excelFileMIMEType :string = 'application/vnd.ms-excel';
    const zipFileMIMEType :string = 'application/zip';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [PaymentsService,
                        { provide: ApiService, useValue: mockApiService },
                        { provide: LocalStorageService, useValue: mockLocalStorageService },
                        { provide: MomentService, useValue: mockMomentService } ]
        });
    });

    beforeEach(
            inject( [ApiService, LocalStorageService, MomentService],
                    ( apiService: ApiService,
                      localStorageService: LocalStorageService,
                      momentService: MomentService) => {
        underTest = new PaymentsService(apiService, localStorageService, momentService);
    }) );

    it( "Method getPayments SHOULD return correct response WHEN called", () => {
        // given
        const fromMonth: string = '2021-03';
        const toMonth: string = '2021-04';
        const invoiceNumber: string = 'testInvoiceNumber';
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of() );

        // when
        const actual = underTest.getPayments( fromMonth, toMonth, invoiceNumber );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith(
                '/v1/publishers/me/payment?fromMonth=2021-03&toMonth=2021-04&invoiceNumber=testInvoiceNumber');
    });

    it( "Method downloadInvoice SHOULD return correct response WHEN target date size is greater than one", () => {
        // given
        const targetInvoiceNumbers: string[] = ['Invoice1', 'Invoice2'];
        const zipFileName = 'createZipFileName';
        spyOn( underTest, 'createZipFileName' ).and.returnValue( zipFileName );
        spyOn( underTest, 'createExcelFileName' ).and.stub();
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( Observable.of() );

        // when
        const actual = underTest.downloadInvoice( targetInvoiceNumbers );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
                '/v1/publishers/me/payment/invoice?targetInvoiceNumbers=Invoice1|Invoice2',
                zipFileName, zipFileMIMEType);
        expect( underTest.createZipFileName ).toHaveBeenCalled();
        expect( underTest.createExcelFileName ).not.toHaveBeenCalled();
    });

    it( "Method downloadInvoice SHOULD return correct response WHEN target date size is one", () => {
        // given
        const targetInvoiceNumbers: string[] = ['Invoice1'];
        const excelFileName = 'excelFileName';
        spyOn( underTest, 'createZipFileName' ).and.stub();
        spyOn( underTest, 'createExcelFileName' ).and.returnValue( excelFileName );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( Observable.of() );

        // when
        const actual = underTest.downloadInvoice( targetInvoiceNumbers );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
                '/v1/publishers/me/payment/invoice?targetInvoiceNumbers=Invoice1',
                excelFileName, excelFileMIMEType);
        expect( underTest.createExcelFileName ).toHaveBeenCalled();
        expect( underTest.createZipFileName ).not.toHaveBeenCalled();
    });

    it( "Method createZipFileName SHOULD return correct file name WHEN called", () => {
        // given
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( zoneId );
        spyOn( mockMomentService, 'getDateTimeWithTimezone' ).and.returnValue( now );
        spyOn( mockMomentService, 'formatDate' ).and.returnValue( '20191108112233' );

        // when
        const actual = underTest.createZipFileName();

        // then
        Assert.assertSame( 'Invoice_Receipt_20191108112233.zip', actual );
    });

    it( "Method createExcelFileName SHOULD return correct file name WHEN called", () => {
        // given
        const accountId = "12345";
        const targetMonth = "2019-11-15";
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue( now );
        spyOn( mockMomentService, 'formatDate' ).and.returnValue( '20191115' );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( accountId );

        // when
        const actual = underTest.createExcelFileName( targetMonth );

        // then
        Assert.assertSame( 'Invoice_Receipt_20191115_publisher_12345.xls', actual );
    });

    it( "Method getPaymentSummary SHOULD return correct data WHEN called", () => {
        // given
        let expected: PaymentSummary = new PaymentSummary(100, 100, 200, 300, 400, 500, 600, 700, 800);
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of(expected) );

        // when
        const actual = underTest.getPaymentSummary();

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/payment-summary');
        actual.subscribe(data => {
            expect(data).toBe(expected);
        });
    });

    it( "Method getProcessStageDetails SHOULD return correct data WHEN called", () => {
        // given
        const type = PaymentProcessType.REWARD_PENDING;
        let expected: CampaignConversionsPending = new CampaignConversionsPending(100, [new CampaignReward("test1", 40), new CampaignReward("test2", 60)]);
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of(expected) );

        // when
        const actual = underTest.getProcessStageDetails(type);

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/payment/process-stage-details?type=REWARD_PENDING');
        actual.subscribe(data => {
            expect(data).toBe(expected);
        });
    });

    it( "Method getInvoiceDetail SHOULD return correct data WHEN called", () => {
        // given
        let expected: InvoiceDetail = new InvoiceDetail('invoiceId', 100, [new CampaignRewardDetail("test1", '2020-01', 40), new CampaignRewardDetail("test2", '2020-02', 60)]);
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of(expected) );

        // when
        const actual = underTest.getInvoiceDetail('invoiceId');

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/payment/invoice-detail/invoiceId');
        actual.subscribe(data => {
            expect(data).toBe(expected);
        });
    });
});
