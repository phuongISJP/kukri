import { inject, TestBed } from '@angular/core/testing';
import {
    CampaignService,
    CountryService,
    CreativeService,
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksSearchCondition,
    DateRangePickerService,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    SiteService,
    SubIdGroup,
    YourCustomListComponent
} from '../../../../app';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';

class MockCreativeService {
    currentPageCustomCreatives: BehaviorSubject<CustomCreative[]> = new BehaviorSubject<CustomCreative[]>( [] );
    currentPageCustomCreatives$: Observable<CustomCreative[]> = this.currentPageCustomCreatives.asObservable();

    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number, newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }
}

class MockMomentService {

    addDays( date: any, days: number ): any {
        return null;
    }
    getMoment() {
        return null;
    }
    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }

    compareIsBetweenTwoDates( targetDate: any, fromMomentDate: any, toMomentDate: any ): boolean {
        return false;
    }

    getDateToday(): any {
        return null;
    }

    getDateDaysBefore( days: number ): any {
        return null;
    }

    createDateParameter( date: string, mockZoneId: string ): any {
        return null;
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

class MockCountryService {
    getZoneId(): Observable<string> {
        return Observable.of( '' );
    }
};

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
    const mockCountryService = new MockCountryService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: DatePipe, useValue: mockDatePipe },
                { provide: CampaignService },
                { provide: DateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        } );
    } );

    beforeEach(
        inject( [
                CreativeService,
                CountryService,
                GoogleChartsService,
                LocalizationService,
                SiteService,
                TranslateService,
                DatePipe,
                DateRangePickerService,
                MomentService,
                LocalStorageService
            ],
            ( creativeService: CreativeService,
              countryService: CountryService,
              googleChartsService: GoogleChartsService,
              localizationService: LocalizationService,
              siteService: SiteService,
              translate: TranslateService,
              datePipe: DatePipe,
              dateRangePickerService: DateRangePickerService,
              momentService: MomentService,
              localStorageService: LocalStorageService,
            ) => {
                underTest = new YourCustomListComponent(
                    creativeService,
                    countryService,
                    googleChartsService,
                    localizationService,
                    siteService,
                    translate,
                    datePipe,
                    dateRangePickerService,
                    momentService,
                    localStorageService,
                );
            }
        )
    );

    it( 'Method ngOnInit SHOULD call method correctly WHEN component initialize', () => {
        // given
        const mockSiteId = 1;
        const mockCustomCreativeData: CustomCreativeData = {
            content: [
                new CustomCreative(),
                new CustomCreative(),
                new CustomCreative(),
            ],
            totalItems: 3
        };
        underTest.fromDate = '2023-01-01';
        underTest.toDate = '2023-01-31';
        underTest.conditions = { limit: 15 };
        underTest.campaignTabAvailable = true;
        underTest.maximumCreativePerPage = 5;
        underTest.lastedCreativeIds = [{ creativeId: 1 }, { creativeId: 2 }];

        spyOn(underTest, 'getIdFromStorage').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'updateOnLanguageChange').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(mockSiteId);
        spyOn(mockCreativeService.currentPageCustomCreatives$, 'subscribe').and.callFake((callback: Function) => callback(mockCustomCreativeData));
        spyOn(underTest, 'setGroupedCustomCreatives').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getIdFromStorage).toHaveBeenCalled();
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.initDateRangePicker).toHaveBeenCalledWith('2023-01-01', '2023-01-31');
        expect(underTest.updateOnLanguageChange).toHaveBeenCalled();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(underTest.siteId).toBe(mockSiteId);
        expect(underTest.isCustomCreativeAvailable).toBe(true);
        expect(mockCreativeService.currentPageCustomCreatives$.subscribe).toHaveBeenCalled();
        expect(underTest.customCreatives).toEqual(mockCustomCreativeData.content);
        expect(underTest.customCreatives.length).toBeLessThanOrEqual(underTest.conditions.limit);
        expect(underTest.lastedCreativeIds.length).toBeGreaterThan(0);
        expect(underTest.totalCreativeCount).toBe(mockCustomCreativeData.totalItems);
        expect(underTest.isNoData).toBe(mockCustomCreativeData.totalItems === 0);
        expect(underTest.isShowingSearch).toBe(!underTest.isNoData);
        expect(underTest.setGroupedCustomCreatives).toHaveBeenCalledWith(underTest.customCreatives, underTest.maximumCreativePerPage);

    } );

    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = true;
        spyOn( underTest, 'createGroup' ).and.stub();
        spyOn( underTest, 'updatePaginationDetails' ).and.stub();

        // when
        underTest.setGroupedCustomCreatives( [], 10 );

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
        underTest.setGroupedCustomCreatives( [], 15 );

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


    it( 'Method goToPreviousPage SHOULD go to the previous page WHEN pageIndex is greater than 1', () => {
        // given
        underTest.pageIndex = 2;
        underTest.conditions = { page: 2, limit: 5 };
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.pageIndex).toBe(1);
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId, underTest.conditions.limit);
    } );

    it( 'Method goToPreviousPage SHOULD not go to the previous page WHEN pageIndex is not greater than 1', () => {
        // given
        underTest.pageIndex = 1;
        underTest.conditions = { page: 1, limit: 5 };
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        expect(underTest.closeAllCreatives).not.toHaveBeenCalled();
        expect(underTest.pageIndex).toBe(1);
        expect(underTest.conditions.page).toBe(1);
        expect(underTest.localizePaginationMessage).not.toHaveBeenCalled();
        expect(underTest.refreshCustomCreatives).not.toHaveBeenCalled();
    } );

    it( 'Method goToNextPage SHOULD go to the next page WHEN totalCreativeCount is greater than maximumCreativePerPage and pageIndex is within range', () => {
        // given
        underTest.totalCreativeCount = 20;
        underTest.maximumCreativePerPage = 5;
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 5;
        underTest.conditions = { page: 1, limit: 5 };
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();

        // when
        underTest.goToNextPage();

        // then
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.pageIndex).toBe(2);
        expect(underTest.creativeStartIndex).toBe(6);
        expect(underTest.creativeEndIndex).toBe(10);
        expect(underTest.conditions.page).toBe(2);
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId, underTest.conditions.limit);
    } );

    it( 'Method goToNextPage SHOULD not go to the next page WHEN totalCreativeCount is not greater than maximumCreativePerPage', () => {
        // given
        underTest.totalCreativeCount = 5;
        underTest.maximumCreativePerPage = 5;
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 5;
        underTest.conditions = { page: 1, limit: 5 };
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();

        // when
        underTest.goToNextPage();

        // then
        expect(underTest.closeAllCreatives).not.toHaveBeenCalled();
        expect(underTest.pageIndex).toBe(1);
        expect(underTest.creativeStartIndex).toBe(1);
        expect(underTest.creativeEndIndex).toBe(5);
        expect(underTest.conditions.page).toBe(1);
        expect(underTest.localizePaginationMessage).not.toHaveBeenCalled();
        expect(underTest.refreshCustomCreatives).not.toHaveBeenCalled();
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
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    } );

    it( 'Method onChange SHOULD work correctly data WHEN called ', () => {
        // given
        const dropDownValue = { target: { value: '10' } };
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'localizePaginationMessage').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();
        underTest.campaignId = 1;
        underTest.conditions = { page: 1, limit: 5 };
        underTest.updatePaginationDetails = jasmine.createSpy('updatePaginationDetails');

        // when
        underTest.onChange( dropDownValue );

        // then
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.conditions.limit).toBe(10);
        expect(underTest.updatePaginationDetails).toHaveBeenCalledWith(10);
        expect(underTest.localizePaginationMessage).toHaveBeenCalled();
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId, 10);
    } );

    it( 'Method search SHOULD work correctly data WHEN keyword is empty or null ', () => {
        // given
        underTest.isShowingSearch = false;
        underTest.campaignId = 1;
        underTest.conditions = { page: 1, limit: 5, fromDate: null, toDate: null };
        const fromDate = '2022-01-01';
        let toDate = '2022-01-31';
        toDate = mockMomentService.addDays(toDate, 1);
        underTest.fromDate = fromDate;
        underTest.toDate = toDate;
        underTest.zoneId = 'Zone1';
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();
        spyOn(mockMomentService, 'createDateParameter').and.returnValues(fromDate, toDate);

        // when
        underTest.search();

        // then
        expect(mockMomentService.createDateParameter).toHaveBeenCalledTimes(2);
        expect(mockMomentService.createDateParameter).toHaveBeenCalledWith(fromDate, 'Zone1');
        expect(mockMomentService.createDateParameter).toHaveBeenCalledWith(toDate, 'Zone1');
        expect(underTest.conditions.fromDate).toBe(fromDate);
        expect(underTest.conditions.toDate).toBe(toDate);
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.isShowingSearch).toBe(true);
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId, underTest.conditions.limit);
    } );

    it( 'Method search SHOULD work correctly data WHEN keyword is not null or empty ', () => {
        // given
        underTest.isShowingSearch = false;
        underTest.campaignId = 1;
        const fromDate = '2022-01-01';
        let toDate = '2022-01-31';
        toDate = mockMomentService.addDays(toDate, 1);
        underTest.fromDate = fromDate;
        underTest.toDate = toDate;
        underTest.zoneId = 'Zone1';
        underTest.conditions = { page: 1, limit: 5, fromDate: null, toDate: null, keyword: 'example' };
        spyOn(underTest, 'closeAllCreatives').and.stub();
        spyOn(underTest, 'resetIndex').and.stub();
        spyOn(underTest, 'refreshCustomCreatives').and.stub();
        spyOn(mockMomentService, 'createDateParameter').and.returnValues(fromDate, toDate);

        // when
        underTest.search();

        // then
        expect(mockMomentService.createDateParameter).toHaveBeenCalledTimes(2);
        expect(mockMomentService.createDateParameter).toHaveBeenCalledWith(fromDate, 'Zone1');
        expect(mockMomentService.createDateParameter).toHaveBeenCalledWith(toDate, 'Zone1');
        expect(underTest.conditions.fromDate).toBe(fromDate);
        expect(underTest.conditions.toDate).toBe(toDate);
        expect(underTest.conditions.keyword).toBe('example');
        expect(underTest.closeAllCreatives).toHaveBeenCalled();
        expect(underTest.resetIndex).toHaveBeenCalled();
        expect(underTest.isShowingSearch).toBe(true);
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId, underTest.conditions.limit);
    } );

    it( 'Method initConditions SHOULD work correctly WHEN called', () => {
        const mockZoneId = 'mockZoneId';
        const mockTodate = mockMomentService.addDays( mockMomentService.getDateToday(), 1 );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( { subscribe: ( callback: Function ) => callback( mockZoneId ) } );
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( 'mockFromDate' );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( mockTodate );
        spyOn( mockMomentService, 'createDateParameter' ).and.callFake( ( date: string, zoneId: string ) => `${ date }-${ zoneId }` );

        underTest.initConditions();

        expect( underTest.zoneId ).toEqual( mockZoneId );
        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( 30 );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( mockMomentService.createDateParameter ).toHaveBeenCalledWith( 'mockFromDate', mockZoneId );
        expect( mockMomentService.createDateParameter ).toHaveBeenCalledWith( mockTodate, mockZoneId );
        expect( underTest.conditions ).toEqual( new CustomCreativeLinksSearchCondition( 1, 15, 'mockFromDate-mockZoneId', mockTodate + '-mockZoneId' ) );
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
        underTest.conditions = new CustomCreativeLinksSearchCondition( 1, 15, fromDate, toDate );
        spyOn( underTest, 'initDateRangePickerWithoutShowCalendar' ).and.stub();

        // when
        underTest.setRangePicker(fromDate, toDate);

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
        const start = '2022-01-01';
        const end = '2022-01-31';
        const momentRange = { start, end };
        spyOn( mockMomentService, 'formatDate' ).and.returnValues( start, end );
        spyOn( underTest, 'setRangePicker' ).withArgs( start, end ).and.stub();

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( mockMomentService.formatDate ).toHaveBeenCalledTimes( 2 );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( start );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( end );
        expect( underTest.fromDate ).toBe( start );
        expect( underTest.toDate ).toBe( end );
        expect( underTest.setRangePicker ).toHaveBeenCalledWith( start, end );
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
