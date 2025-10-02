import { inject, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SaveFilterModalComponent, SaveFilterModalData } from '../../../../app/shared/components/save-filter-modal/save-filter-modal.component';
import { FilterTab } from '../../../../app/shared/components/filter-tabs/filter-tabs.component';

class MockDialogRef {
    close = jasmine.createSpy('close');
}

describe('SaveFilterModalComponent Test', () => {
    let underTest: SaveFilterModalComponent;
    let mockDialogRef: MockDialogRef;
    let mockData: SaveFilterModalData;
    let mockOnSave: jasmine.Spy;

    beforeEach(() => {
        mockDialogRef = new MockDialogRef();
        mockOnSave = jasmine.createSpy('onSave').and.returnValue(Promise.resolve());
        mockData = {
            selectedFilters: [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'City', key: 'city', selected: true }
            ],
            onSave: mockOnSave
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: MatDialogRef, useValue: mockDialogRef },
                { provide: MAT_DIALOG_DATA, useValue: mockData }
            ]
        });
    });

    beforeEach(inject([
        MatDialogRef,
        MAT_DIALOG_DATA
    ], (
        dialogRef: MatDialogRef<SaveFilterModalComponent>,
        data: SaveFilterModalData
    ) => {
        underTest = new SaveFilterModalComponent(data, dialogRef);
    }));

    afterEach(() => {
        if (underTest) {
            underTest.isLoading = false;
            underTest.error = null;
        }
        
        if (mockOnSave) {
            mockOnSave.calls.reset();
        }
        if (mockDialogRef.close) {
            mockDialogRef.close.calls.reset();
        }
        
        jasmine.getEnv().currentSpec = null;
    });

    it('SHOULD create component WHEN instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('SHOULD initialize with correct default values WHEN component is created', () => {
        // then
        expect(underTest.isLoading).toBe(false);
        expect(underTest.error).toBeNull();
        expect(underTest.data).toBe(mockData);
    });

    it('Method onClose SHOULD close dialog with false result WHEN called', () => {
        // when
        underTest.onClose();

        // then
        expect(mockDialogRef.close).toHaveBeenCalledWith(false);
    });

    it('Method onSave SHOULD call onSave callback and close dialog with true WHEN successful', async () => {
        // given
        underTest.isLoading = false;

        // when
        await underTest.onSave();

        // then
        expect(mockOnSave).toHaveBeenCalled();
        expect(mockDialogRef.close).toHaveBeenCalledWith(true);
        expect(underTest.isLoading).toBe(false);
        expect(underTest.error).toBeNull();
    });

    it('Method onSave SHOULD set loading state during save operation WHEN called', async () => {
        // given
        underTest.isLoading = false;
        let loadingStateDuringSave = false;
        mockOnSave.and.callFake(async () => {
            loadingStateDuringSave = underTest.isLoading;
            return Promise.resolve();
        });

        // when
        await underTest.onSave();

        // then
        expect(loadingStateDuringSave).toBe(true);
        expect(underTest.isLoading).toBe(false);
    });

    it('Method onSave SHOULD handle save errors gracefully WHEN onSave callback throws error', async () => {
        // given
        const errorMessage = 'Save failed';
        mockOnSave.and.returnValue(Promise.reject(new Error(errorMessage)));
        spyOn(console, 'error').and.stub();

        // when
        await underTest.onSave();

        // then
        expect(underTest.error).toBe('Failed to save filter preferences. Please try again.');
        expect(console.error).toHaveBeenCalledWith('Error saving filter preferences:', jasmine.any(Error));
        expect(mockDialogRef.close).not.toHaveBeenCalled();
        expect(underTest.isLoading).toBe(false);
    });

    it('Method onSave SHOULD not execute when already loading WHEN called while loading', async () => {
        // given
        underTest.isLoading = true;

        // when
        await underTest.onSave();

        // then
        expect(mockOnSave).not.toHaveBeenCalled();
        expect(mockDialogRef.close).not.toHaveBeenCalled();
    });

    it('Method onSave SHOULD clear previous error when starting new save operation WHEN called', async () => {
        // given
        underTest.error = 'Previous error';
        underTest.isLoading = false;

        // when
        await underTest.onSave();

        // then
        expect(underTest.error).toBeNull();
    });

    it('Method selectedFiltersCount SHOULD return correct count WHEN selected filters exist', () => {
        // given
        underTest.data.selectedFilters = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(3);
    });

    it('Method selectedFiltersCount SHOULD return 0 WHEN no selected filters exist', () => {
        // given
        underTest.data.selectedFilters = [];

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(0);
    });

    it('Method selectedFiltersCount SHOULD return 0 WHEN selectedFilters is null', () => {
        // given
        underTest.data.selectedFilters = null;

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(0);
    });

    it('Method selectedFiltersCount SHOULD return 0 WHEN selectedFilters is undefined', () => {
        // given
        underTest.data.selectedFilters = undefined;

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(0);
    });

    it('Method hasSelectedFilters SHOULD return true WHEN selected filters exist', () => {
        // given
        underTest.data.selectedFilters = [
            { name: 'Browser', key: 'browser', selected: true }
        ];

        // when
        const result = underTest.hasSelectedFilters;

        // then
        expect(result).toBe(true);
    });

    it('Method hasSelectedFilters SHOULD return false WHEN no selected filters exist', () => {
        // given
        underTest.data.selectedFilters = [];

        // when
        const result = underTest.hasSelectedFilters;

        // then
        expect(result).toBe(false);
    });

    it('Method hasSelectedFilters SHOULD return false WHEN selectedFilters is null', () => {
        // given
        underTest.data.selectedFilters = null;

        // when
        const result = underTest.hasSelectedFilters;

        // then
        expect(result).toBe(false);
    });

    it('Method hasSelectedFilters SHOULD return false WHEN selectedFilters is undefined', () => {
        // given
        underTest.data.selectedFilters = undefined;

        // when
        const result = underTest.hasSelectedFilters;

        // then
        expect(result).toBe(false);
    });

    it('Method onSave SHOULD handle async onSave callback correctly WHEN callback is async', async () => {
        // given
        let resolvePromise: () => void;
        const asyncPromise = new Promise<void>((resolve) => {
            resolvePromise = resolve;
        });
        mockOnSave.and.returnValue(asyncPromise);
        underTest.isLoading = false;

        // when
        const savePromise = underTest.onSave();
        
        // Verify loading state is set
        expect(underTest.isLoading).toBe(true);
        
        // Resolve the async callback
        resolvePromise!();
        await savePromise;

        // then
        expect(mockOnSave).toHaveBeenCalled();
        expect(mockDialogRef.close).toHaveBeenCalledWith(true);
        expect(underTest.isLoading).toBe(false);
    });

    it('Method onSave SHOULD handle multiple rapid calls correctly WHEN called multiple times', async () => {
        // given
        underTest.isLoading = false;
        let callCount = 0;
        mockOnSave.and.callFake(async () => {
            callCount++;
            return Promise.resolve();
        });

        // when
        const promise1 = underTest.onSave();
        const promise2 = underTest.onSave();
        const promise3 = underTest.onSave();

        await Promise.all([promise1, promise2, promise3]);

        // then
        expect(callCount).toBe(1); // Only first call should execute
        expect(mockDialogRef.close).toHaveBeenCalledTimes(1);
    });

    it('Method onSave SHOULD reset loading state even when error occurs WHEN onSave throws error', async () => {
        // given
        underTest.isLoading = false;
        mockOnSave.and.returnValue(Promise.reject(new Error('Test error')));
        spyOn(console, 'error').and.stub();

        // when
        await underTest.onSave();

        // then
        expect(underTest.isLoading).toBe(false);
        expect(underTest.error).toBe('Failed to save filter preferences. Please try again.');
    });
});