import {inject, TestBed} from '@angular/core/testing';
import {TranslateService} from '@ngx-translate/core';
import {Observable, of} from 'rxjs';
import {
    AcceptedUrl,
    AcceptedUrls,
    ADDITIONAL_SUB_ID,
    AdditionalSubId,
    Campaign,
    CustomCreativeLinksComponent,
    CreativeService,
    CustomCreative,
    GoogleChartsService,
    ItemGroup,
    SiteService,
    SubId,
    SubIdGroup,
    LocalizationService,
    CustomCreativeLinksSearchCondition,
    CampaignService,
    DateRangePickerService,
    MomentService,
    ReportService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../../app';
import {Assert} from '../../../assert';
import {
    OriginalCreativeDetails
} from 'src/app/shared/models/campaigns/creatives/original-creative-details.model';
import {DatePipe} from '@angular/common';

class MockCreativeService {
    listCustomCreatives(siteId: number, campaignId: number): Observable<any> {
        return null;
    }

    getCustomCreativeAcceptedUrls(siteId: number, campaignId: number): Observable<any> {
        return null;
    }

    generateCustomCreative(siteId: number, campaignId: number, newCustomCreative: CustomCreative): Observable<any> {
        return null;
    }

    listOriginalCreatives(siteId: number, campaignId: number): Observable<any> {
        return null;
    }
}

class MockMomentService {
    getMoment() {
        return null;
    }

    formatDate(momentDate: any, dateFormat: string): string {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds(siteId: number): Observable<SubIdGroup> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth(): boolean {
        return false;
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return null;
    }
}

class MockTranslateService {
}

class MockDatePipe {
    transform(value: any, format?: string, timezone?: string, locale?: string): string {
        return null;
    }
}

describe('CustomCreativeLinksComponent Test', () => {
    let underTest: CustomCreativeLinksComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockLocalizationService = new MockLocalizationService();
    const mockTranslateService = new MockTranslateService();
    const mockDatePipe = new MockDatePipe();
    const mockMomentService = new MockMomentService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: CreativeService, useValue: mockCreativeService},
                {provide: GoogleChartsService, useValue: mockGoogleChartsService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: SiteService, useValue: mockSiteService},
                {provide: TranslateService, useValue: mockTranslateService},
                {provide: DatePipe, useValue: mockDatePipe},
                {provide: CampaignService},
                {provide: DateRangePickerService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: ReportService},
                {provide: FileService},
                {provide: CountryService},
                {provide: PublisherAccountService}
            ]
        });
    });

    beforeEach(
        inject([CreativeService, GoogleChartsService, LocalizationService, SiteService, TranslateService, DatePipe,
            CampaignService, DateRangePickerService, MomentService, ReportService, FileService, CountryService, PublisherAccountService],
            (creativeService: CreativeService, googleChartsService: GoogleChartsService,
             localizationService: LocalizationService, siteService: SiteService,
             translateService: TranslateService, datePipe: DatePipe,
             campaignService: CampaignService, dateRangePickerService: DateRangePickerService,
             momentService: MomentService, reportService: ReportService, fileService: FileService,
             countryService: CountryService, publisherAccountService: PublisherAccountService) => {
                underTest = new CustomCreativeLinksComponent(
                    creativeService, googleChartsService, localizationService,
                    siteService, translateService, datePipe, campaignService,
                    dateRangePickerService, momentService, reportService, fileService,
                    countryService, publisherAccountService);
            }
        )
    );

    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const landingUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const imageUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const customCreatives: CustomCreative[] = [new CustomCreative()];
        const createdOns = [new Date('2023-03-20 10:06:12'), new Date('2023-04-12 14:01:17')];
        const acceptedUrls: AcceptedUrls = {
            "landingUrls": landingUrls,
            "imageUrls": imageUrls
        };
        const siteId: number = 100;
        const subIdGroups: SubIdGroup = new SubIdGroup();
        underTest.campaignTabAvailable = true;
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(mockCreativeService, 'listCustomCreatives').and.returnValue(Observable.of(customCreatives));
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        spyOn(mockSiteService, 'listSubIds').and.returnValue(Observable.of(subIdGroups));
        spyOn(underTest, 'setDefaultLabelCustomSubIds').and.stub();
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(false);
        const htmlElement: HTMLElement = document.createElement('new-creative');
        spyOn(document, 'getElementById').and.returnValue(htmlElement);
        spyOn(underTest, 'updateOnLanguageChange').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'setRangePicker').and.stub();
        spyOn(underTest, 'getSortedDates').and.returnValue(createdOns);

        // when
        underTest.ngOnInit();

        // then
        Assert.assertSame(underTest.siteId, siteId);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.customCreatives).not.toBeNull();
        expect(underTest.acceptedUrls).not.toBeNull();
        expect(underTest.subIds).not.toBeNull();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockCreativeService.listCustomCreatives).toHaveBeenCalledWith(siteId, underTest.campaignId);
        expect(mockCreativeService.getCustomCreativeAcceptedUrls).toHaveBeenCalledWith(siteId, underTest.campaignId);
        expect(mockSiteService.listSubIds).toHaveBeenCalledWith(siteId);
        expect(underTest.setDefaultLabelCustomSubIds).toHaveBeenCalled();
        expect(underTest.isMobileView).toBeFalsy();
        expect(underTest.updateOnLanguageChange).toHaveBeenCalled();
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.setRangePicker).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD set no list custom creative link and set isLoading false WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        const error = new Error();
        const originalCreative = new OriginalCreativeDetails();
        originalCreative.name = "name";
        originalCreative.landingUrl = "landingUrl";
        const originalCreatives: OriginalCreativeDetails[] = [originalCreative];
        underTest.campaignTabAvailable = false;
        const htmlElement: HTMLElement = document.createElement('new-creative');
        spyOn(document, 'getElementById').and.returnValue(htmlElement);
        spyOn(mockCreativeService, 'listOriginalCreatives').and.returnValue(Observable.of(originalCreatives));
        spyOn(mockCreativeService, 'listCustomCreatives').and.returnValue(Observable.throw(error));
        spyOn(underTest, 'setDefaultLabelCustomSubIds').and.stub();
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.stub();
        spyOn(mockSiteService, 'listSubIds').and.stub();
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(false);
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'setRangePicker').and.stub();
        spyOn(underTest, 'getSortedDates').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.originalCreatives.length).toBe(1);
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockCreativeService.listCustomCreatives).toHaveBeenCalledWith(siteId, underTest.campaignId);
        expect(underTest.isLoading).toBe(false);
        expect(mockCreativeService.getCustomCreativeAcceptedUrls).not.toHaveBeenCalled();
        expect(mockSiteService.listSubIds).not.toHaveBeenCalled();
        expect(underTest.setDefaultLabelCustomSubIds).not.toHaveBeenCalled();
        expect(underTest.initConditions).not.toHaveBeenCalled();
        expect(underTest.setRangePicker).not.toHaveBeenCalled();
    });

    it('Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = true;
        spyOn(underTest, 'createGroup').and.stub();
        spyOn(underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.setGroupedCustomCreatives([], 15, 10);

        // then
        expect(underTest.createGroup).toHaveBeenCalledWith([], 2);
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(10);
    });

    it('Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is false', () => {
        // given
        underTest.isMobileView = false;
        spyOn(underTest, 'createGroup').and.stub();
        spyOn(underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.setGroupedCustomCreatives([], 15, 10);

        // then
        expect(underTest.createGroup).toHaveBeenCalledWith([], 3);
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(15);
    });

    it('Method setDefaultLabelCustomSubIds SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.subIds = [new SubId(), new SubId()];

        // when
        underTest.setDefaultLabelCustomSubIds();

        // then
        expect(underTest.subIds.length).toEqual(2);
        expect(underTest.subIds[0].label).toEqual('Custom Sub ID 1');
        expect(underTest.subIds[1].label).toEqual('Custom Sub ID 2');
    });

    it('Method validatorDefaultField SHOULD return true when creativeValidation is null', () => {
        // given
        const creativeValidation = null;

        // when
        const actual = underTest.validatorDefaultField(creativeValidation);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        underTest.utms = [];
        underTest.targets = [];
        underTest.opts = [];
        const customCreative: CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn(mockCreativeService, 'generateCustomCreative').and.returnValue(Observable.of({
            'isStatusOk': true,
            'data': [customCreative]
        }));
        spyOn(mockCreativeService, 'listCustomCreatives').and.returnValue(Observable.of(customCreatives));
        const setAdditionalSubIdsItemSpyOn = spyOn(underTest, 'setAdditionalSubIdsItem');
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.utms).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.targets).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.opts).and.stub();
        spyOn(underTest, 'setGroupedCustomCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'setRangePicker').and.stub();

        // when
        underTest.generate();

        // then
        expect(underTest.customCreatives).not.toBeNull();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.utms);
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.targets);
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.opts);
        expect(underTest.setGroupedCustomCreatives).toHaveBeenCalled();
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
    });

    it('Method cleanUpSubIdFields SHOULD set default value for utms tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let utms = Array({
                "label": "label1",
                "placeHolder": "placeHolder1",
                "value": "value1"
            },
            {"label": "label2", "placeHolder": "placeHolder2", "value": "value2"});
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.UTMS).and.returnValue(utms);
        underTest.isUtmSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(0);

        // then
        expect(underTest.utms).not.toBeNull();
        expect(underTest.utms[0].value).toEqual('value1');
        expect(underTest.utms[1].value).toEqual('value2');
        expect(underTest.isUtmSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.UTMS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for targets tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let targets = Array({
                "label": "label1",
                "placeHolder": "placeHolder1",
                "value": "value1"
            },
            {"label": "label2", "placeHolder": "placeHolder2", "value": "value2"});
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.TARGETS).and.returnValue(targets);
        underTest.isTargetSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(1);

        // then
        expect(underTest.targets).not.toBeNull();
        expect(underTest.targets[0].value).toEqual('value1');
        expect(underTest.targets[1].value).toEqual('value2');
        expect(underTest.isTargetSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.TARGETS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for opts tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let opts = Array({"label": "label1", "placeHolder": "", "value": "value1"},
            {"label": "label2", "placeHolder": "", "value": "value2"});
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.OPTS).and.returnValue(opts);
        underTest.isOptSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(2);

        // then
        expect(underTest.opts).not.toBeNull();
        expect(underTest.opts[0].value).toEqual('value1');
        expect(underTest.opts[1].value).toEqual('value2');
        expect(underTest.opts[0].placeHolder).toEqual('');
        expect(underTest.opts[1].placeHolder).toEqual('');
        expect(underTest.isOptSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.OPTS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for custom tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        underTest.subIds = Array({"label": "label1", "name": "name1", "value": "value1"},
            {"label": "label2", "name": "name2", "value": "value2"});
        spyOn(underTest, 'setDefaultLabelCustomSubIds').and.stub();
        underTest.isCustomSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(3);

        // then
        expect(underTest.subIds).not.toBeNull();
        expect(underTest.setDefaultLabelCustomSubIds).toHaveBeenCalled();
        expect(underTest.subIds[0].name).toEqual('');
        expect(underTest.subIds[0].value).toEqual('');
        expect(underTest.subIds[1].name).toEqual('');
        expect(underTest.subIds[1].value).toEqual('');
        expect(underTest.isCustomSubIdTabValid).toBeTruthy();
    });

    it('Method setOriginalCreative SHOULD set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is not null', () => {
        // given
        underTest.isCustomCreativeAvailable = false;
        const landingUrl = 'landingUrl';
        underTest.selectedOriginalCreative = new ItemGroup('name', landingUrl);

        // when
        underTest.setOriginalCreative();

        // then
        expect(underTest.newCustomCreative.landingUrl).toBe(landingUrl);
    });

    it('Method setOriginalCreative SHOULD not set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is null', () => {
        // given
        underTest.newCustomCreative.landingUrl = '';
        underTest.isCustomCreativeAvailable = false;
        underTest.selectedOriginalCreative = null;

        // when
        underTest.setOriginalCreative();

        // then
        expect(underTest.newCustomCreative.landingUrl).toEqual('');
    });


    it('Method validatorMaxLengthOfSubId SHOULD return true WHEN the length of input is over 64 character', () => {
        // given
        const expected = true;
        const text = 'Im just only testing';
        spyOn(underTest, 'validatorMaxLengthOfSubId').and.returnValue(expected);

        // when
        const actual = underTest.validatorMaxLengthOfSubId(text);

        // then
        Assert.assertSame(expected, actual);
    });


    it('Method validatorCharacterOfSubId SHOULD return false WHEN the input has the character is allowed by the regex partern ', () => {
        // given
        let input = '{}_++_{}-[]()[]()'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeFalsy();
    });

    it('Method validatorCharacterOfSubId SHOULD return true WHEN the input has the character is not allowed by the regex partern ', () => {
        // given
        let input = 'ký tự không phải english'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method setAdditionalSubIdsItem SHOULD work correctly WHEN called', () => {
        // given
        underTest.newCustomCreative.subIds = [];
        const additionalSubIds: AdditionalSubId[] = Array(
            {"label": "opt1", "placeHolder": "placeHolder1", "value": "value1"},
            {"label": "opt2", "placeHolder": "placeHolder2", "value": ""},
            {"label": "opt3", "placeHolder": "placeHolder3", "value": "value3"});

        // when
        underTest.setAdditionalSubIdsItem(additionalSubIds);

        // then
        expect(underTest.newCustomCreative.subIds.length).toEqual(2);
    });

    it('Method hasDuplicate SHOULD return true WHEN duplicate name exists', () => {
        // given
        underTest.subIds = initSubIds();

        // when 
        underTest.hasDuplicates("name1");

        // then
        expect(underTest.hasDuplicates).toBeTruthy();
    });

    it('Method generateByOriginalCreative SHOULD call generate WHEN called', () => {
        // given
        spyOn(underTest, 'setOriginalCreative').and.stub();
        spyOn(underTest, 'generate').and.stub();

        // when
        underTest.generateByOriginalCreative();

        // then
        expect(underTest.setOriginalCreative).toHaveBeenCalled();
        expect(underTest.generate).toHaveBeenCalled();
    });

    it('Method goToPreviousPage SHOULD set correct values WHEN previous page is available and called', () => {
        // given
        underTest.pageIndex = 2;
        underTest.creativeStartIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame(underTest.pageIndex, 1);
        Assert.assertSame(underTest.creativeEndIndex, 14);
        Assert.assertSame(underTest.creativeStartIndex, 0);
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
    });

    it('Method goToPreviousPage SHOULD notupdate any values WHEN previous page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 0;
        underTest.maximumCreativePerPage = 15;
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame(underTest.pageIndex, 1);
        Assert.assertSame(underTest.creativeStartIndex, 0);
        expect(underTest.closeAllCreatives).not.toHaveBeenCalled();
        expect(underTest.localizePaginationMessage).not.toHaveBeenCalled();
    });

    it('Method goToNextPage SHOULD set correct values WHEN next page is available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 30;
        underTest.creativeEndIndex = 14;
        underTest.maximumCreativePerPage = 15;
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame(underTest.pageIndex, 2);
        Assert.assertSame(underTest.creativeEndIndex, 29);
        Assert.assertSame(underTest.creativeStartIndex, 15);
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
    });

    it('Method goToNextPage SHOULD set correct values WHEN next page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 15;
        underTest.creativeEndIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame(underTest.pageIndex, 1);
        Assert.assertSame(underTest.creativeEndIndex, 15);
        Assert.assertSame(underTest.creativeStartIndex, 1);
        expect(underTest.closeAllCreatives).not.toHaveBeenCalled();
        expect(underTest.localizePaginationMessage).not.toHaveBeenCalled();
    });

    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.allowedCreativeGroupPerPage = 5;

        // when
        const actual = underTest.isCustomCreativeVisibleForPaging(1);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is not in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;

        // when
        const actual = underTest.isCustomCreativeVisibleForPaging(15);

        // then
        expect(actual).toBeFalsy();
    });

    it('Method localizePaginationMessage SHOULD return correct message WHEN called ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.localizedPaginationMessage = '';
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 15;
        underTest.totalCreativeCount = 30;
        const expected = 'message';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(expected));

        // when
        underTest.localizePaginationMessage();

        // then
        expect(underTest.localizedPaginationMessage).toEqual(expected);
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalled();
    });

    it('Method updatePaginationDetails SHOULD updated correct data WHEN called ', () => {
        // given
        const maximumCreativePerPage = 30;
        underTest.itemPerGroup = 3;
        underTest.totalCreativeCount = 35;
        spyOn(underTest, 'localizePaginationMessage').and.stub();

        // when
        underTest.updatePaginationDetails(maximumCreativePerPage);

        // then
        expect(underTest.maximumCreativePerPage).toEqual(maximumCreativePerPage);
        expect(underTest.creativeEndIndex).toEqual(maximumCreativePerPage);
        expect(underTest.allowedCreativeGroupPerPage).toEqual(10);
        expect(underTest.isDisplayPagination).toBeTruthy();
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
    });

    it('Method onChange SHOULD work correctly data WHEN called ', () => {
        // given
        const dropDownNumber = {target: {value: '30'}};
        const expected = 30;
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = expected;
        underTest.totalCreativeCount = 35;
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'updatePaginationDetails').and.stub();
        spyOn(underTest, 'localizedPaginationMessage').and.callThrough();
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of('message'));

        // when
        underTest.onChange(dropDownNumber);

        // then
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(expected);
        expect(underTest.isDisplayPagination).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalled();
    });

    it('Method search SHOULD work correctly data WHEN keyword is empty or null ', () => {
        // given
        underTest.conditions =
            new CustomCreativeLinksSearchCondition('', '2023-03-01', '2023-03-31');
        const createdOn = '2023-03-15 14:20:10';
        const customCreative1: CustomCreative = new CustomCreative('test', 'test1', 'test2',
            null, true, true, true, createdOn);
        const customCreative2: CustomCreative = new CustomCreative('test1', 'test2', 'test3',
            null, true, true, true, '2023-02-18');
        const expected: CustomCreative[] = [customCreative1];
        underTest.customCreatives = [customCreative1, customCreative2];
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'convertStringToDateWithFormatted').and.callFake((createdOnField: string) => {
            return new Date(createdOnField);
        });
        spyOn(underTest, 'setGroupedCustomCreatives').and.stub();

        // when
        underTest.search();

        // then
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.convertStringToDateWithFormatted).toHaveBeenCalledWith(createdOn);
        expect(underTest.customCreativesFilter).toEqual(expected);
        expect(underTest.isNoData).toBeFalsy();
        expect(underTest.isDisplayPagination).toBeFalsy();
    });

    it('Method search SHOULD work correctly data WHEN keyword is not null or empty ', () => {
        // given
        underTest.conditions =
            new CustomCreativeLinksSearchCondition('JOHnnY', '2023-03-01', '2023-03-31');
        const createdOn1 = '2023-03-15';
        const createdOn2 = '2023-03-18';
        const customCreative1: CustomCreative = new CustomCreative('test', 'test1', 'test2',
            null, true, true, true, createdOn1, 'johnny');
        const customCreative2: CustomCreative = new CustomCreative('test1', 'test2', 'test3',
            null, true, true, true, createdOn2, 'test123');
        const expected: CustomCreative[] = [customCreative1];
        underTest.customCreatives = [customCreative1, customCreative2];
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'convertStringToDateWithFormatted').and.callFake((createdOn: string) => {
            return new Date(createdOn);
        });
        spyOn(underTest, 'setGroupedCustomCreatives').and.stub();

        // when
        underTest.search();

        // then
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.convertStringToDateWithFormatted).toHaveBeenCalledWith(createdOn1);
        expect(underTest.convertStringToDateWithFormatted).toHaveBeenCalledWith(createdOn2);
        expect(underTest.customCreativesFilter).toEqual(expected);
        expect(underTest.isNoData).toBeFalsy();
        expect(underTest.isDisplayPagination).toBeFalsy();
    });

    it('Method initConditions SHOULD work correctly WHEN isShowingSearch is true and fromDate condition is not null or empty', () => {
        // given
        underTest.isShowingSearch = true;
        const currentDate = new Date().toISOString();
        const fromDate = '2023-03-01';
        underTest.conditions =
            new CustomCreativeLinksSearchCondition('', fromDate, '');
        spyOn(mockMomentService, 'getMoment').and.returnValue(currentDate);
        spyOn(mockDatePipe, 'transform').and.returnValue(fromDate);
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(true);
        const expected = new CustomCreativeLinksSearchCondition('', fromDate, currentDate);

        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions).toEqual(expected);
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
    });

    it('Method initConditions SHOULD work correctly WHEN isShowingSearch is true and fromDate condition is null or empty', () => {
        // given
        underTest.isShowingSearch = true;
        const currentDate = new Date().toISOString();
        underTest.conditions = new CustomCreativeLinksSearchCondition();
        spyOn(mockMomentService, 'getMoment').and.returnValue(currentDate);
        spyOn(mockDatePipe, 'transform').and.returnValue(currentDate);
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(true);
        const expected = new CustomCreativeLinksSearchCondition('', currentDate, currentDate);

        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions).toEqual(expected);
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
    });

    it('Method initConditions SHOULD do nothing WHEN isShowingSearch is false', () => {
        // given
        underTest.isShowingSearch = false;

        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions.fromDate).toBe('');
        expect(underTest.conditions.toDate).toBe('');
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
    });

    it('Method showHideSearchCondition SHOULD emits a event with correct data WHEN called', () => {
        // given
        underTest.isSearchingConditionExpanded = true;
        spyOn(underTest.isExpanded, 'emit').and.callThrough();

        // when
        underTest.showHideSearchCondition();

        // then
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
        expect(underTest.isExpanded.emit).toHaveBeenCalledWith(false);
    });

    it('Method setRangePicker SHOULD called correct function when called', () => {
        // given
        const fromDate = '2023-03-01';
        const toDate = '2023-03-22';
        underTest.conditions = new CustomCreativeLinksSearchCondition('', fromDate, toDate);
        spyOn(underTest, 'initDateRangePickerWithoutShowCalendar').and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect(underTest.initDateRangePickerWithoutShowCalendar).toHaveBeenCalledWith(fromDate, toDate);
    });

    it('Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is true', () => {
        // given
        underTest.pickerRangeSwitch = true;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 - Dec 2018';
        const expected = 'Nov 2018 ~ Dec 2018  ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect(underTest.dateRangePicker.range).toBe(expected);
        expect(underTest.pickerRangeSwitch).toBeFalsy();
    });

    it('Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is false', () => {
        // given
        underTest.pickerRangeSwitch = false;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 ~ Dec 2018';
        const expected = 'Nov 2018 ~ Dec 2018 ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect(underTest.dateRangePicker.range).toBe(expected);
        expect(underTest.pickerRangeSwitch).toBeTruthy();
    });

    it('Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatDate method WHEN called', () => {
        // given
        underTest.conditions = new CustomCreativeLinksSearchCondition('', '', '');
        const momentRange: any = {};
        momentRange.start = '2019-05-01';
        momentRange.end = '2019-06-01';
        const expectedFromDate = '2019-05-01';
        const expectedToDate = '2019-06-01';
        spyOn(underTest, 'setRangePicker').and.stub();
        spyOn(mockMomentService, 'formatDate').and.callFake((time: string) => {
            if (time === momentRange.start) {
                return expectedFromDate;
            } else if (time === momentRange.end) {
                return expectedToDate;
            }
        });

        // when
        underTest.onDateRangeSelected(momentRange);

        // then
        expect(momentRange.start).toBe(underTest.conditions.fromDate);
        expect(momentRange.end).toBe(underTest.conditions.toDate);
        expect(underTest.conditions.fromDate).toBe(expectedFromDate);
        expect(underTest.conditions.toDate).toBe(expectedToDate);
        expect(mockMomentService.formatDate).toHaveBeenCalledTimes(2);
    });

    it('Method getSortedDates SHOULD return correct array when called', () => {
        // given
        const customCreative1 = new CustomCreative();
        customCreative1.createdOn = '2023-04-12 14:01:17';
        const customCreative2 = new CustomCreative();
        customCreative2.createdOn = '2023-03-20 10:06:12';
        const customCreatives: CustomCreative[] = [customCreative1, customCreative2];
        spyOn(mockDatePipe, 'transform').and.stub();
        const expected = [new Date('2023-03-20 10:06:12'), new Date('2023-04-12 14:01:17')];

        // when
        const actual = underTest.getSortedDates(customCreatives);

        // then
        expect(actual).toEqual(expected);
    });

    function initSubIds(): Array<SubId> {
        return Array(
            {"label": "", "name": "name1", "value": "value1"},
            {"label": "", "name": "name2", "value": "value2"},
            {"label": "", "name": "name3", "value": "value3"},
            {"label": "", "name": "name1", "value": "value1"}
        );
    }
});