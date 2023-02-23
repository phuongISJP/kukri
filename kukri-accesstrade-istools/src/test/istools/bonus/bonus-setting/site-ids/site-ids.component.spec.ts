import {inject, TestBed} from "@angular/core/testing";
import {BonusService, SiteIdsComponent} from "../../../../../app";

class MockBonusService {
}

describe('SiteIdsComponent Test', () => {
    let underTest: SiteIdsComponent;
    const mockBonusService = new MockBonusService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: BonusService, useValue: mockBonusService},
            ]
        });
    });

    beforeEach(inject([BonusService],
        (bonusService: BonusService,
        ) => {
            underTest = new SiteIdsComponent(bonusService);
        }));
});
