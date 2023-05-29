import {inject, TestBed} from "@angular/core/testing";
import {MatDialogRef} from "@angular/material/dialog";
import {
    SettingDetailComponent
} from "../../../../../app/istools/conversion/auto-update-rank/setting-detail/setting-detail.component";
import {Router} from "@angular/router";

describe('SettingDetailComponent Test', () => {
    let underTest: SettingDetailComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [

            ]
        });
    });

    beforeEach(inject([],
        (
            dialogRef: MatDialogRef<any>,
            router: Router
        ) => {
            underTest = new SettingDetailComponent(
                dialogRef,
                router
            );
        }));

});