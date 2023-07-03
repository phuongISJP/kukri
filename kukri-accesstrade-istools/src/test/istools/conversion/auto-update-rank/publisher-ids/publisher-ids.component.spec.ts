import {inject, TestBed} from "@angular/core/testing";
import {MatDialogRef} from "@angular/material/dialog";
import {
    SettingDetailComponent
} from "../../../../../app/istools/conversion/auto-update-rank/setting-detail/setting-detail.component";
import {Router} from "@angular/router";
import {AutoUpdateConversionRankSettingDetails, ConversionRankHistories, MomentService} from "../../../../../app";

class MockMomentService {
    getEndDateOfMonthByGivenDate(targetMonth: string): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }
}
describe('SettingDetailComponent Test', () => {
    let underTest: SettingDetailComponent;
    const mockMomentService = new MockMomentService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: MomentService, useValue: mockMomentService},
            ]
        });
    });

    beforeEach(inject([MomentService],
        (
            momentService: MomentService,
            dialogRef: MatDialogRef<any>,
            router: Router,
            rankSettingDetail: AutoUpdateConversionRankSettingDetails
        ) => {
            underTest = new SettingDetailComponent(
                dialogRef,
                router,
                momentService,
                rankSettingDetail
            );
        }));
});