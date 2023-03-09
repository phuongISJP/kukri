import {TestBed, inject} from '@angular/core/testing';
import {Router} from '@angular/router';
import {LinkService} from 'src/app/shared/services';
import {Link} from 'src/app/shared/models';
import {CommonComponent} from '../../../../app/dashboard/links';

class MockRouter {
    navigate(...params): void {
    }
}

class MockLinkService {
    getCurrentSiteId(): string {
        return null;
    }

    setMessage() {
        return null;
    }
}

describe('CommonComponent', () => {
    let underTest: CommonComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();
    const link: Link = new Link(1, 'test', 'http://test.com');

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
            underTest = new CommonComponent(linkService, router);
        }));

    it('Method confirmLeaving SHOULD redirect to links list page WHEN isLeavingConfirmed is true', () => {
        // given
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockLinkService, 'setMessage').and.stub();

        // when
        underTest.confirmLeaving(true);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/links']);
    });

    it('Method confirmLeaving SHOULD close popup WHEN isLeavingConfirmed is false', () => {
        // when
        underTest.confirmLeaving(false);

        // then
        expect(underTest.showLeaveLinkPopup).toBeFalsy();
    });

    it('Method isChangedText SHOULD return true WHEN name OR linkUrl had changed ', () => {
        // given
        underTest.link = link;
        underTest.creativeId = 1;
        underTest.name = 'test1';

        // when
        const actual = underTest.isChangedText();

        // then
        expect(actual).toBeTruthy();
    });

    it('Method isChangedText SHOULD return false WHEN not change name AND linkUrl', () => {
        // given
        underTest.link = link;
        underTest.creativeId = 1;
        underTest.name = 'test';
        underTest.linkUrl = 'http://test.com';

        // when
        const actual = underTest.isChangedText();

        // then
        expect(actual).toBeFalsy();
    });
});
