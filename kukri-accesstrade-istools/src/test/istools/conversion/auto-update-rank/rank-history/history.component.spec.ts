import {inject, TestBed} from '@angular/core/testing';
import {MatDialogRef} from '@angular/material/dialog';
import {
    RankHistoryComponent
} from '../../../../../app/istools/conversion/auto-update-rank/rank-history/rank-history.component';
import {ConversionRankHistories} from '../../../../../app';

describe('HistoryComponent Test', () => {
    let underTest: RankHistoryComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: []
        });
    });

    beforeEach(inject([],
        (
            dialogRef: MatDialogRef<any>,
            data: ConversionRankHistories
        ) => {
            underTest = new RankHistoryComponent(
                dialogRef,
                data
            );
        }));

});
