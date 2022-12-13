import {inject, TestBed} from '@angular/core/testing';
import {ToastrService} from 'ngx-toastr';
import {Observable, of, throwError} from 'rxjs';
import {
    AffiliateLinksPanelComponent,
    CreativeService,
    CreativeSummary,
    LocalizationService,
    QuickLink,
    TextLink
} from 'src/app';

class MockCreativeService {
    getQuickLink(): Observable<CreativeSummary> {
        return of();
    }

    listTextLinks(): Observable<CreativeSummary[]> {
        return of();
    }
}

class MockLocalizationService {
    localize(key: string): string {
        return '';
    }
}

class MockCacheService {
    set(key: string, value: any): void {
    };

    pop(key: string): any {
        return null
    };

    has(key: string): boolean {
        return false
    };
}

class MockToastrService {
    success(message: string, title?: string, options?: any): void {
    }

    error(message: string, title?: string, options?: any): void {
    }
}

describe('AffiliateLinksPanelComponent Test', () => {
    let underTest: AffiliateLinksPanelComponent;
    let mockCreativeService = new MockCreativeService();

    let mockCacheService = new MockCacheService();
    const mockLocalizationService = new MockLocalizationService();
    const mockToastrService = new MockToastrService();
    const localizedMessage = 'localizedMessage';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: CreativeService, useValue: mockCreativeService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: ToastrService, useValue: mockToastrService},
            ]
        });
    });

    beforeEach(inject([CreativeService, LocalizationService, ToastrService],
        (creativeService: CreativeService,
         localizationService: LocalizationService,
         toasty: ToastrService) => {
            underTest = new AffiliateLinksPanelComponent(creativeService, localizationService, toasty);
        }));

    it("Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const isCopied = true;
        const copiedLink = 'copiedLink';
        spyOn(underTest, 'showCopiedSuccessAlert').and.stub();
        spyOn(underTest, 'showCopiedFailedAlert').and.stub();

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect(underTest.copiedLink).toBe(copiedLink);
        expect(underTest.showCopiedSuccessAlert).toHaveBeenCalled();
        expect(underTest.showCopiedFailedAlert).not.toHaveBeenCalled();
    });

    it("Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const copiedLink = 'copiedLink';
        spyOn(underTest, 'showCopiedFailedAlert').and.stub();
        spyOn(underTest, 'showCopiedSuccessAlert').and.stub();

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect(underTest.copiedLink).toBeUndefined();
        expect(underTest.showCopiedFailedAlert).toHaveBeenCalled();
        expect(underTest.showCopiedSuccessAlert).not.toHaveBeenCalled();
    });

    it("Method showCopiedSuccessAlert SHOULD show success message WHEN success copied to clipborad", () => {
        //given
        const message = "Copied to clipboard";
        const localizedMessage = "copyLinkSuccess";
        const config =
            {
                maxOpened: 1,
                positionClass: 'toast-bottom-center',
                autoDismiss: true,
                timeOut: 500,
                preventDuplicates: true,
                toastClass: 'alert-success'
            }

        spyOn(mockLocalizationService, 'localize').and.returnValue(localizedMessage);
        spyOn(mockToastrService, 'success').and.stub();

        //when
        underTest.showCopiedSuccessAlert();

        //then
        expect(mockLocalizationService.localize).toHaveBeenCalledWith(localizedMessage);
        expect(mockToastrService.success).toHaveBeenCalledWith(localizedMessage, '', config);
    });

    it("Method showCopiedFailedAlert SHOULD show error message WHEN failed copy to clipborad", () => {
        //given
        const message = "Copied to clipboard";
        const localizedMessage = "copyLinkFailed";
        const config =
            {
                maxOpened: 1,
                positionClass: 'toast-bottom-center',
                autoDismiss: true,
                timeOut: 500,
                preventDuplicates: true,
                toastClass: 'alert-danger'
            }

        spyOn(mockLocalizationService, 'localize').and.returnValue(localizedMessage);
        spyOn(mockToastrService, 'error').and.stub();

        //when
        underTest.showCopiedFailedAlert();

        //then
        expect(mockLocalizationService.localize).toHaveBeenCalledWith(localizedMessage);
        expect(mockToastrService.error).toHaveBeenCalledWith(localizedMessage, '', config);
    });

    it('Method ngOnInit SHOULD call correct method WHEN component is initialized', () => {
        // given
        const affiliateLink = "affiliateLink";
        const quickLink: QuickLink = new QuickLink(affiliateLink);
        const textLink: TextLink = new TextLink();
        textLink.affiliateLink = affiliateLink;
        const textLinks: TextLink[] = [textLink];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest.onClose, 'emit').and.stub();
        spyOn(mockCreativeService, 'getQuickLink').and.returnValue(of(quickLink));
        spyOn(mockCreativeService, 'listTextLinks').and.returnValue(of(textLinks));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(underTest.quickLink).toBe(quickLink);
        expect(underTest.textLinks).toBe(textLinks);
        expect(underTest.hideLoader()).toBeFalsy();
    });

    it('Method ngOnInit SHOULD show error message WHEN failed to get quick link', () => {
        // given
        const message = "error";
        const localizedMessage = 'loadingAffiliateLinksFailed';
        const config =
            {
                maxOpened: 1,
                positionClass: 'toast-bottom-center',
                autoDismiss: true,
                timeOut: 3000,
                preventDuplicates: true,
                toastClass: 'alert-danger'
            }
        const affiliateLink = "affiliateLink";
        const textLink: TextLink = new TextLink();
        textLink.affiliateLink = affiliateLink;
        const textLinks: TextLink[] = [textLink];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockCreativeService, 'getQuickLink').and.returnValue(throwError(""));
        spyOn(mockCreativeService, 'listTextLinks').and.returnValue(of(textLinks));
        spyOn(mockToastrService, 'error').and.stub();
        spyOn(mockLocalizationService, 'localize').and.returnValue(localizedMessage);

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.quickLink).toBeUndefined();
        expect(underTest.textLinks).toBeUndefined();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockLocalizationService.localize).toHaveBeenCalledWith(localizedMessage);
        expect(mockToastrService.error).toHaveBeenCalledWith(localizedMessage, '', config);
    });
});
