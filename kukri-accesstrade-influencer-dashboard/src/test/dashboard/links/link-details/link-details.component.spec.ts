import {inject, TestBed} from '@angular/core/testing';
import {LinkDetailsComponent} from '../../../../app/dashboard/links';
import {Link, LinkService, SiteService} from '../../../../app';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {Observable} from 'rxjs-compat/Observable';

class MockRouter {
    navigate(...param): void {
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
    getLinkDetails(): Observable<Link> {
        return null;
    }

    updateLink(): Observable<any> {
        return null;
    }

    setMessage() {
        return null;
    }
}

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
}

describe('LinkDetailsComponent', () => {
    let underTest: LinkDetailsComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();
    const mockSiteService = new MockSiteService();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{'creativeId': 1}]),
            'queryParams': Observable.from([{}])
        };
        TestBed.configureTestingModule({
            providers: [
                {provide: LinkService, useValue: mockLinkService},
                {provide: SiteService, useValue: mockSiteService},
                {provide: Router, useValue: mockRouter},
                {provide: ActivatedRoute, useValue: mockActivatedRoute}
            ]
        });
    });

    beforeEach(inject([LinkService, SiteService, Router, ActivatedRoute],
        (
            linkService: LinkService,
            siteService: SiteService,
            router: Router,
            route: ActivatedRoute) => {
            underTest = new LinkDetailsComponent(linkService, siteService, router, route);
        }));

    it('Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn(underTest, 'getCreativeIdFromParameter').and.stub();
        spyOn(underTest, 'getLinkDetails').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getCreativeIdFromParameter).toHaveBeenCalled();
        expect(underTest.getLinkDetails).toHaveBeenCalled();
    });

    it('Method getLinkDetails SHOULD set correct link data WHEN called', () => {
        // given
        const creativeId = 1234;
        const name = 'test';
        const url = 'url';
        const link: Link = new Link(creativeId, name, url);
        spyOn(mockLinkService, 'getLinkDetails').and.returnValue(Observable.of(link));
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();

        // when
        underTest.getLinkDetails(creativeId);

        // then
        expect(underTest.link).toEqual(link);
        expect(underTest.name).toEqual(name);
        expect(underTest.linkUrl).toEqual(url);
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
    });

    it('Method getCreativeIdFromPathParam SHOULD set correct creativeId WHEN called', () => {
        // when
        underTest.getCreativeIdFromParameter();

        // then
        expect(underTest.creativeId).toBe(1);
    });

    it('Method submitLink SHOULD redirect to links page WHEN updated link successfully', () => {
        // given
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(mockLinkService, 'updateLink').and.returnValue(Observable.of(200));
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockLinkService, 'setMessage').and.stub();

        // when
        underTest.submitLink();

        // then
        expect(mockLinkService.updateLink).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/links']);
    });

    it('Method submitLink SHOULD show error message WHEN updated link failed', () => {
        // given
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(mockLinkService, 'updateLink').and.returnValue(Observable.throwError('error occurred'));

        // when
        underTest.submitLink();

        // then
        expect(underTest.errorMessage).toBe(underTest.failedMessage);
        expect(mockLinkService.updateLink).toHaveBeenCalled();
    });
});
