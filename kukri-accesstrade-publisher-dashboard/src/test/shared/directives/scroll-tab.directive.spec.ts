import { ScrollTabDirective } from 'src/app/shared/directives/scroll-tab/scroll-tab.directive';

describe('ScrollTabDirective', () => {
    let hostElement: HTMLElement;
    let directive: ScrollTabDirective;

    beforeEach(() => {
        hostElement = document.createElement('div');
        directive = new ScrollTabDirective({ nativeElement: hostElement } as any);
    });

    it('Method onClick SHOULD scroll tab item into view WHEN event target matches selector', () => {
        // given
        const tabItem = document.createElement('div');
        tabItem.classList.add('tab-item');
        tabItem.scrollIntoView = jasmine.createSpy('scrollIntoView');

        hostElement.appendChild(tabItem);

        // when
        const event = { target: tabItem } as unknown as MouseEvent;
        directive.onClick(event);

        // then
        expect(tabItem.scrollIntoView).toHaveBeenCalledWith({
            behavior: 'smooth',
            block: 'center',
            inline: 'center'
        });
    });

    it('Method onTabChange SHOULD scroll active tab label WHEN selected index changes', () => {
        // given
        const activeTabLabel = document.createElement('div');
        activeTabLabel.classList.add('mat-tab-label-active');
        activeTabLabel.scrollIntoView = jasmine.createSpy('scrollIntoView');

        hostElement.appendChild(activeTabLabel);

        // when
        directive.onTabChange(1);

        // then
        expect(activeTabLabel.scrollIntoView).toHaveBeenCalledWith({
            behavior: 'smooth',
            block: 'center',
            inline: 'center'
        });
    });
});
