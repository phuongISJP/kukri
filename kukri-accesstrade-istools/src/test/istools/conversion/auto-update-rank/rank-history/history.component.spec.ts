import {inject, TestBed} from '@angular/core/testing';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {
    RankHistoryComponent
} from '../../../../../app/istools/conversion/auto-update-rank/rank-history/rank-history.component';
import {ConversionRankHistories} from '../../../../../app';

class MockDialogRef {
    close(params: any) {}
}
describe('HistoryComponent Test', () => {
    let underTest: RankHistoryComponent;
    const mockDialogRef = new MockDialogRef();
    const mockData: ConversionRankHistories = { };
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: MatDialogRef, useValue: mockDialogRef },
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: ConversionRankHistories, useValue: mockData }]
        });
    });

    beforeEach(inject([MatDialogRef, ConversionRankHistories],
        (
            dialogRef: MatDialogRef<RankHistoryComponent>,
            data: ConversionRankHistories
        ) => {
            underTest = new RankHistoryComponent(
                dialogRef,
                data
            );
        }));

    it('Method close SHOULD close history popup WHEN called', () => {
        // given
        spyOn(mockDialogRef, 'close').and.stub();

        // when
        underTest.close();

        // then
        expect(mockDialogRef.close).toHaveBeenCalledWith(false);
    });

});
