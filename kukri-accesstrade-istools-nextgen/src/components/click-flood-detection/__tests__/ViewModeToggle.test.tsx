/**
 * ViewModeToggle Tests
 * Tests view mode toggle component for switching between list and grid views
 */

import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import ViewModeToggle from '../ViewModeToggle';

describe('ViewModeToggle', () => {
    const mockOnViewModeChange = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Basic rendering', () => {
        it('SHOULD render both view mode buttons WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            expect(screen.getByLabelText('Group View')).toBeInTheDocument();
            expect(screen.getByLabelText('List View')).toBeInTheDocument();
        });

        it('SHOULD render group button with grid icon WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange}/>
            );

            const groupButton = screen.getByLabelText('Group View');
            const svg = groupButton.querySelector('svg');
            expect(svg).toBeInTheDocument();
        });

        it('SHOULD render list button with list icon WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange}/>
            );

            const listButton = screen.getByLabelText('List View');
            const svg = listButton.querySelector('svg');
            expect(svg).toBeInTheDocument();
        });
    });

    describe('View mode state', () => {
        it('SHOULD highlight group button WHEN viewMode is group WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            expect(groupButton.className).toContain('bg-primary-50');
            expect(groupButton.className).toContain('text-primary-700');
            expect(groupButton.className).toContain('border-primary-300');
        });

        it('SHOULD highlight list button WHEN viewMode is list WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const listButton = screen.getByLabelText('List View');
            expect(listButton.className).toContain('bg-primary-50');
            expect(listButton.className).toContain('text-primary-700');
            expect(listButton.className).toContain('border-primary-300');
        });

        it('SHOULD not highlight group button WHEN viewMode is list WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            expect(groupButton.className).not.toContain('bg-primary-50');
            expect(groupButton.className).toContain('text-gray-600');
        });

        it('SHOULD not highlight list button WHEN viewMode is group WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const listButton = screen.getByLabelText('List View');
            expect(listButton.className).not.toContain('bg-primary-50');
            expect(listButton.className).toContain('text-gray-600');
        });
    });

    describe('User interactions', () => {
        it('SHOULD call onViewModeChange with group WHEN group button is clicked WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            fireEvent.click(groupButton);

            expect(mockOnViewModeChange).toHaveBeenCalledTimes(1);
            expect(mockOnViewModeChange).toHaveBeenCalledWith('group');
        });

        it('SHOULD call onViewModeChange with list WHEN list button is clicked WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const listButton = screen.getByLabelText('List View');
            fireEvent.click(listButton);

            expect(mockOnViewModeChange).toHaveBeenCalledTimes(1);
            expect(mockOnViewModeChange).toHaveBeenCalledWith('list');
        });

        it('SHOULD allow clicking same button multiple times WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            fireEvent.click(groupButton);
            fireEvent.click(groupButton);

            expect(mockOnViewModeChange).toHaveBeenCalledTimes(2);
        });
    });

    describe('Hover tooltips', () => {
        it('SHOULD show tooltip WHEN group button is hovered WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange}/>
            );

            const groupButton = screen.getByLabelText('Group View');


            fireEvent.mouseEnter(groupButton);


            const tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).toBeInTheDocument();
            expect(tooltip).toHaveTextContent('Group View');
        });

        it('SHOULD hide tooltip WHEN group button is unhovered WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange}/>
            );

            const groupButton = screen.getByLabelText('Group View');


            fireEvent.mouseEnter(groupButton);
            fireEvent.mouseLeave(groupButton);


            const tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).not.toBeInTheDocument();
        });

        it('SHOULD show tooltip WHEN list button is hovered WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange}/>
            );

            const listButton = screen.getByLabelText('List View');


            fireEvent.mouseEnter(listButton);


            const tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).toBeInTheDocument();
            expect(tooltip).toHaveTextContent('List View');
        });

        it('SHOULD hide tooltip WHEN list button is unhovered WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange}/>
            );

            const listButton = screen.getByLabelText('List View');


            fireEvent.mouseEnter(listButton);
            fireEvent.mouseLeave(listButton);


            const tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).not.toBeInTheDocument();
        });

        it('SHOULD switch tooltip WHEN hovering between buttons WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange}/>
            );

            const groupButton = screen.getByLabelText('Group View');
            const listButton = screen.getByLabelText('List View');


            fireEvent.mouseEnter(groupButton);
            let tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).toHaveTextContent('Group View');


            fireEvent.mouseLeave(groupButton);
            fireEvent.mouseEnter(listButton);
            tooltip = container.querySelector('.absolute.bottom-full');
            expect(tooltip).toHaveTextContent('List View');
        });
    });

    describe('Custom className', () => {
        it('SHOULD accept and apply custom className WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle
                    viewMode="group"
                    onViewModeChange={mockOnViewModeChange}
                    className="custom-toggle"
                />
            );

            const toggle = container.firstChild as HTMLElement;
            expect(toggle).toHaveClass('custom-toggle');
        });

        it('SHOULD merge custom className with default classes WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle
                    viewMode="group"
                    onViewModeChange={mockOnViewModeChange}
                    className="my-class"
                />
            );

            const toggle = container.firstChild as HTMLElement;
            expect(toggle).toHaveClass('my-class');
            expect(toggle.className).toContain('inline-flex');
            expect(toggle.className).toContain('rounded-full');
        });
    });

    describe('Accessibility', () => {
        it('SHOULD have aria-label for group button WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            expect(groupButton).toHaveAttribute('aria-label', 'Group View');
        });

        it('SHOULD have aria-label for list button WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const listButton = screen.getByLabelText('List View');
            expect(listButton).toHaveAttribute('aria-label', 'List View');
        });

        it('SHOULD be keyboard accessible WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const listButton = screen.getByLabelText('List View');
            listButton.focus();

            expect(document.activeElement).toBe(listButton);
        });
    });

    describe('Styles', () => {
        it('SHOULD apply container styles WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange}/>
            );

            const toggle = container.firstChild as HTMLElement;
            expect(toggle.className).toContain('inline-flex');
            expect(toggle.className).toContain('rounded-full');
            expect(toggle.className).toContain('border');
            expect(toggle.className).toContain('bg-white');
            expect(toggle.className).toContain('px-1');
            expect(toggle.className).toContain('py-0.5');
        });

        it('SHOULD apply button base styles WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            const groupButton = screen.getByLabelText('Group View');
            expect(groupButton.className).toContain('inline-flex');
            expect(groupButton.className).toContain('items-center');
            expect(groupButton.className).toContain('justify-center');
            expect(groupButton.className).toContain('rounded-full');
            expect(groupButton.className).toContain('transition-all');
        });
    });

    describe('Test IDs', () => {
        it('SHOULD have test id for group button WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="group" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            expect(screen.getByTestId('view-mode-group')).toBeInTheDocument();
        });

        it('SHOULD have test id for list button WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <ViewModeToggle viewMode="list" onViewModeChange={mockOnViewModeChange

      // then
      // Add assertions here
    }/>
            );

            expect(screen.getByTestId('view-mode-list')).toBeInTheDocument();
        });
    });
});
