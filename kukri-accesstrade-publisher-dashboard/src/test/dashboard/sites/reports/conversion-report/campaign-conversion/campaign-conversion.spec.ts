import {
    inject,
    TestBed
} from "@angular/core/testing";
import { MatDialog } from "@angular/material";
import {
    ActivatedRoute,
    Router
} from "@angular/router";
import {
    ConversionReport,
    CountryService,
    ReportService,
    SiteService
} from "src/app";
import { CampaignConversionComponent } from "src/app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component";

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    getConversionSummary() {
    }

    getConversionProducts() {
    }

    requestConversionReportForAsyncExport() {
    }
}

class MockCountryService {
    isPendingFormerchantPayment() { }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockRouter {
    navigate(): void { };
}

class MockActivatedRoute {
    navigate(): void { }
}

class MockDialog {
    open(): void { };
}
describe('Test CampaignConversionComponent: ', () => {
    let underTest: CampaignConversionComponent;
    let mockReportService: MockReportService = new MockReportService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    let mockDialog = new MockDialog();
    let mockActivateRoute = new MockActivatedRoute();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ActivatedRoute, useValue: mockActivateRoute },
                { provide: Router, useValue: mockRouter },
                { provide: MatDialog, useValue: mockDialog },
            ]
        });
    });

    beforeEach(inject([SiteService, ReportService, MatDialog, ActivatedRoute, Router],
        (
            siteService: SiteService,
            reportService: ReportService,
            dialog: MatDialog,
            activatedRoute: ActivatedRoute,
            router: Router
        ) => {
            underTest = new CampaignConversionComponent(
                activatedRoute,
                reportService,
                siteService,
                dialog,
                router);
        }));


        
    function createConversion(reward: number): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
});