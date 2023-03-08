import {inject, TestBed} from '@angular/core/testing';
import {Link, LinkService, SiteService} from '../../../../app';
import {Observable} from 'rxjs-compat/Observable';
import {Router} from '@angular/router';
import {LinkInfoComponent} from '../../../../app/dashboard/links';
import {throwError} from "rxjs";

class MockRouter {
    navigate(...params): void {
    }

    navigateByUrl(): void {
    }
}

class MockSiteService {
    getCurrentSiteId(): string {
        return null;
    }
}

class MockLinkService {
    listLinks(): Observable<Link[]> {
        return null;
    }
}

describe('LinkInfoComponent', () => {
    let underTest: LinkInfoComponent;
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
            underTest = new LinkInfoComponent(linkService, siteService, router);
        }));

    it('Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn(underTest, 'findLinks').and.stub();
        spyOn(underTest, 'getSuccessMessage').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.findLinks).toHaveBeenCalled();
        expect(underTest.getSuccessMessage).toHaveBeenCalled();
    });

    it('Method findLinks SHOULD set correct link data WHEN called', () => {
        // given
        const link1: Link = createLink(68390, 'test2', 'linkUrl2', 'affiliateLinkUrl2');
        const link2: Link = createLink(68391, 'test1', 'linkUrl1', 'affiliateLinkUrl1');
        const link3: Link = createLink(12, 'test3', 'linkUrl3', 'affiliateLinkUrl3');
        const link4: Link = createLink(68392, 'test4', 'linkUrl4', 'affiliateLinkUrl4');
        const links = [link1, link2, link3, link4];
        spyOn(mockLinkService, 'listLinks').and.returnValue(Observable.of(links));
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.findLinks();

        // then
        expect(underTest.links).toEqual(links);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
    });

    it('Method findLinks SHOULD redirect to 404 page WHEN system errors occur', () => {
        // given
        spyOn(mockLinkService, 'listLinks').and.returnValue(throwError(''));
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockRouter, 'navigate').and.stub();

        // when
        underTest.findLinks();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/404']);
    });

    it('Method onCopyInfluencerLink SHOULD show success message WHEN isCopied is true', () => {
        // given
        const isCopied = true;
        spyOn(underTest, 'setTimeOutForShowMessage').and.stub();

        // when
        underTest.onCopyInfluencerLink(isCopied);

        // then
        expect(underTest.successMessage).toEqual(underTest.copySuccessfulMessage);
        expect(underTest.isShowMessage).toBeTruthy();
        expect(underTest.setTimeOutForShowMessage).toHaveBeenCalled();
    });

    function createLink(id: number, name: string, linkUrl: string, affiliateLinkUrl: string): Link {
        const link: Link = new Link();
        link.creativeId = id;
        link.name = name;
        link.linkUrl = linkUrl;
        link.affliateLink = affiliateLinkUrl;
        return link;
    }
});
