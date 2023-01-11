import {inject, TestBed} from '@angular/core/testing';
import {LinkDetailsComponent} from '../../../../app/dashboard/links';
import {Link, LinkService} from '../../../../app';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {Observable} from 'rxjs-compat/Observable';

class MockRouter {
    navigate(): void {
    };

    navigateByUrl(): void {
    };
};

class MockLinkService {
    getCurrentSiteId(): string {
        return null;
    };

    getLinkDetails(): Observable<Link> {
        return null;
    }
};

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

describe('LinkDetailsComponent', () => {
    let underTest: LinkDetailsComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'creativeId': 1 }]),
            'queryParams': Observable.from([{}])
        };
        TestBed.configureTestingModule({
            providers: [
                {provide: LinkService, useValue: mockLinkService},
                {provide: Router, useValue: mockRouter},
                {provide: ActivatedRoute, useValue: mockActivatedRoute}
            ]
        });
    });

    beforeEach(inject([LinkService, Router, ActivatedRoute],
        (
            linkService: LinkService,
            router: Router,
            route: ActivatedRoute) => {
            underTest = new LinkDetailsComponent(linkService, router, route);
        }));

    it('Method getLinkDetails SHOULD set correct link data WHEN called', () => {
        // given
        const creativeId = 1234;
        const name = 'test';
        const url = 'url';
        const link: Link = new Link(creativeId, name, url);
        spyOn(mockLinkService, 'getLinkDetails').and.returnValue(Observable.of(link));
        spyOn(mockLinkService, 'getCurrentSiteId').and.stub();

        // when
        underTest.getLinkDetails(creativeId);

        // then
        expect(underTest.link).toEqual(link);
        expect(underTest.name).toEqual(name);
        expect(underTest.linkUrl).toEqual(url);
        expect(mockLinkService.getCurrentSiteId).toHaveBeenCalled();
    });

    it('Method getCreativeIdFromPathParam SHOULD set correct creativeId WHEN called', () => {
        // when
        underTest.getCreativeIdFromPathParam();

        // then
        expect(underTest.creativeId).toBe(1);
    });
});
