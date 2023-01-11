import {inject, TestBed} from '@angular/core/testing';
import {Link, LinkService} from '../../../../app';
import {Observable} from 'rxjs-compat/Observable';
import {Router} from '@angular/router';
import {LinkInfoComponent} from '../../../../app/dashboard/links';

class MockRouter {
    navigate(): void {
    }

    navigateByUrl(): void {
    }
}

class MockLinkService {
    getCurrentSiteId(): string {
        return null;
    }

    listLinks(): Observable<Link[]> {
        return null;
    }
}

describe('LinkInfoComponent', () => {
    let underTest: LinkInfoComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: LinkService, useValue: mockLinkService},
                {provide: Router, useValue: mockRouter}
            ]
        });
    });

    beforeEach(inject([LinkService, Router],
        (
            linkService: LinkService,
            router: Router) => {
            underTest = new LinkInfoComponent(linkService, router);
        }));

    it('Method findLinks SHOULD set correct link data WHEN called', () => {
        // given
        const link1: Link = createLink(68390, 'test2', 'url2');
        const link2: Link = createLink(68391, 'test1', 'url1');
        const link3: Link = createLink(12, 'test3', 'url3');
        const link4: Link = createLink(68392, 'test4', 'url4');
        const links = [link1, link2, link3, link4];
        spyOn(mockLinkService, 'listLinks').and.returnValue(Observable.of(links));
        spyOn(mockLinkService, 'getCurrentSiteId').and.stub();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.findLinks();

        // then
        expect(underTest.links).toEqual(links);
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect(mockLinkService.getCurrentSiteId).toHaveBeenCalled();
    });

    it('Method onCopyInfluencerLink SHOULD show success message WHEN isCopied is true', () => {
        // given
        const isCopied = true;
        spyOn(underTest, 'setTimeOutForShowMessage').and.stub();

        // when
        underTest.onCopyInfluencerLink(isCopied);

        // then
        expect(underTest.successMessage).toEqual(underTest.copySuccessfulMessage);
        expect ( underTest.isShowMessage ).toBeTruthy();
        expect ( underTest.setTimeOutForShowMessage ).toHaveBeenCalled();
    });

    function createLink(id: number, name: string, url: string): Link {
        const link: Link = new Link();
        link.creativeId = id;
        link.name = name;
        link.linkUrl = url;
        return link;
    }
});
