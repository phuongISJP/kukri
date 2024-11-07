import { Item, UpsizedRewardSearchMobileDialogComponent } from '../../../../../../../app';
import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { FormControl, FormGroup } from '@angular/forms';
import { of } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';

class MockMatDialogRef {
    close() {
    }
}

class MockMatDialog {
    open() {

    }
}

class MockChangeDetectorRef {
    detectChanges() {
    }
}

describe( 'UpsizedRewardSearchMobileDialogComponent Test', () => {
    let underTest: UpsizedRewardSearchMobileDialogComponent;
    const mockDialogData = {};
    const mockDialogRef = new MockMatDialogRef();
    const mockDialog = new MockMatDialog();
    const mockChangeDetectorRef = new MockChangeDetectorRef();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
                { provide: MatDialogRef, useValue: mockDialogRef },
                { provide: MatDialog, useValue: mockDialog },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef },
            ]
        } );
    } );
    beforeEach( inject( [
            MAT_DIALOG_DATA,
            MatDialogRef,
            MatDialog,
            ChangeDetectorRef
        ],
        (
            data: any,
            dialogRef: MatDialogRef<any>,
            dialog: MatDialog,
            cdr: ChangeDetectorRef,
        ) => {
            underTest = new UpsizedRewardSearchMobileDialogComponent(
                data, dialogRef, dialog, cdr );
            underTest.upsizedRewardsSearchForm = new FormGroup( {
                campaign: new FormControl( null ),
                period: new FormControl( null ),
            } );
        } ) );

    it( 'Method onOpenSingleItemSearchMobileDialog SHOULD open dialog and update campaign form control on selection', () => {
        // given
        const mockCampaign = new Item( 'Campaign 1', 1 );
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => of( mockCampaign )
        } as any );

        // when
        underTest.onOpenCampaignSelectorMobileDialog();

        // then
        expect( mockDialog.open ).toHaveBeenCalled();
        expect( underTest.campaignFormControl.value ).toBe( 1 );
        expect( underTest.selectedCampaign ).toBe( mockCampaign );
        expect( underTest.upsizedRewardsSearchForm.dirty ).toBeTruthy();
    } );


    it( 'Method onPeriodChanged SHOULD update form controls and mark form as dirty WHEN period is changed', () => {
        // given
        const event = 'This Month';
        underTest.initPeriod = null;
        spyOn( underTest.periodFormControl, 'patchValue' ).and.stub();

        // when
        underTest.onPeriodChanged( event );

        // then
        expect(underTest.initPeriod).toEqual(event);
        expect(underTest.periodFormControl.patchValue).toHaveBeenCalledWith(event);
        expect(underTest.upsizedRewardsSearchForm.dirty).toBeTruthy();
    } );

    it( 'Method onReset SHOULD reset dates to the start and end of the current month', () => {
        // when
        underTest.onReset();

        // then
        expect( underTest.initPeriod ).toBe( 'This Month' );
    } );

    it('onSubmit SHOULD close dialog with selected campaign and initPeriod', () => {
        underTest.selectedCampaign = new Item('Campaign 1', 1);
        underTest.initPeriod = 'thisMonth';
        mockDialogRef.close = jasmine.createSpy('close');

        underTest.onSubmit();

        expect(mockDialogRef.close).toHaveBeenCalledWith({
            selectedCampaign: new Item('Campaign 1', 1),
            initPeriod: 'thisMonth'
        });
    });

    it('onSubmit SHOULD close dialog with undefined values if no campaign and period are selected', () => {
        underTest.selectedCampaign = undefined;
        underTest.initPeriod = undefined;
        mockDialogRef.close = jasmine.createSpy('close');

        underTest.onSubmit();

        expect(mockDialogRef.close).toHaveBeenCalledWith({
            selectedCampaign: undefined,
            initPeriod: undefined
        });
    });

    it( 'Method onClose SHOULD close dialog without any data on close', () => {
        // given
        mockDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.onClose();

        // then
        expect( mockDialogRef.close ).toHaveBeenCalled();
    } );
} );
