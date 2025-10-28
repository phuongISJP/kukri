/**
 * PagesService Tests
 * Tests for page title management service using BehaviorSubject
 */

import { TestBed } from '@angular/core/testing';
import { PagesService } from './pages.service';

describe('PagesService Test', () => {
    let underTest: PagesService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [PagesService]
        });
        underTest = TestBed.inject(PagesService);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method pageTitle SHOULD initialize with empty string WHEN service is created', () => {
        // then
        expect(underTest.pageTitle.value).toBe('');
    });

    it('Method pageTitle$ SHOULD emit value through observable WHEN pageTitle is updated', (done) => {
        // given
        const testTitle = 'Test Page Title';
        
        // when
        underTest.pageTitle$.subscribe(title => {
            if (title === testTitle) {
                // then
                expect(title).toBe(testTitle);
                done();
            }
        });

        underTest.pageTitle.next(testTitle);
    });

    it('Method pageTitle.next SHOULD update pageTitle value WHEN called', () => {
        // given
        const newTitle = 'New Title';

        // when
        underTest.pageTitle.next(newTitle);

        // then
        expect(underTest.pageTitle.value).toBe(newTitle);
    });

    it('Method pageTitle SHOULD handle multiple updates WHEN changed multiple times', () => {
        // given
        const titles = ['Title 1', 'Title 2', 'Title 3'];
        const receivedTitles: string[] = [];

        underTest.pageTitle$.subscribe(title => {
            receivedTitles.push(title);
        });

        // when
        titles.forEach(title => underTest.pageTitle.next(title));

        // then
        expect(receivedTitles).toContain('Title 1');
        expect(receivedTitles).toContain('Title 2');
        expect(receivedTitles).toContain('Title 3');
    });
});
