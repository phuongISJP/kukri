import {inject, TestBed} from "@angular/core/testing";
import {Observable, of} from "rxjs";
import {FormBuilder} from "@angular/forms";
import {MatDialogRef} from "@angular/material/dialog";
import {
    UpdateRankSettingComponent
} from "../../../../../app/istools/conversion/auto-update-rank/update-rank-setting/update-rank-setting.component";
import {LocalizationService} from "../../../../../app";

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of("");
    }
}

describe('UpdateRankSettingComponent Test', () => {
    let underTest: UpdateRankSettingComponent;
    const mockLocalizationService = new MockLocalizationService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: LocalizationService, useValue: mockLocalizationService},
            ]
        });
    });

    beforeEach(inject([LocalizationService],
        (
            dialogRef : MatDialogRef<any>,
            localizationService : LocalizationService,
            formBuilder : FormBuilder,
        ) => {
            underTest = new UpdateRankSettingComponent(
                dialogRef,
                localizationService,
                formBuilder,
            );
        }));

});