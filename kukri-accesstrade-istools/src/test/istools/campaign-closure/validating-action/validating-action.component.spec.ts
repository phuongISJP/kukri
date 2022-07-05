import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import { ValidatingActionComponent } from 'src/app/istools/campaign-closure/validating-action/validating-action.component';
import {
    MomentService,
    CampaignClosure,
    UpsertValidatingCampaignClosure
} from '../../../../app';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';
import { MatDialogRef } from '@angular/material';

class MockMomentService {
    formatDate(date: string): string {
        return '';
    }
    getMonthMonthsBefore(): string {
        return '';
    }
};

class MockMatDialogRef {
    close(parameter: any): void {

    }
}

class MockCampaignClosureService {
    upsertValidating(upsert: UpsertValidatingCampaignClosure): Observable<any> {
        return null;
    }
};


describe( 'ValidatingActionComponent Test', () => {
    let underTest: ValidatingActionComponent;
    const mockMomentService = new MockMomentService();
    const mockCampaignClosureService = new MockCampaignClosureService();
    const mockMatDialogRef = new MockMatDialogRef();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: MomentService, useValue: mockMomentService },
                { provide: CampaignClosureService, useValue: mockCampaignClosureService },
            ]
        } );
    } );

    beforeEach( inject( [MomentService, CampaignClosureService, MatDialogRef],
        ( 
            momentService: MomentService,
            campaignClosureService: CampaignClosureService,
            dialogRef: MatDialogRef<ValidatingActionComponent> ) => {
            underTest = new ValidatingActionComponent( dialogRef, momentService, campaignClosureService );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN called', () => {
       // given
        spyOn(underTest, 'initValueDefault').and.stub();

       // when
       underTest.ngOnInit();

       // then
        expect(underTest.initValueDefault).toHaveBeenCalled();
    } );

    it( 'Method onDateSelected SHOULD set value correctly WHEN called', () => {
        // given
        const endValue = '2022-02-01';
        const expectedClosedTo = '2022-02-28';
        const momentRange = {end: endValue};
        spyOn(mockMomentService, 'formatDate').withArgs(endValue).and.returnValue(expectedClosedTo);

        // when
        underTest.onDateSelected(momentRange);
 
        // then
         expect(expectedClosedTo).toEqual(underTest.closedTo);
     } );

     it( 'Method cancel SHOULD work correctly WHEN called', () => {
        // given
        const parameter = {event:'Cancel'};
        spyOn(mockMatDialogRef, 'close').withArgs(parameter).and.stub();

        // when
        underTest.cancel();
 
        // then
         expect(mockMatDialogRef.close).toHaveBeenCalledWith(parameter);
     } );

     it( 'Method upsertValidating SHOULD set correct data WHEN called', () => {
        // given
        const note = 'note1';
        const closedTo = '2022-07-10';
        const parameter = {event:'Create', campaignId: 62};
        const campaignClosure = new CampaignClosure(100, '2022-07', '2022-07-05 23:59:59', 62, 'Tiki CPS');
        underTest.campaignClosure = campaignClosure;
        underTest.note = note;
        underTest.closedTo = closedTo;
        const upsert = new UpsertValidatingCampaignClosure(100, note, closedTo)
        spyOn(mockCampaignClosureService, 'upsertValidating').withArgs(upsert).and.returnValue(of('200'));
        spyOn(mockMatDialogRef, 'close').withArgs(parameter).and.stub();

        // when
        underTest.upsertValidating();
 
        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.messageClass).toEqual('alert-success');
        expect(underTest.message).toEqual('create a new campaign closure periods successfully.');
        expect(mockMatDialogRef.close).toHaveBeenCalledWith(parameter);
     } );

     it( 'Method upsertValidating SHOULD set correct data WHEN occurred error', () => {
         // given
         const note = 'note1';
         const closedTo = '2022-07-10';
         const campaignClosure = new CampaignClosure(100, '2022-07', '2022-07-05 23:59:59', 62, 'Tiki CPS');
         underTest.campaignClosure = campaignClosure;
         underTest.note = note;
         underTest.closedTo = closedTo;
         const upsert = new UpsertValidatingCampaignClosure(100, note, closedTo)
        spyOn( mockCampaignClosureService, 'upsertValidating' ).withArgs(upsert).and.returnValue(throwError( "" ));
        spyOn(mockMatDialogRef, 'close').and.stub();

        // when
        underTest.upsertValidating();
 
        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.messageClass).toEqual('alert-danger');
        expect(underTest.message).toEqual('Somethings went wrong.');
        expect(mockMatDialogRef.close).not.toHaveBeenCalled();
    } );
} );