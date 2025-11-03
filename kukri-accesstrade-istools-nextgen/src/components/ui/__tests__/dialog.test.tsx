/**
 * Dialog Tests
 * Tests Radix UI dialog component with portal rendering and accessibility
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../dialog';

describe('Dialog Components', () => {
  describe('Dialog root', () => {
    it('SHOULD render dialog root component WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(
        <Dialog>
          <DialogTrigger>Open</DialogTrigger>
        </Dialog>
      );

      // then
      expect(container).toBeInTheDocument();
    });

    it('SHOULD accept open prop WHEN open prop is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(
        <Dialog open={false}>
          <DialogTrigger>Open</DialogTrigger>
        </Dialog>
      );

      // then
      expect(container).toBeInTheDocument();
    });

    it('SHOULD render with open state WHEN open prop is true WHEN condition is met', () => {
      // given
      // No setup required

      // when
      render(
        <Dialog open>
          <DialogTrigger>Trigger</DialogTrigger>
          <DialogContent>Content</DialogContent>
        </Dialog>
      );

      // then
      expect(screen.getByText('Content')).toBeInTheDocument();
    });
  });

  describe('DialogTrigger', () => {
    it('SHOULD render trigger button WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Dialog>
          <DialogTrigger>Open Dialog</DialogTrigger>
        </Dialog>
      );


      // then
      expect(screen.getByText('Open Dialog')).toBeInTheDocument();
    
    });

    it('SHOULD render trigger as button by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Dialog>
          <DialogTrigger>Click Me</DialogTrigger>
        </Dialog>
      );

      const trigger = getByText('Click Me');
      expect(trigger.tagName).toBe('BUTTON');
    });
  });

  describe('DialogContent', () => {
    it('SHOULD render content with close button WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Dialog open>
          <DialogContent>
            <p>Dialog Content</p>
          </DialogContent>
        </Dialog>
      );


      // then
      expect(screen.getByText('Dialog Content')).toBeInTheDocument();
      expect(screen.getByText('Close')).toBeInTheDocument();
    
    });

    it('SHOULD have correct display name WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(DialogContent.displayName).toBe('DialogContent');
    
    });
  });

  describe('DialogHeader', () => {
    it('SHOULD render header div WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <DialogHeader>
          <p>Header Content</p>
        </DialogHeader>
      );

      const header = getByText('Header Content').parentElement;
      expect(header).toBeInTheDocument();
    });

    it('SHOULD apply header styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <DialogHeader>
          <p>Header</p>
        </DialogHeader>
      );

      const header = getByText('Header').parentElement;
      expect(header?.className).toContain('flex');
      expect(header?.className).toContain('flex-col');
      expect(header?.className).toContain('space-y-1.5');
    });

    it('SHOULD have correct display name WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(DialogHeader.displayName).toBe('DialogHeader');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <DialogHeader className="custom-header">
          <p>Header</p>
        </DialogHeader>
      );

      const header = container.firstChild as HTMLElement;
      expect(header).toHaveClass('custom-header');
    });
  });

  describe('DialogFooter', () => {
    it('SHOULD render footer div WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <DialogFooter>
          <p>Footer Content</p>
        </DialogFooter>
      );

      const footer = getByText('Footer Content').parentElement;
      expect(footer).toBeInTheDocument();
    });

    it('SHOULD apply footer styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <DialogFooter>
          <p>Footer</p>
        </DialogFooter>
      );

      const footer = getByText('Footer').parentElement;
      expect(footer?.className).toContain('flex');
      expect(footer?.className).toContain('flex-col-reverse');
    });

    it('SHOULD have correct display name WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(DialogFooter.displayName).toBe('DialogFooter');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <DialogFooter className="custom-footer">
          <p>Footer</p>
        </DialogFooter>
      );

      const footer = container.firstChild as HTMLElement;
      expect(footer).toHaveClass('custom-footer');
    });
  });

  describe('DialogTitle', () => {
    it('SHOULD render title within dialog WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Dialog open>
          <DialogContent>
            <DialogTitle>Dialog Title</DialogTitle>
          </DialogContent>
        </Dialog>
      );


      // then
      expect(screen.getByText('Dialog Title')).toBeInTheDocument();
    
    });

    it('SHOULD apply title styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Dialog open>
          <DialogContent>
            <DialogTitle>Title</DialogTitle>
          </DialogContent>
        </Dialog>
      );

      const title = getByText('Title');
      expect(title.className).toContain('text-lg');
      expect(title.className).toContain('font-semibold');
      expect(title.className).toContain('leading-none');
      expect(title.className).toContain('tracking-tight');
    });

    it('SHOULD have correct display name WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(DialogTitle.displayName).toBe('DialogTitle');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Dialog open>
          <DialogContent>
            <DialogTitle className="custom-title">Title</DialogTitle>
          </DialogContent>
        </Dialog>
      );

      const title = getByText('Title');
      expect(title).toHaveClass('custom-title');
    });
  });

  describe('DialogDescription', () => {
    it('SHOULD render description within dialog WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Dialog open>
          <DialogContent>
            <DialogDescription>Dialog description text</DialogDescription>
          </DialogContent>
        </Dialog>
      );


      // then
      expect(screen.getByText('Dialog description text')).toBeInTheDocument();
    
    });

    it('SHOULD apply description styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Dialog open>
          <DialogContent>
            <DialogDescription>Description</DialogDescription>
          </DialogContent>
        </Dialog>
      );

      const description = getByText('Description');
      expect(description.className).toContain('text-sm');
      expect(description.className).toContain('text-muted-foreground');
    });

    it('SHOULD have correct display name WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(DialogDescription.displayName).toBe('DialogDescription');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Dialog open>
          <DialogContent>
            <DialogDescription className="custom-description">
              Description
            </DialogDescription>
          </DialogContent>
        </Dialog>
      );

      const description = getByText('Description');
      expect(description).toHaveClass('custom-description');
    });
  });

  describe('Complete dialog structure', () => {
    it('SHOULD render complete dialog with all subcomponents WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Dialog open>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Action</DialogTitle>
              <DialogDescription>
                Are you sure you want to proceed?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <button>Cancel</button>
              <button>Confirm</button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      );


      // then
      expect(screen.getByText('Confirm Action')).toBeInTheDocument();
      expect(screen.getByText('Are you sure you want to proceed?')).toBeInTheDocument();
      expect(screen.getByText('Cancel')).toBeInTheDocument();
      expect(screen.getByText('Confirm')).toBeInTheDocument();
      expect(screen.getByText('Close')).toBeInTheDocument();
    
    });
  });
});
