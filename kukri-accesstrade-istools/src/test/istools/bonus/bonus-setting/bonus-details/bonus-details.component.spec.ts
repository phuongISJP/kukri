import {inject, TestBed} from "@angular/core/testing";
import {BonusDetailsComponent, BonusService} from "../../../../../app";
import {MatDialogRef} from "@angular/material/dialog";
import {Router} from "@angular/router";

class MockBonusService {
}

describe('BonusDetailsComponent Test', () => {
    let underTest: BonusDetailsComponent;
    const mockBonusService = new MockBonusService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: BonusService, useValue: mockBonusService},
            ]
        });
    });

    beforeEach(inject([BonusService],
        (dialogRef: MatDialogRef<BonusDetailsComponent>,
         bonusService: BonusService,
         router: Router,
         data: any
        ) => {
            underTest = new BonusDetailsComponent(dialogRef, bonusService, router, data);
        }));
});
