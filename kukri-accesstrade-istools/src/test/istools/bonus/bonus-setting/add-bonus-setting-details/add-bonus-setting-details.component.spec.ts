import {inject, TestBed} from "@angular/core/testing";
import {AddBonusSettingDetailsComponent, AlertService, BonusService} from "../../../../../app";
import {MatDialogRef} from "@angular/material/dialog";

describe('BonusDetailsComponent Test', () => {
    let underTest: AddBonusSettingDetailsComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: []
        });
    });

    beforeEach(inject([BonusService],
        (
            dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
            bonusService: BonusService,
            alertService: AlertService,
            data: any
        ) => {
            underTest = new AddBonusSettingDetailsComponent(dialogRef, bonusService, alertService, data);
        }));
});
