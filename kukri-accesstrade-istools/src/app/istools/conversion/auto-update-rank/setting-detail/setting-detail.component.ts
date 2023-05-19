import {Component, OnInit} from "@angular/core";
import {
    conversionUpdateRankSettingTableHeader,
    EXCLUDE_PUBLISHER_IDS_PATH,
    TARGET_PUBLISHER_IDS_PATH
} from "../../../../shared";
import {MatDialogRef} from "@angular/material/dialog";
import {Router} from "@angular/router";

@Component({
    selector: "app-setting-detail",
    templateUrl: "./setting-detail.component.html",
    styleUrls: ["./setting-detail.component.scss"],
})
export class SettingDetailComponent implements OnInit {
    rankSettingDetail = {
        campaignName: "Campaign 1",
        campaignId: "1",
        fromDate: "2021-01-01",
        toDate: "2021-01-31",
        conversionStatus: "Approved",
        targetPublisherIds: [1, 2, 3],
        calculationType: "Number of conversions",
        excludePublisherIds: [4, 5, 6],
        resultId: 112,
        productId: 'good',
        status: 'Active',
        customerType: 'New',
        categoryId: '1',
    }
    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
    ]

    ACTIVE = 'Active';

    constructor(
        private dialogRef: MatDialogRef<SettingDetailComponent>,
        private router: Router,
    ) {
    }

    ngOnInit(): void {

    }


    closePopup() {
        this.dialogRef.close(false);
    }

    handleSave() {

    }

    calculate() {

    }

    navigation(path: string) {
        const url = this.router.serializeUrl(
            this.router.createUrlTree([`istools/conversion/auto-update-rank/${path}/${this.rankSettingDetail.campaignId}`])
        );
        window.open('#' + url, '_blank');
    }

    protected readonly EXCLUDE_PUBLISHER_IDS_PATH = EXCLUDE_PUBLISHER_IDS_PATH;
    protected readonly TARGET_PUBLISHER_IDS_PATH = TARGET_PUBLISHER_IDS_PATH;
}
