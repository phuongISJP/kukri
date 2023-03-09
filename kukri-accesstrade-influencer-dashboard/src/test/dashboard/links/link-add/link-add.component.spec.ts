import {inject, TestBed} from '@angular/core/testing';
import {LinkAddComponent} from '../../../../app/dashboard/links';
import {LinkService, SiteService} from '../../../../app';
import {Router} from '@angular/router';
import {Observable} from 'rxjs-compat/Observable';

class MockRouter {
    navigate(...params): void {
    }
}

class MockSiteService {
    getCurrentSiteId(): string {
        return null;
    }
}

class MockLinkService {
    addLink(): Observable<any> {
        return null;
    }

    setMessage() {
        return null;
    }
}

describe('LinkAddComponent', () => {
    let underTest: LinkAddComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: LinkService, useValue: mockLinkService},
                {provide: SiteService, useValue: mockSiteService},
                {provide: Router, useValue: mockRouter}
            ]
        });
    });

    beforeEach(inject([LinkService, SiteService, Router],
        (
            linkService: LinkService,
            siteService: SiteService,
            router: Router) => {
            underTest = new LinkAddComponent(linkService, siteService, router);
        }));

    it('Method submitLink SHOULD redirect to links page WHEN added new link successfully', () => {
        // given
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(mockLinkService, 'addLink').and.returnValue(Observable.of(200));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockLinkService, 'setMessage').and.stub();

        // when
        underTest.submitLink();

        // then
        expect(mockLinkService.addLink).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/links']);
    });

    it('Method submitLink SHOULD show error message WHEN added new link failed', () => {
        // given
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockLinkService, 'addLink').and.returnValue(Observable.throwError('error occurred'));
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.submitLink();

        // then
        expect(underTest.errorMessage).toBe(underTest.failedMessage);
        expect(mockLinkService.addLink).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });
});
