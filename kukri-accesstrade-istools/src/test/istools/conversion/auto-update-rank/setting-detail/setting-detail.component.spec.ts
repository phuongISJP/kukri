import {inject, TestBed} from '@angular/core/testing';
import {MatDialogRef} from '@angular/material/dialog';
import {
    SettingDetailComponent
} from '../../../../../app/istools/conversion/auto-update-rank/setting-detail/setting-detail.component';
import {Router} from '@angular/router';
import {AutoUpdateConversionRankSettingDetails, calculationType, ConversionRank, MomentService, RankSetting} from '../../../../../app';
import {of} from 'rxjs';

class MockMomentService {
    getEndDateOfMonthByGivenDate(targetMonth: string): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }
    formatDate() {return ''; }
}
const mockRankSettingDetail: AutoUpdateConversionRankSettingDetails= {
    id: '64a122cc27e872108833fe93',
    fromDate: '2020-01-01',
    toDate: '2020-01-31',
    calculationType: 'Test',
    rankSettings: [new RankSetting(3, 6, 9)],
    campaignIds: [30, 33],
    resultIds: [3, 9],
    conversionStatuses: ['Pending', 'Approved']
};
describe('SettingDetailComponent Test', () => {
    let underTest: SettingDetailComponent;
    const mockMomentService = new MockMomentService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: MomentService, useValue: mockMomentService},
            ]
        });
    });

    beforeEach(inject([MomentService],
        (
            momentService: MomentService,
            dialogRef: MatDialogRef<any>,
            router: Router,
            rankSettingDetail: AutoUpdateConversionRankSettingDetails,
        ) => {
            underTest = new SettingDetailComponent(
                dialogRef,
                router,
                momentService,
                rankSettingDetail
            );
            underTest.rankSettingDetail = mockRankSettingDetail;
        }));

    it('Method campaignIds SHOULD return campaign ids separated by comma WHEN rankSettingDetail is defined and clickedCampaign is null', () => {
        // given
        const expected = '30, 33';
        underTest.rankSettingDetail.clickedCampaign = null;

        // when
        const actual = underTest.campaignIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method campaignIds SHOULD return clickedCampaign WHEN clickedCampaign is defined', () => {
        // given
        const expected = 39;
        underTest.rankSettingDetail.clickedCampaign = 39;

        // when
        const actual = underTest.campaignIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method resultIds SHOULD return result ids separated by comma WHEN rankSettingDetail is defined', () => {
        // given
        const expected = '3, 9';

        // when
        const actual = underTest.resultIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method conversionStatus SHOULD return conversion status separated by comma WHEN rankSettingDetail is defined', () => {
        // given
        const expected = 'Pending, Approved';

        // when
        const actual = underTest.conversionStatus;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method fromDate SHOULD return correct format WHEN called', () => {
        // given
        spyOn(mockMomentService, 'formatDate').and.returnValue('2023-06-30');
        const expected = '2023-06-30';

        // when
        const actual = underTest.fromDate;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method toDate SHOULD return correct format WHEN called', () => {
        // given
        spyOn(mockMomentService, 'formatDate').and.returnValue('2023-06-30');
        const expected = '2023-06-30';

        // when
        const actual = underTest.toDate;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method status SHOULD return active status WHEN called', () => {
        // given
        underTest.rankSettingDetail.status = 1;
        const expected = 'Active';

        // when
        const actual = underTest.status;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method status SHOULD return deactive status WHEN called', () => {
        // given
        underTest.rankSettingDetail.status = 0;
        const expected = 'Deactive';

        // when
        const actual = underTest.status;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Number of conversions type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.NUMBER_OF_CONVERSIONS;
        const expected = 'Number of conversions';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Total commission type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.TOTAL_COMMISSION;
        const expected = 'Total commission';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Total commission type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.PUBLISHER_COMMISSION;
        const expected = 'Publisher commission';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method targetPublisherIds SHOULD return hyphen symbol WHEN targetPublisherIds is null', () => {
        // given
        const expected = '-';
        underTest.rankSettingDetail.targetPublisherIds = null;
        // when
        const actual = underTest.targetPublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method targetPublisherIds SHOULD return correct format WHEN targetPublisherIds is not null', () => {
        // given
        const expected = '2 entries';
        underTest.rankSettingDetail.targetPublisherIds = [1, 2];

        // when
        const actual = underTest.targetPublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method excludePublisherIds SHOULD return hyphen symbol WHEN excludePublisherIds is null', () => {
        // given
        const expected = '-';
        underTest.rankSettingDetail.excludePublisherIds = undefined;
        // when
        const actual = underTest.excludePublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method excludePublisherIds SHOULD return correct format WHEN excludePublisherIds is not null', () => {
        // given
        const expected = '2 entries';
        underTest.rankSettingDetail.excludePublisherIds = [1, 2];

        // when
        const actual = underTest.excludePublisherIds;

        // then
        expect(actual).toEqual(expected);
    });
});
