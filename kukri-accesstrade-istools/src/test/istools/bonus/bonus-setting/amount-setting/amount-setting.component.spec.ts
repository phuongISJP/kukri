import {inject, TestBed} from "@angular/core/testing";
import {AmountSettingComponent, BonusService} from "../../../../../app";
import {FormBuilder} from "@angular/forms";

describe('BonusDetailsComponent Test', () => {
    let underTest: AmountSettingComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: []
        });
    });

    beforeEach(inject([BonusService],
        (fb: FormBuilder) => {
            underTest = new AmountSettingComponent(fb);
        }));
});
