import {inject, TestBed} from '@angular/core/testing';
import {LinkAddComponent} from '../../../../app/dashboard/links';
import {LinkService} from '../../../../app';
import {Router} from '@angular/router';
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

    addLink(): Observable<any> {
        return null;
    }

    updateLink(): Observable<any> {
        return null;
    }

    setMessage() {
        return null;
    }
};

describe('LinkAddComponent', () => {
    let underTest: LinkAddComponent;
    const mockRouter = new MockRouter();
    const mockLinkService = new MockLinkService();
    const id = 123;
    const linkURL = 'www.youtube.com';
    const name = 'test';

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
            underTest = new LinkAddComponent(linkService, router);
        }));

    it('Method submitLinkForm SHOULD redirect to links page WHEN added new link successfully', () => {
        // given
        underTest.isUpdate = false;
        spyOn(mockLinkService, 'addLink').and.returnValue(Observable.of(200));
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockLinkService, 'setMessage').and.stub();

        // when
        underTest.submitLinkForm();

        // then
        expect(underTest.isUpdate).toBeFalsy();
        expect(mockLinkService.addLink).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/links']);
    });

    it('Method submitLinkForm SHOULD show error message WHEN added new link failed', () => {
        // given
        underTest.isUpdate = false;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn(mockLinkService, 'addLink').and.returnValue(Observable.throwError('error occurred'));
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.submitLinkForm();

        // then
        expect(underTest.isUpdate).toBeFalsy();
        expect(underTest.isShowMessage).toBeTruthy();
        expect(underTest.errorMessage).toBe(underTest.failedMessage);
        expect(mockLinkService.addLink).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    });

    it('Method submitLinkForm SHOULD redirect to links page WHEN updated link successfully', () => {
        // given
        underTest.isUpdate = true;
        spyOn(mockLinkService, 'updateLink').and.returnValue(Observable.of(200));
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockLinkService, 'setMessage').and.stub();

        // when
        underTest.submitLinkForm();

        // then
        expect(underTest.isUpdate).toBeTruthy();
        expect(mockLinkService.updateLink).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/links']);
    });

    it('Method submitLinkForm SHOULD show error message WHEN updated link failed', () => {
        // given
        underTest.isUpdate = true;
        spyOn(mockLinkService, 'updateLink').and.returnValue(Observable.throwError('error occurred'));

        // when
        underTest.submitLinkForm();

        // then
        expect(underTest.isUpdate).toBeTruthy();
        expect(underTest.isShowMessage).toBeTruthy();
        expect(underTest.errorMessage).toBe(underTest.failedMessage);
        expect(mockLinkService.updateLink).toHaveBeenCalled();
    });
});
