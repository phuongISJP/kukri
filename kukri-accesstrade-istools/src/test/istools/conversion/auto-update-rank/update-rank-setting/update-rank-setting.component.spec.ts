import {inject, TestBed} from "@angular/core/testing";
import {Observable, of} from "rxjs";
import {FormBuilder} from "@angular/forms";
import {MatDialogRef} from "@angular/material/dialog";
import {
    UpdateRankSettingComponent
} from "../../../../../app/istools/conversion/auto-update-rank/update-rank-setting/update-rank-setting.component";
import {LocalizationService} from "../../../../../app";
import {Router} from "@angular/router";

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of("");
    }
}

class MockRouter {
    navigate(): void { }
}

describe('UpdateRankSettingComponent Test', () => {
    let underTest: UpdateRankSettingComponent;
    const mockLocalizationService = new MockLocalizationService();
    const mockRouter =  new MockRouter()

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: Router, useValue: mockRouter}
            ]
        });
    });

    beforeEach(inject([LocalizationService],
        (
            dialogRef : MatDialogRef<any>,
            localizationService : LocalizationService,
            formBuilder : FormBuilder,
            router : Router
        ) => {
            underTest = new UpdateRankSettingComponent(
                dialogRef,
                localizationService,
                formBuilder,
                router
            );
        }));

});