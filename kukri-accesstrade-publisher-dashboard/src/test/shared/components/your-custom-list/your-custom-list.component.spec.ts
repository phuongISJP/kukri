import { inject, TestBed } from '@angular/core/testing';
import {
    CampaignService,
    CountryService,
    CreativeService,
    CustomCreative,
    CustomCreativeLinksSearchCondition,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService,
    SubIdGroup,
    YourCustomListComponent
} from '../../../../app';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Assert } from '../../../assert';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';

class MockCreativeService {
    allCustomCreatives: BehaviorSubject<CustomCreative[]> = new BehaviorSubject<CustomCreative[]>( [] );
    allCustomCreatives$: Observable<any> = new Observable<any>();

    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number, newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }
}

class MockMomentService {
    getMoment() {
        return null;
    }

    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }

    compareIsBetweenTwoDates( targetDate: any, fromMomentDate: any, toMomentDate: any ): boolean {
        return false;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth(): boolean {
        return false;
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {} ): Observable<string> {
        return null;
    }
}

class MockTranslateService {
}

class MockDatePipe {
    transform( value: any, format?: string, timezone?: string, locale?: string ): string {
        return null;
    }
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    }

    setItem( name, value ) {
    }
}

describe( 'YourCustomListComponent Test', () => {

    let underTest: YourCustomListComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockLocalizationService = new MockLocalizationService();
    const mockTranslateService = new MockTranslateService();
    const mockDatePipe = new MockDatePipe();
    const mockMomentService = new MockMomentService();
    const mockLocalStorageService = new MockLocalStorageService();
    const customCreatives: CustomCreative[] = [new CustomCreative(), new CustomCreative()];

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: DatePipe, useValue: mockDatePipe },
                { provide: CampaignService },
                { provide: DateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: ReportService },
                { provide: FileService },
                { provide: CountryService },
                { provide: PublisherAccountService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        } );
    } );

    beforeEach(
        inject( [
                CreativeService,
                GoogleChartsService,
                LocalizationService,
                SiteService,
                TranslateService,
                DatePipe,
                CampaignService,
                DateRangePickerService,
                MomentService,
                ReportService,
                FileService,
                CountryService,
                PublisherAccountService,
                LocalStorageService
            ],
            ( creativeService: CreativeService,
              googleChartsService: GoogleChartsService,
              localizationService: LocalizationService,
              siteService: SiteService,
              translateService: TranslateService,
              datePipe: DatePipe,
              campaignService: CampaignService,
              dateRangePickerService: DateRangePickerService,
              momentService: MomentService,
              reportService: ReportService,
              fileService: FileService,
              countryService: CountryService,
              publisherAccountService: PublisherAccountService,
              localStorageService: LocalStorageService
            ) => {
                underTest = new YourCustomListComponent(
                    creativeService,
                    googleChartsService,
                    localizationService,
                    siteService,
                    translateService,
                    datePipe,
                    campaignService,
                    dateRangePickerService,
                    momentService,
                    reportService,
                    fileService,
                    countryService,
                    publisherAccountService,
                    localStorageService,
                );
                mockCreativeService.allCustomCreatives.next([new CustomCreative()]);
            }
        )
    );

    it( 'Method ngOnInit SHOULD call method correctly WHEN component initialize', () => {
        // given
        spyOn( underTest, 'getIdFromStorage' ).and.stub();
        spyOn( underTest, 'getCustomCreatives' ).and.stub();
        underTest.isMobileView = false;
        underTest.siteId = 1;
        underTest.customCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
        ];
        underTest.campaignTabAvailable = true;
        underTest.isCustomCreativeAvailable = underTest.campaignTabAvailable;

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getIdFromStorage ).toHaveBeenCalled();
        expect( underTest.getCustomCreatives ).toHaveBeenCalled();
        expect( underTest.isMobileView ).toBeFalsy();
        expect( underTest.customCreatives.length ).toEqual( 3 );
        expect( underTest.campaignTabAvailable ).toBeTruthy();
        expect( underTest.isCustomCreativeAvailable ).toBeTruthy();
    } );

    it('Method getCustomCreatives SHOULD return correct custom creatives WHEN not occurred error', () => {
        // given
        const siteId = 100;
        underTest.siteId = siteId;
        underTest.campaignTabAvailable = true;
        underTest.isLoading = true;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(siteId);
        spyOn( mockCreativeService.allCustomCreatives$, 'subscribe' ).and.returnValue( of(customCreatives) );

        // when
        underTest.getCustomCreatives();

        // then
        Assert.assertSame( underTest.siteId, siteId );
        expect( mockCreativeService.allCustomCreatives$.subscribe ).toHaveBeenCalled();
        expect( underTest.customCreatives ).not.toBeNull();
    });

    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = true;
        spyOn( underTest, 'createGroup' ).and.stub();
        spyOn( underTest, 'updatePaginationDetails' ).and.stub();

        // when
        underTest.setGroupedCustomCreatives( [], 15, 10 );

        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith( [], 2 );
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith( 10 );
    } );

    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is false', () => {
        // given
        underTest.isMobileView = false;
        spyOn( underTest, 'createGroup' ).and.stub();
        spyOn( underTest, 'updatePaginationDetails' ).and.stub();

        // when
        underTest.setGroupedCustomCreatives( [], 15, 10 );

        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith( [], 3 );
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith( 15 );
    } );

    it( 'Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        const customCreative: CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn( mockCreativeService, 'generateCustomCreative' ).and.returnValue( Observable.of( {
            isStatusOk: true,
            data: [customCreative]
        } ) );
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue( Observable.of( customCreatives ) );
        spyOn( underTest, 'setGroupedCustomCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();

        // when
        underTest.generate( customCreative );

        // then
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setGroupedCustomCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    } );

    it( 'Method goToPreviousPage SHOULD set correct values WHEN previous page is available and called', () => {
        // given
        underTest.pageIndex = 2;
        underTest.creativeStartIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 14 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    } );

    it( 'Method goToPreviousPage SHOULD notupdate any values WHEN previous page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 0;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    } );

    it( 'Method goToNextPage SHOULD set correct values WHEN next page is available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 30;
        underTest.creativeEndIndex = 14;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame( underTest.pageIndex, 2 );
        Assert.assertSame( underTest.creativeEndIndex, 29 );
        Assert.assertSame( underTest.creativeStartIndex, 15 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    } );

    it( 'Method goToNextPage SHOULD set correct values WHEN next page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 15;
        underTest.creativeEndIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 15 );
        Assert.assertSame( underTest.creativeStartIndex, 1 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    } );

    it( 'Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.allowedCreativeGroupPerPage = 5;

        // when
        const actual = underTest.isCustomCreativeVisibleForPaging( 1 );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isCustomCreativeVisibleForPaging SHOULD return false WHEN the index is not in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;

        // when
        const actual = underTest.isCustomCreativeVisibleForPaging( 15 );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method localizePaginationMessage SHOULD return correct message WHEN called ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.localizedPaginationMessage = '';
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 15;
        underTest.totalCreativeCount = 30;
        const expected = 'message';
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( expected ) );

        // when
        underTest.localizePaginationMessage();

        // then
        expect( underTest.localizedPaginationMessage ).toEqual( expected );
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
    } );

    it( 'Method updatePaginationDetails SHOULD updated correct data WHEN called ', () => {
        // given
        const maximumCreativePerPage = 30;
        underTest.itemPerGroup = 3;
        underTest.totalCreativeCount = 35;
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.updatePaginationDetails( maximumCreativePerPage );

        // then
        expect( underTest.maximumCreativePerPage ).toEqual( maximumCreativePerPage );
        expect( underTest.creativeEndIndex ).toEqual( maximumCreativePerPage );
        expect( underTest.allowedCreativeGroupPerPage ).toEqual( 10 );
        expect( underTest.isDisplayPagination ).toBeTruthy();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    } );

    it( 'Method onChange SHOULD work correctly data WHEN called ', () => {
        // given
        const dropDownNumber = { target: { value: '30' } };
        const expected = 30;
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = expected;
        underTest.totalCreativeCount = 35;
        spyOn( underTest, 'resetIndex' ).and.stub();
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'updatePaginationDetails' ).and.stub();
        spyOn( underTest, 'localizedPaginationMessage' ).and.callThrough();
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( 'message' ) );

        // when
        underTest.onChange( dropDownNumber );

        // then
        expect( underTest.resetIndex ).toHaveBeenCalled();
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith( expected );
        expect( underTest.isDisplayPagination ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
    } );

    it( 'Method search SHOULD work correctly data WHEN keyword is empty or null ', () => {
        // given
        underTest.conditions =
            new CustomCreativeLinksSearchCondition( '', '2023-03-01', '2023-03-31' );
        const customCreative1: CustomCreative = new CustomCreative( 'test', 'test1', 'test2',
            null, true, true, true, '2023-03-15' );
        const customCreative2: CustomCreative = new CustomCreative( 'test1', 'test2', 'test3',
            null, true, true, true, '2023-03-28' );
        const expected: CustomCreative[] = [customCreative1, customCreative2];
        underTest.customCreatives = [customCreative1, customCreative2];
        spyOn( underTest, 'resetIndex' ).and.stub();
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( mockMomentService, 'compareIsBetweenTwoDates' ).and.returnValue( true );
        spyOn( underTest, 'setGroupedCustomCreatives' ).and.stub();

        // when
        underTest.search();

        // then
        expect( underTest.resetIndex ).toHaveBeenCalled();
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( mockMomentService.compareIsBetweenTwoDates ).toHaveBeenCalled();
        expect( underTest.customCreativesFilter ).toEqual( expected );
        expect( underTest.isNoData ).toBeFalsy();
        expect( underTest.isDisplayPagination ).toBeFalsy();
    } );

    it( 'Method search SHOULD work correctly data WHEN keyword is not null or empty ', () => {
        // given
        underTest.conditions =
            new CustomCreativeLinksSearchCondition( 'JOHnnY', '2023-03-01', '2023-03-31' );
        const customCreative1: CustomCreative = new CustomCreative( 'test', 'test1', 'test2',
            null, true, true, true, '2023-03-15', 'johnny' );
        const customCreative2: CustomCreative = new CustomCreative( 'test1', 'test2', 'test3',
            null, true, true, true, '2023-03-18', 'test123' );
        const expected: CustomCreative[] = [customCreative1];
        underTest.customCreatives = [customCreative1, customCreative2];
        spyOn( underTest, 'resetIndex' ).and.stub();
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( mockMomentService, 'compareIsBetweenTwoDates' ).and.returnValue( true );
        spyOn( underTest, 'setGroupedCustomCreatives' ).and.stub();

        // when
        underTest.search();

        // then
        expect( underTest.resetIndex ).toHaveBeenCalled();
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( mockMomentService.compareIsBetweenTwoDates ).toHaveBeenCalled();
        expect( underTest.customCreativesFilter ).toEqual( expected );
        expect( underTest.isNoData ).toBeFalsy();
        expect( underTest.isDisplayPagination ).toBeFalsy();
    } );

    it( 'Method initConditions SHOULD work correctly WHEN isShowingSearch is true and fromDate condition is not null or empty', () => {
        // given
        underTest.isShowingSearch = true;
        const currentDate = new Date().toISOString();
        const fromDate = '2023-03-01';
        underTest.conditions =
            new CustomCreativeLinksSearchCondition( '', fromDate, '' );
        spyOn( mockMomentService, 'getMoment' ).and.returnValue( currentDate );
        spyOn( mockDatePipe, 'transform' ).and.returnValue( fromDate );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( true );
        const expected = new CustomCreativeLinksSearchCondition( '', fromDate, currentDate );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    } );

    it( 'Method initConditions SHOULD work correctly WHEN isShowingSearch is true and fromDate condition is null or empty', () => {
        // given
        underTest.isShowingSearch = true;
        const currentDate = new Date().toISOString();
        underTest.conditions = new CustomCreativeLinksSearchCondition();
        spyOn( mockMomentService, 'getMoment' ).and.returnValue( currentDate );
        spyOn( mockDatePipe, 'transform' ).and.returnValue( currentDate );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( true );
        const expected = new CustomCreativeLinksSearchCondition( '', currentDate, currentDate );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    } );

    it( 'Method initConditions SHOULD do nothing WHEN isShowingSearch is false', () => {
        // given
        underTest.isShowingSearch = false;

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions.fromDate ).toBe( '' );
        expect( underTest.conditions.toDate ).toBe( '' );
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    } );

    it( 'Method showHideSearchCondition SHOULD emits a event with correct data WHEN called', () => {
        // given
        underTest.isSearchingConditionExpanded = true;
        spyOn( underTest.isExpanded, 'emit' ).and.callThrough();

        // when
        underTest.showHideSearchCondition();

        // then
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
        expect( underTest.isExpanded.emit ).toHaveBeenCalledWith( false );
    } );

    it( 'Method setRangePicker SHOULD called correct function when called', () => {
        // given
        const fromDate = '2023-03-01';
        const toDate = '2023-03-22';
        underTest.conditions = new CustomCreativeLinksSearchCondition( '', fromDate, toDate );
        spyOn( underTest, 'initDateRangePickerWithoutShowCalendar' ).and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect( underTest.initDateRangePickerWithoutShowCalendar ).toHaveBeenCalledWith( fromDate, toDate );
    } );

    it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is true', () => {
        // given
        underTest.pickerRangeSwitch = true;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 - Dec 2018';
        const expected = 'Nov 2018 ~ Dec 2018  ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect( underTest.dateRangePicker.range ).toBe( expected );
        expect( underTest.pickerRangeSwitch ).toBeFalsy();
    } );

    it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is false', () => {
        // given
        underTest.pickerRangeSwitch = false;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 ~ Dec 2018';
        const expected = 'Nov 2018 ~ Dec 2018 ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect( underTest.dateRangePicker.range ).toBe( expected );
        expect( underTest.pickerRangeSwitch ).toBeTruthy();
    } );

    it( 'Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatDate method WHEN called', () => {
        // given
        underTest.conditions = new CustomCreativeLinksSearchCondition( '', '', '' );
        const momentRange: any = {};
        momentRange.start = '2019-05-01';
        momentRange.end = '2019-06-01';
        const expectedFromDate = '2019-05-01';
        const expectedToDate = '2019-06-01';
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( mockMomentService, 'formatDate' ).and.callFake( ( time: string ) => {
            if ( time === momentRange.start ) {
                return expectedFromDate;
            } else if ( time === momentRange.end ) {
                return expectedToDate;
            }
        } );

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( momentRange.start ).toBe( underTest.conditions.fromDate );
        expect( momentRange.end ).toBe( underTest.conditions.toDate );
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
        expect( mockMomentService.formatDate ).toHaveBeenCalledTimes( 2 );
    } );

    it( 'Method download SHOULD run correctly WHEN called', () => {
        // given
        underTest.conditions.fromDate = '2019-01-01';
        underTest.conditions.toDate = '2019-01-01';
        const fromDate = underTest.conditions.fromDate;
        const toDate = underTest.conditions.toDate;
        const fileName = `CustomCreatives_${ fromDate }_${ toDate }.csv`;

        const expectedCsv = [
            {
                siteId: 1,
                campaignName: 'Campaign 1',
                name: 'Creative 1',
                affiliateLink: 'https://www.example.com',
                landingUrl: 'https://www.example.com/landing',
                imageUrl: 'https://www.example.com/image.jpg',
                imageLink: 'https://www.example.com',
                anchorText: 'Click Here',
                trackingTemplate: 'https://www.example.com/tracking',
                finalUrl: 'https://www.example.com/final',
                subIds: 'subid1=value1,subid2=value2'
            }
        ];

        const localizeHeader = [
            'Site ID',
            'Campaign Name',
            'Creative Name',
            'Affiliate Link',
            'Landing URL',
            'Image URL',
            'Image Link',
            'Anchor Text',
            'Tracking Template',
            'Final URL',
            'Sub IDs'
        ];

        const expectedOptions = {
            fieldSeparator: ',',
            quoteStrings: '"',
            decimalseparator: '.',
            showLabels: true,
            showTitle: false,
            useBom: true,
            noDownload: false,
            headers: localizeHeader
        };

        const csv = new Angular5Csv( expectedCsv, fileName, expectedOptions );

        // when
        underTest.download();

        // then
        expect( csv ).toBeDefined();
    } );

    it( 'Method openOnlySelectedCreative SHOULD set isDisplayCreativeLinks to true for the selected custom creative', () => {
        // given
        underTest.customCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative()
        ],
            underTest.customCreatives[0].id = 1;
        underTest.customCreatives[1].id = 2;
        underTest.customCreatives[2].id = 3;
        underTest.customCreatives[0].isDisplayCreativeLinks = false;
        underTest.customCreatives[1].isDisplayCreativeLinks = false;
        underTest.customCreatives[2].isDisplayCreativeLinks = false;

        // when
        underTest.openOnlySelectedCreative( 2 );

        // then
        expect( underTest.customCreatives[0].isDisplayCreativeLinks ).toBe( false );
        expect( underTest.customCreatives[1].isDisplayCreativeLinks ).toBe( true );
        expect( underTest.customCreatives[2].isDisplayCreativeLinks ).toBe( false );
    } );

    it( 'Method openOnlySelectedCreative SHOULD set isNew to false and update lastedCreativeIds and local storage', () => {
        // given
        const lastedCreativeIds = [1, 2, 3];
        underTest.customCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative()
        ];
        underTest.customCreatives[0].id = 1;
        underTest.customCreatives[1].id = 2;
        underTest.customCreatives[2].id = 3;
        underTest.customCreatives[0].isNew = true;
        underTest.customCreatives[1].isNew = true;
        underTest.customCreatives[2].isNew = false;
        underTest.lastedCreativeIds = lastedCreativeIds;
        spyOn( mockLocalStorageService, 'setItem' ).and.returnValue( null );

        // when
        underTest.openOnlySelectedCreative( 2 );

        // then
        expect( underTest.customCreatives[1].isNew ).toBe( false );
        expect( underTest.lastedCreativeIds ).toEqual( [1, 3] );
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'creativeIds', JSON.stringify( [1, 3] ) );
    } );

    it( 'Method createGroup SHOULD return an array of groups with the specified size', () => {
        // given
        const mockCustomCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
        ];
        mockCustomCreatives.map( ( creative, index ) => {
            creative.id = index + 1;
            creative.name = `Creative ${ index + 1 }`;
        } );
        const size = 2;
        const expectedGroups = [
            [mockCustomCreatives[0], mockCustomCreatives[1]],
            [mockCustomCreatives[2], mockCustomCreatives[3]],
            [mockCustomCreatives[4], mockCustomCreatives[5]],
        ];

        // when
        const result = underTest.createGroup( mockCustomCreatives, size );

        // then
        expect( result ).toEqual( expectedGroups );
    } );

    it( 'Method createGroup SHOULD handle customCreatives array with size not divisible by group size', () => {
        // given
        const mockCustomCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative(),
        ];
        mockCustomCreatives.map( ( creative, index ) => {
            creative.id = index + 1;
            creative.name = `Creative ${ index + 1 }`;
        } );
        const size = 3;
        const expectedGroups = [
            [mockCustomCreatives[0], mockCustomCreatives[1], mockCustomCreatives[2]],
            [mockCustomCreatives[3], mockCustomCreatives[4]],
        ];

        // when
        const result = underTest.createGroup( mockCustomCreatives, size );

        // then
        expect( result ).toEqual( expectedGroups );
    } );

    it('Method createGroup SHOULD return an empty array if customCreatives is empty', () => {
        // given
        const mockCustomCreatives = [];
        const size = 2;
        const expectedGroups = [];

        // when
        const result = underTest.createGroup(mockCustomCreatives, size);

        // then
        expect(result).toEqual(expectedGroups);
    });

    it( 'Method closeAllCreatives SHOULD set isDisplayCreativeLinks to false for all custom creatives', () => {
        // given
        const customCreatives = [
            new CustomCreative(),
            new CustomCreative(),
            new CustomCreative()
        ];
        customCreatives[0].isDisplayCreativeLinks = true;
        customCreatives[1].isDisplayCreativeLinks = true;
        customCreatives[2].isDisplayCreativeLinks = true;

        // when
        underTest.customCreatives = customCreatives;

        // then
        underTest.closeAllCreatives();

        expect( underTest.customCreatives[0].isDisplayCreativeLinks ).toBe( false );
        expect( underTest.customCreatives[1].isDisplayCreativeLinks ).toBe( false );
        expect( underTest.customCreatives[2].isDisplayCreativeLinks ).toBe( false );
    } );

    it( 'Method closeAllCreatives SHOULD not modify isDisplayCreativeLinks if customCreatives array is empty', () => {
        // given
        underTest.customCreatives = [];

        // when
        underTest.closeAllCreatives();

        // then
        expect( underTest.customCreatives ).toEqual( [] );
    } );

    it('Method getIdFromStorage SHOULD update lastedCreativeIds with parsed ids from localStorage', () => {
        // given
        const ids = '[1, 2, 3]';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(ids);

        // when
        underTest.getIdFromStorage();

        // then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('creativeIds');
        expect(underTest.lastedCreativeIds).toEqual([1, 2, 3]);
    });

    it('Method getIdFromStorage SHOULD update lastedCreativeIds to an empty array if localStorage does not have ids', () => {
        // given
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(null);

        // when
        underTest.getIdFromStorage();

        // then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('creativeIds');
        expect(underTest.lastedCreativeIds).toEqual([]);
    });

} );
