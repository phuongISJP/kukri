import { TestBed, inject } from "@angular/core/testing";
import { Observable } from 'rxjs';
import {
    ApiService,
    LocalStorageService,
    MomentService,
    PaymentsService
} from "../../../../app";
import { Assert } from "../../../assert";
import * as moment from "moment";

export class MockApiService {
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

    it( "Method downloadInvoice SHOULD return correct response WHEN target date size is greater than one", () => {
        // given
        const targetDates: string[] = ['2019-10-05', '2019-11-12'];
        const zipFileName = 'createZipFileName';
        spyOn( underTest, 'createZipFileName' ).and.returnValue( zipFileName );
        spyOn( underTest, 'createExcelFileName' ).and.stub();
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( Observable.of() );

        // when
        const actual = underTest.downloadInvoice( targetDates );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
                '/v1/publishers/me/payment/invoice?targetDates=2019-10-05|2019-11-12',
                zipFileName, zipFileMIMEType);
        expect( underTest.createZipFileName ).toHaveBeenCalled();
        expect( underTest.createExcelFileName ).not.toHaveBeenCalled();
    });

    it( "Method downloadInvoice SHOULD return correct response WHEN target date size is one", () => {
        // given
        const targetDates: string[] = ['2019-11-12'];
        const excelFileName = 'excelFileName';
        spyOn( underTest, 'createZipFileName' ).and.stub();
        spyOn( underTest, 'createExcelFileName' ).and.returnValue( excelFileName );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( Observable.of() );

        // when
        const actual = underTest.downloadInvoice( targetDates );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
                '/v1/publishers/me/payment/invoice?targetDates=2019-11-12',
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
        const targetMonth = "2019-11";
        spyOn( mockMomentService, 'getStartDateOfMonth' ).and.returnValue( '20191101' );
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue( now );
        spyOn( mockMomentService, 'formatMonth' ).and.returnValue( '201911' );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( accountId );

        // when
        const actual = underTest.createExcelFileName( targetMonth );

        // then
        Assert.assertSame( 'Invoice_Receipt_201911_publisher_12345.xls', actual );
    });
});
