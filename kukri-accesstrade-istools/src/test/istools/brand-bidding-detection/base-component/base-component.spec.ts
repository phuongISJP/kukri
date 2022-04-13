import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import { HttpErrorResponse } from "@angular/common/http";
import {
    BrandBiddingSettingsDetails,
    CampaignNameAndCountryCode,
    CampaignService,
    CityLocation,
    Item,
    PermissionService,
    WorldCityDetails,
    WorldCityDetailsService,
    CheckboxGroup
} from '../../../../app';
import { BaseComponent } from 'src/app/istools/brand-bidding-detection/base-component';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignService {
    getCampaignNameAndCountryCode( campaignId: number ): Observable<CampaignNameAndCountryCode> {
        return null;
    }

    getBrandBiddingDetectionSettingDetail( campaignId: number ): Observable<BrandBiddingSettingsDetails> {
        return null;
    }

    upsertBrandBiddingDetectionSettingDetail( campaignId: number, keywords: string[], detectionStatus : string): Observable<any> {
        return null;
    }
};

class MockPermissionService {
    hasPermission( permissionName: string ): Observable<any> {
        return of( null );
    }
};

class MockWorldCityDetailsService {
    getWorldCitiesAndCountries( city: string ): Observable<any> {
        return null;
    }
};

class MockRouter {
    navigate(): void { }
};

class MockActivatedRoute {
    params: Observable<Params> = null;
};

describe( 'BaseComponent Test', () => {
    let underTest: BaseComponent;
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockWorldCityDetailsService = new MockWorldCityDetailsService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    let mockActivatedParameter: ActivatedRoute;
    let mockCampaignParameter: CampaignService;
    let mockPermissionParameter: PermissionService;
    let mockWorldCityDetailsParameter: WorldCityDetailsService;
    let mockRouterParameter: Router;

    const prefixErrorMessage: string = 'Failed to show the brand bidding settings. Please try again. ';
    const submitErrorMessage: string = 'Failed to submit the brand bidding settings. Please try again.';
    const expectedErrorMessage: string = ' "Error message"';
    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: WorldCityDetailsService, useValue: mockWorldCityDetailsService },
                { provide: Router, useValue: mockRouter },
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, CampaignService, PermissionService, WorldCityDetailsService, Router],
        ( activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            permissionService: PermissionService,
            worldCityDetailsService: WorldCityDetailsService,
            router: Router
        ) => {
            mockActivatedParameter = activatedRoute;
            mockCampaignParameter = campaignService;
            mockPermissionParameter = permissionService;
            mockWorldCityDetailsParameter = worldCityDetailsService;
            mockRouterParameter = router;
            underTest = new BaseComponent( activatedRoute, campaignService,
                    permissionService, worldCityDetailsService, router );
        }) );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method and set isPermissibleToEdit to true WHEN staff has permission', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( true );
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method and set isPermissibleToEdit to false WHEN staff does not have permission and isDetailPage is true', () => {
        // given
        underTest.isDetailPage = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call moveToDetailPage method and set isPermissibleToEdit to false WHEN staff does not have permission and isDetailPage is false', () => {
        // given
        underTest.isDetailPage = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN hasPermission method throws an exception', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage').and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name and country code is found and isNew flag is false', () => {
        // given
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = false;
        mockActivatedParameter.params = of( urlParams );
        const campaignName = 'campaignName';
        const countryCode = 'SG';
        const campaignNameAndCountryCode: CampaignNameAndCountryCode = new CampaignNameAndCountryCode( campaignName, countryCode );
        spyOn( mockCampaignService, 'getCampaignNameAndCountryCode' ).and.returnValue( of( campaignNameAndCountryCode ) );
        spyOn( underTest, 'setBrandBiddingDetectionSettingDetail' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setBrandBiddingDetectionSettingDetail ).toHaveBeenCalled();
        expect( underTest.selectedCities.length ).toBe( 0 );
    });

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name and country code is found and isNew flag is true', () => {
        // given
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        const campaignName = 'campaignName';
        const countryCode = 'SG';
        const campaignNameAndCountryCode: CampaignNameAndCountryCode = new CampaignNameAndCountryCode( campaignName, countryCode );
        spyOn( mockCampaignService, 'getCampaignNameAndCountryCode' ).and.returnValue( of( campaignNameAndCountryCode ) );
        spyOn( underTest, 'setBrandBiddingDetectionSettingDetail' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setBrandBiddingDetectionSettingDetail ).not.toHaveBeenCalled();
        expect( underTest.selectedCities.length ).toBe( 1 );
        expect( underTest.selectedCities[0].name ).toBe( 'Singapore,Singapore' );
        expect( underTest.selectedCities[0].value ).toBe( 'Singapore' );
    });

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number but getting campaign by id get error ', () => {
        // given
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignNameAndCountryCode' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'setBrandBiddingDetectionSettingDetail' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign Name not found ' + '<br><br>' + expectedErrorMessage );
    });

    it( 'Method setBrandBiddingDetectionSettingDetail SHOULD set correct data to BrandBiddingSettingsDetails WHEN API call is successful and there is no error', () => {
        // given
        const expectedBrandBiddingSettingDetails = initBrandBiddingSetting();
        const cities: Item[] = [
            new Item( 'Tokyo,Japan',  'Tokyo' ),
            new Item( 'Jakarta,Indonesia',  'Jakarta' )
        ];
        const frequency = {
            name: 'Select frequency',
            value: 'NONE'
        };
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( of( expectedBrandBiddingSettingDetails ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'updateSelectedDetectionDevicesBy' ).and.stub();
        spyOn( underTest, 'updateselectedFrequencyBy' ).and.returnValue(  frequency  );

        // when
        underTest.setBrandBiddingDetectionSettingDetail();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.brandBiddingSettingsDetails ).toEqual( expectedBrandBiddingSettingDetails );
        expect( underTest.selectedCities ).toEqual( cities );
        expect( underTest.handleError ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.selectedFrequency ).toEqual( frequency );
    });

    it( 'Method setKeywordDetails SHOULD call handleError WHEN error occurs and isPermissibleToEdit is false', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.setBrandBiddingDetectionSettingDetail();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method setKeywordDetails SHOULD not call handleError WHEN error occurs and isPermissibleToEdit is true', () => {
        // given
        underTest.isPermissibleToEdit = true;
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.setBrandBiddingDetectionSettingDetail();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.handleError ).not.toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method updateSelectedDetectionDevicesBy SHOULD call correct method WHEN called', () => {
        // given
        const selectedDesktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: false, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const selectedParentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: false,
            children: selectedDesktopDetectionDevices
         }
        const selectedDevices = ['MACBOOK_PRO'];
        spyOn( underTest, 'checkChild' ).and.stub();

        // when
        underTest.updateSelectedDetectionDevicesBy( selectedDevices );

        // then
        expect( underTest.checkChild ).toHaveBeenCalledWith( selectedParentItem, selectedDesktopDetectionDevices );
    });

    it( 'Method updateselectedFrequencyBy SHOULD return correct frequency WHEN frequency is valid', () => {
        // given
        const selectedFrequncy = 'EVERY_TWO_HOUR';
        const expected = {
            name: 'Every 2 hours (12 times a day )',
            value: 'EVERY_TWO_HOUR'
        };

        // when
        const actual = underTest.updateselectedFrequencyBy( selectedFrequncy );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method updateselectedFrequencyBy SHOULD return correct frequency WHEN frequency is undefined', () => {
        // given
        const selectedFrequncy = undefined;
        const expected = {
            name: 'Select frequency',
            value: 'NONE'
        };

        // when
        const actual = underTest.updateselectedFrequencyBy( selectedFrequncy );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method submitBrandBiddingKeywords SHOULD set correct function WHEN called', () => {
        // given
        underTest.campaignId = 12;
        let keywords: string[] = [ 'nike', 'adidas' ];
        let selectedCities: Item[] = [
            new Item( 'Tokyo,Japan', 'Tokyo' ),
            new Item( 'Jakarta,Indonesia', 'Jakarta' )
        ];
        let cities: string[] = [ 'Tokyo', 'Jakarta' ];
        let detectionStatus: string = "true";
        let devices = [{ name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true }];
        let frequency = {
            name: 'Every hour (24 times a day )',
            value: 'EVERY_HOUR'
        };

        underTest.brandBiddingSettingsDetails =
            new BrandBiddingSettingsDetails( underTest.campaignId, keywords, detectionStatus, [], [], '' );
        underTest.selectedCities = selectedCities;
        underTest.selectedDetectionDevices = devices;
        underTest.selectedFrequency = frequency;
        spyOn( mockCampaignService, 'upsertBrandBiddingDetectionSettingDetail' ).and.returnValue( of( true ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.submitBrandBiddingKeywords();

        // then
        expect( mockCampaignService.upsertBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith(
                underTest.campaignId, underTest.brandBiddingSettingsDetails.keywords, cities,
                Boolean(JSON.parse(underTest.brandBiddingSettingsDetails.detectionStatus )),[ 'WINDOWS_PC' ], 'EVERY_HOUR');
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
    });

    it( 'Method submitBrandBiddingKeywords SHOULD call handleError method WHEN error occurs', () => {
        // given
        underTest.campaignId = 12;
        let keywords: string[] = [ 'nike', 'adidas' ];
        let selectedCities: Item[] = [
            new Item( 'Tokyo,Japan', 'Tokyo' ),
            new Item( 'Jakarta,Indonesia', 'Jakarta' )
        ];
        let cities: string[] = [ 'Tokyo', 'Jakarta' ];
        let detectionStatus: string = "true";
        let devices = [{ name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true }];
        let frequency = {
            name: 'Every hour (24 times a day )',
            value: 'EVERY_HOUR'
        };

        underTest.brandBiddingSettingsDetails =
            new BrandBiddingSettingsDetails( underTest.campaignId, keywords, detectionStatus, [], [], '' );
        underTest.selectedCities = selectedCities;
        underTest.selectedDetectionDevices = devices;
        underTest.selectedFrequency = frequency;
        spyOn( mockCampaignService, 'upsertBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.submitBrandBiddingKeywords();

        // then
        expect( mockCampaignService.upsertBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith(
            underTest.campaignId, underTest.brandBiddingSettingsDetails.keywords, cities,
            Boolean( JSON.parse( underTest.brandBiddingSettingsDetails.detectionStatus ) ), ['WINDOWS_PC'], 'EVERY_HOUR' );
        expect( underTest.handleError ).toHaveBeenCalledWith( submitErrorMessage + ' <br><br>' + expectedErrorMessage );
    });

    it( 'Method addKeyword SHOULD set correct keywords WHEN called', () => {
        // given
        let locations: CityLocation[] = [
            new CityLocation( 'Tokyo', 'Japan', 35.6897, 139.6922 ),
            new CityLocation( 'Jakarta', 'Indonesia', -6.2146, 106.8451 )
        ];

        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true', locations, ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.inputKeyword = 'puma';

        // when
        underTest.addKeyword();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( ['nike', 'adidas', 'puma'] );
    });

    it( 'Method addKeyword SHOULD set correct keywords WHEN given keyword has comma and newline', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 0, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.inputKeyword = 'nike, adidas \n puma';

        // when
        underTest.addKeyword();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( ['nike', 'adidas', 'puma'] );
    });

    it( 'Method removeKeywords SHOULD remove all keywords WHEN called', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 0, ['nike', 'adidas', 'puma'], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        underTest.removeKeywords();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( [] );
    });

    it( 'Method isValid SHOULD return false WHEN isValidKeywords returns false and isValidCities returns true ', () => {
        // given
        spyOn( underTest, 'isValidKeywords' ).and.returnValue( false );
        spyOn( underTest, 'isValidCities' ).and.returnValue( true );

        // when
        const actual:boolean = underTest.isValid();

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.isValidKeywords ).toHaveBeenCalled();
        expect( underTest.isValidCities ).not.toHaveBeenCalled();
    });

    it( 'Method isValid SHOULD return false WHEN isValidKeywords returns true and isValidCities returns false ', () => {
        // given
        spyOn( underTest, 'isValidKeywords' ).and.returnValue( true );
        spyOn( underTest, 'isValidCities' ).and.returnValue( false );

        // when
        const actual:boolean = underTest.isValid();

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.isValidKeywords ).toHaveBeenCalled();
        expect( underTest.isValidCities ).toHaveBeenCalled();
    });

    it( 'Method isValid SHOULD return false WHEN isValidDevices returns false ', () => {
        // given
        spyOn( underTest, 'isValidKeywords' ).and.returnValue( true );
        spyOn( underTest, 'isValidCities' ).and.returnValue( true );
        spyOn( underTest, 'isValidDevices' ).and.returnValue( false );


        // when
        const actual:boolean = underTest.isValid();

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.isValidKeywords ).toHaveBeenCalled();
        expect( underTest.isValidCities ).toHaveBeenCalled();
        expect( underTest.isValidDevices ).toHaveBeenCalled();
    });

    it( 'Method isValid SHOULD return false WHEN isValidFrequency returns false ', () => {
        // given
        spyOn( underTest, 'isValidKeywords' ).and.returnValue( true );
        spyOn( underTest, 'isValidCities' ).and.returnValue( true );
        spyOn( underTest, 'isValidDevices' ).and.returnValue( true );
        spyOn( underTest, 'isValidFrequency' ).and.returnValue( false );


        // when
        const actual:boolean = underTest.isValid();

        // then
        expect( actual ).toBeFalsy();
        expect( underTest.isValidKeywords ).toHaveBeenCalled();
        expect( underTest.isValidCities ).toHaveBeenCalled();
        expect( underTest.isValidDevices ).toHaveBeenCalled();
        expect( underTest.isValidFrequency ).toHaveBeenCalled();
    });

    it( 'Method isValid SHOULD return true WHEN all methods return true ', () => {
        // given
        spyOn( underTest, 'isValidKeywords' ).and.returnValue( true );
        spyOn( underTest, 'isValidCities' ).and.returnValue( true );
        spyOn( underTest, 'isValidDevices' ).and.returnValue( true )
         spyOn( underTest, 'isValidFrequency' ).and.returnValue( true )

        // when
        const actual:boolean = underTest.isValid();

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.isValidKeywords ).toHaveBeenCalled();
        expect( underTest.isValidCities ).toHaveBeenCalled();
        expect( underTest.isValidDevices ).toHaveBeenCalled();
        expect( underTest.isValidFrequency ).toHaveBeenCalled();
    });

    it( 'Method isValidKeywords SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        const actual: boolean = underTest.isValidKeywords();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidKeywords SHOULD return false WHEN detectionStatus is enabled AND length of keyword is zero ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        const actual: boolean = underTest.isValidKeywords();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidKeywords SHOULD return true WHEN detectionStatus is enabled AND length of keyword is greater than zero', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        const actual: boolean = underTest.isValidKeywords();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidCities SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'false', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        const actual: boolean = underTest.isValidCities();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidCities SHOULD return true WHEN detectionStatus is enabled AND length of cities is zero ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedCities = [];

        // when
        const actual: boolean = underTest.isValidCities();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidCities SHOULD return true WHEN detectionStatus is enabled AND length of cities is greater than zero', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedCities = [ new Item( 'Tokyo,Japan', 'Tokyo' ) ];

        // when
        const actual: boolean = underTest.isValidCities();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidDevices SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        
        // when
        const actual: boolean = underTest.isValidDevices()

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidKeywords SHOULD return false WHEN detectionStatus is enabled and selected device empty', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedDetectionDevices = [];

        // when
        const actual: boolean = underTest.isValidDevices();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidKeywords SHOULD return true WHEN detectionStatus is enabled and selected device is not empty', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedDetectionDevices = [{ name: 'Windows PC', value: 'WINDOWS_PC' }];

        // when
        const actual: boolean = underTest.isValidDevices();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidFrequency SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

        // when
        const actual: boolean = underTest.isValidFrequency()

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidFrequency SHOULD return false WHEN detectionStatus is enabled and not selected frequnecy ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, [], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedFrequency = {
            name: 'Select Frequency',
            value: 'NONE'
        };

        // when
        const actual: boolean = underTest.isValidFrequency();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidFrequency SHOULD return true WHEN detectionStatus is enabled and selected frequency ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true', [], ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        underTest.selectedFrequency = {
                name: 'Every 6 hours (4 times a day )',
                value: 'EVERY_SIX_HOUR'
        };

        // when
        const actual: boolean = underTest.isValidFrequency();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method loadCities SHOULD set correct data WHEN world city details is found', () => {
        // given
        const city = "kyo"
        const worldCityDetails: WorldCityDetails[] = [
            new WorldCityDetails( 'Tokyo', 'Japan' ),
            new WorldCityDetails( 'Kyoto', 'Japan' )
        ];
        spyOn( mockWorldCityDetailsService, 'getWorldCitiesAndCountries' ).and.returnValue( of( worldCityDetails ) );

        // when
        underTest.loadCities( city );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockWorldCityDetailsService.getWorldCitiesAndCountries ).toHaveBeenCalledWith( city );
        expect( underTest.cities.length ).toBe( 2 );
        expect( underTest.cities[0].name ).toBe( 'Tokyo,Japan' );
        expect( underTest.cities[0].value ).toBe( 'Tokyo' );
        expect( underTest.cities[1].name ).toBe( 'Kyoto,Japan' );
        expect( underTest.cities[1].value ).toBe( 'Kyoto' );
    });

    it( 'Method loadCities SHOULD call handleError WHEN error occurs', () => {
        // given
        const city = "kyo"
        spyOn( mockWorldCityDetailsService, 'getWorldCitiesAndCountries' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCities( city );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.handleError ).toHaveBeenCalledWith( 'World city is not found ' + '<br><br>' + expectedErrorMessage );
    });

    it( 'Method onCityChanged SHOULD set correct data WHEN called', () => {
        // given
        const selectedCities: Item[] = [];

        // when
        underTest.onCityChanged( selectedCities );

        // then
        expect( underTest.selectedCities ).toBe( selectedCities );
    });

    it( 'Method checkParent SHOULD set correct data and call correct method WHEN called', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: false, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: false, children: [] }
        ];
        const parentItem : CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: true,
            children: desktopDetectionDevices
        }
        spyOn( underTest, 'updateSelectAll' ).and.stub();
        spyOn( underTest, 'updateDevicePlaceHolder' ).and.stub();

        // when
        underTest.checkParent( parentItem );

        // then
        expect( underTest.updateDevicePlaceHolder ).toHaveBeenCalled();
        expect( desktopDetectionDevices[0].isSelected ).toBe( true );
        expect( desktopDetectionDevices[1].isSelected ).toBe( true );
    });

    it( 'Method checkChild SHOULD check parent WHEN all child items are checked', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: false,
            children: desktopDetectionDevices
        }
        spyOn( underTest, 'updateSelectAll' ).and.stub();
        spyOn( underTest, 'updateDevicePlaceHolder' ).and.stub();

        // when
        underTest.checkChild( parentItem, parentItem.children );

        // then
        expect( underTest.updateDevicePlaceHolder ).toHaveBeenCalled();
        expect( desktopDetectionDevices[0].isSelected ).toBe( true );
        expect( desktopDetectionDevices[1].isSelected ).toBe( true );
        expect( parentItem.isSelected ).toBe( true );
    });

    it( 'Method checkChild SHOULD not check parent WHEN all child items are not checked', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: false, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: true,
            children: desktopDetectionDevices
        }
        spyOn( underTest, 'updateSelectAll' ).and.stub();
        spyOn( underTest, 'updateDevicePlaceHolder' ).and.stub();

        // when
        underTest.checkChild( parentItem, parentItem.children );

        // then
        expect( underTest.updateDevicePlaceHolder ).toHaveBeenCalled();
        expect( desktopDetectionDevices[0].isSelected ).toBe( false );
        expect( desktopDetectionDevices[1].isSelected ).toBe( true );
        expect( parentItem.isSelected ).toBe( false );
    });

    it( 'Method updateSelectAll SHOULD set isAllSelected to true WHEN all parent elements are checked', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: true,
            children: desktopDetectionDevices
        }
        underTest.detectionDevices = [parentItem];

        // when
        underTest.updateSelectAll();

        // then
        expect( underTest.isAllSelected ).toBeTruthy();
    });


    it( 'Method updateSelectAll SHOULD set isAllSelected to false WHEN all parent elements are not checked', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: false, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: false,
            children: desktopDetectionDevices
        }
        underTest.detectionDevices = [parentItem];

        // when
        underTest.updateSelectAll();

        // then
        expect( underTest.isAllSelected ).toBeFalsy();
    });

    it( 'Method updateDevicePlaceHolder SHOULD update WHEN correct placeholder when name fit within placeholder', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: false, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: true,
            children: desktopDetectionDevices
        }
        underTest.detectionDevices = [ parentItem ];
        underTest.maxLength = 25;

        // when
        underTest.updateDevicePlaceHolder();

        // then
        expect( underTest.detectionDevicePlaceHolder ).toBe( 'MacBook Pro' );
    });

    it( 'Method updateDevicePlaceHolder SHOULD update WHEN correct placeholder when name does not fit within placeholder', () => {
        // given
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: true, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: true, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: true,
            children: desktopDetectionDevices
        }
        underTest.detectionDevices = [ parentItem ];
        underTest.maxLength = 15;

        // when
        underTest.updateDevicePlaceHolder();

        // then
        expect( underTest.detectionDevicePlaceHolder ).toBe( 'Windows PC +1 more...' );
    });

    it( 'Method selectAll SHOULD call correct method WHEN called', () => {
        // given
        const isSelectAll = true;
        const event = { target: { checked: isSelectAll } };
        const desktopDetectionDevices: CheckboxGroup[] = [
            { name: 'Windows PC', value: 'WINDOWS_PC', isSelected: false, children: [] },
            { name: 'MacBook Pro', value: 'MACBOOK_PRO', isSelected: false, children: [] }
        ];
        const parentItem: CheckboxGroup = {
            name: 'Desktop', value: 'Desktop', isSelected: false,
            children: desktopDetectionDevices
        }
        underTest.detectionDevices = [parentItem];
        spyOn( underTest, 'checkParent' ).and.stub();

        // when
        underTest.selectAll( event );

        // then
        expect( underTest.checkParent ).toHaveBeenCalledWith( parentItem );
    });

    function initBrandBiddingSetting(): BrandBiddingSettingsDetails {
        const locations: CityLocation[] = [
            new CityLocation( 'Tokyo', 'Japan', 35.6897, 139.6922 ),
            new CityLocation( 'Jakarta', 'Indonesia', -6.2146, 106.8451 )
        ];
        const expectedBrandBiddingSettingDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true', locations, ['MACBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );
        return expectedBrandBiddingSettingDetails;
    }

    function createErrorResponse( errorMessage: string ): Response {
        return new Response( new ResponseOptions( { body: `{"errorMessage": "${errorMessage}"}` }) )
    }

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});