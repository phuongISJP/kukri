/**
 * Pagination Tests
 * Tests pagination component with page navigation and boundary handling
 */

import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import Pagination from '../../Pagination';

describe('Pagination', () => {
  const mockOnPageChange = jest.fn();
  const defaultPagination = {
    currentPage: 1,
    totalPages: 10,
    pageSize: 10,
    totalRecords: 100,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render pagination component WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(container.firstChild).toBeInTheDocument();
    });

    it('SHOULD display total records count WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={defaultPagination

      // then
      // Add assertions here
    }
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText(/100 items/)).toBeInTheDocument();
    });

    it('SHOULD display current page info WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={defaultPagination

      // then
      // Add assertions here
    }
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('Page 1 of 10')).toBeInTheDocument();
    });

    it('SHOULD use custom itemName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={defaultPagination

      // then
      // Add assertions here
    }
          onPageChange={mockOnPageChange}
          itemName="products"
        />
      );

      expect(screen.getByText(/products/)).toBeInTheDocument();
    });
  });

  describe('Page size selector', () => {
    it('SHOULD render page size dropdown WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const select = container.querySelector('select');
      expect(select).toBeInTheDocument();
      expect(select).toHaveValue('10');
    });

    it('SHOULD use default page size options [10, 25, 50, 100] WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const options = container.querySelectorAll('option');
      expect(options).toHaveLength(4);
      expect(options[0]).toHaveValue('10');
      expect(options[1]).toHaveValue('25');
      expect(options[2]).toHaveValue('50');
      expect(options[3]).toHaveValue('100');
    });

    it('SHOULD use custom page size options WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
          pageSizeOptions={[5, 15, 30]}
        />
      );

      const options = container.querySelectorAll('option');
      expect(options).toHaveLength(3);
      expect(options[0]).toHaveValue('5');
      expect(options[1]).toHaveValue('15');
      expect(options[2]).toHaveValue('30');
    });

    it('SHOULD call onPageChange with page 1 WHEN page size changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const select = container.querySelector('select') as HTMLSelectElement;
      fireEvent.change(select, { target: { value: '25' } });

      expect(mockOnPageChange).toHaveBeenCalledWith(1, 25);
    });
  });

  describe('Navigation buttons', () => {
    it('SHOULD render all navigation buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThanOrEqual(4);
    });

    it('SHOULD disable first and previous buttons WHEN on first page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 1

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const firstButton = screen.getByTitle('First page');
      const prevButton = screen.getByTitle('Previous page');

      expect(firstButton).toBeDisabled();
      expect(prevButton).toBeDisabled();
    });

    it('SHOULD enable first and previous buttons WHEN not on first page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const firstButton = screen.getByTitle('First page');
      const prevButton = screen.getByTitle('Previous page');

      expect(firstButton).not.toBeDisabled();
      expect(prevButton).not.toBeDisabled();
    });

    it('SHOULD disable next and last buttons WHEN on last page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 10, totalPages: 10

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const nextButton = screen.getByTitle('Next page');
      const lastButton = screen.getByTitle('Last page');

      expect(nextButton).toBeDisabled();
      expect(lastButton).toBeDisabled();
    });

    it('SHOULD enable next and last buttons WHEN not on last page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const nextButton = screen.getByTitle('Next page');
      const lastButton = screen.getByTitle('Last page');

      expect(nextButton).not.toBeDisabled();
      expect(lastButton).not.toBeDisabled();
    });

    it('SHOULD go to first page WHEN first button is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const firstButton = screen.getByTitle('First page');
      fireEvent.click(firstButton);

      expect(mockOnPageChange).toHaveBeenCalledWith(1, 10);
    });

    it('SHOULD go to previous page WHEN previous button is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const prevButton = screen.getByTitle('Previous page');
      fireEvent.click(prevButton);

      expect(mockOnPageChange).toHaveBeenCalledWith(4, 10);
    });

    it('SHOULD go to next page WHEN next button is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const nextButton = screen.getByTitle('Next page');
      fireEvent.click(nextButton);

      expect(mockOnPageChange).toHaveBeenCalledWith(6, 10);
    });

    it('SHOULD go to last page WHEN last button is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ ...defaultPagination, currentPage: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const lastButton = screen.getByTitle('Last page');
      fireEvent.click(lastButton);

      expect(mockOnPageChange).toHaveBeenCalledWith(10, 10);
    });
  });

  describe('Page number calculation', () => {
    it('SHOULD calculate actual total pages from totalRecords and pageSize WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 999, pageSize: 10, totalRecords: 37

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('Page 1 of 4')).toBeInTheDocument();
    });

    it('SHOULD adjust current page WHEN it exceeds actual total pages WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 20, totalPages: 999, pageSize: 10, totalRecords: 37

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('Page 4 of 4')).toBeInTheDocument();
    });

    it('SHOULD show at least 1 page WHEN totalRecords is 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 0, pageSize: 10, totalRecords: 0

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
    });
  });

  describe('Page number display with ellipsis', () => {
    it('SHOULD show ellipsis WHEN many pages exist WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 10, totalPages: 50, pageSize: 10, totalRecords: 500

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const dots = screen.getAllByText('...');
      expect(dots.length).toBeGreaterThan(0);
    });

    it('SHOULD show page number buttons for nearby pages WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 5, totalPages: 20, pageSize: 10, totalRecords: 200

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('3')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('6')).toBeInTheDocument();
      expect(screen.getByText('7')).toBeInTheDocument();
    });

    it('SHOULD always show first page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 10, totalPages: 20, pageSize: 10, totalRecords: 200

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('SHOULD always show last page WHEN totalPages > 1 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 10, totalPages: 20, pageSize: 10, totalRecords: 200

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('20')).toBeInTheDocument();
    });

    it('SHOULD handle single page edge case WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 1, pageSize: 10, totalRecords: 5 }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();


      expect(screen.getByTitle('First page')).toBeDisabled();
      expect(screen.getByTitle('Last page')).toBeDisabled();
    });
  });

  describe('Page number button clicks', () => {
    it('SHOULD navigate to clicked page number WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 10, pageSize: 10, totalRecords: 100

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const page3Button = screen.getByText('3');
      fireEvent.click(page3Button);

      expect(mockOnPageChange).toHaveBeenCalledWith(3, 10);
    });

    it('SHOULD highlight current page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={{ currentPage: 5, totalPages: 10, pageSize: 10, totalRecords: 100 }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const buttons = screen.getAllByRole('button');
      const page5Button = buttons.find(btn => btn.textContent === '5');

      expect(page5Button?.className).toContain('bg-primary-600');
      expect(page5Button?.className).toContain('text-white');
    });

    it('SHOULD not highlight non-current pages WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 5, totalPages: 10, pageSize: 10, totalRecords: 100

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const page4Button = screen.getByText('4');
      expect(page4Button.className).not.toContain('bg-primary-600');
      expect(page4Button.className).toContain('border-gray-300');
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle single page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 1, pageSize: 10, totalRecords: 5

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();

      const firstButton = screen.getByTitle('First page');
      const lastButton = screen.getByTitle('Last page');

      expect(firstButton).toBeDisabled();
      expect(lastButton).toBeDisabled();
    });

    it('SHOULD handle large number of records WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 1000, pageSize: 50, totalRecords: 50000

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="records"
        />
      );


      expect(screen.getByText(/50,000 records/)).toBeInTheDocument();
    });

    it('SHOULD handle zero records WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 0, pageSize: 10, totalRecords: 0

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('0 of 0 items')).toBeInTheDocument();
      expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
    });

    it('SHOULD handle currentPage near start with ellipsis WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 2, totalPages: 20, pageSize: 10, totalRecords: 200

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
    });

    it('SHOULD handle currentPage near end with ellipsis WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Pagination
          pagination={{ currentPage: 19, totalPages: 20, pageSize: 10, totalRecords: 200

      // then
      // Add assertions here
     }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      expect(screen.getByText('20')).toBeInTheDocument();
      expect(screen.getByText('19')).toBeInTheDocument();
      expect(screen.getByText('18')).toBeInTheDocument();
    });
  });

  describe('Custom className', () => {
    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
          className="custom-pagination"
        />
      );

      const pagination = container.firstChild as HTMLElement;
      expect(pagination).toHaveClass('custom-pagination');
    });

    it('SHOULD merge custom className with defaults WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
          className="my-class"
        />
      );

      const pagination = container.firstChild as HTMLElement;
      expect(pagination).toHaveClass('my-class');
      expect(pagination.className).toContain('bg-gray-50');
      expect(pagination.className).toContain('border-t');
    });
  });

  describe('Responsive behavior', () => {
    it('SHOULD have mobile-specific classes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const layout = container.querySelector('.flex-col.sm\\:flex-row');
      expect(layout).toBeInTheDocument();
    });

    it('SHOULD hide page numbers on mobile WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={{ currentPage: 5, totalPages: 10, pageSize: 10, totalRecords: 100 }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const pageNumberContainer = container.querySelector('.hidden.sm\\:flex');
      expect(pageNumberContainer).toBeInTheDocument();
    });

    it('SHOULD have larger touch targets on mobile WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={defaultPagination}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      const firstButton = screen.getByTitle('First page');
      expect(firstButton.className).toContain('w-9');
      expect(firstButton.className).toContain('h-9');
      expect(firstButton.className).toContain('sm:w-8');
      expect(firstButton.className).toContain('sm:h-8');
    });
  });

  describe('Complete pagination flow', () => {
    it('SHOULD navigate through pages correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { rerender

      // then
      // Add assertions here
     } = render(
        <Pagination
          pagination={{ currentPage: 1, totalPages: 5, pageSize: 10, totalRecords: 50 }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );


      const nextButton = screen.getByTitle('Next page');
      fireEvent.click(nextButton);
      expect(mockOnPageChange).toHaveBeenCalledWith(2, 10);


      rerender(
        <Pagination
          pagination={{ currentPage: 2, totalPages: 5, pageSize: 10, totalRecords: 50 }}
          onPageChange={mockOnPageChange}
          itemName="items"
        />
      );

      expect(screen.getByText('Page 2 of 5')).toBeInTheDocument();
    });
  });
});
