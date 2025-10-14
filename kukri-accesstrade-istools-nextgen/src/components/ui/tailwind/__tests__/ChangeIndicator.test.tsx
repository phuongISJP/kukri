/**
 * ChangeIndicator Tests
 * Tests change indicator component for displaying rank changes with visual indicators
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import {ChangeIndicator, RankComparison} from '../../ChangeIndicator';

describe('ChangeIndicator', () => {
  describe('Change type variants', () => {
    it('SHOULD render PROMOTED indicator with green styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('bg-green-100');
      expect(indicator.className).toContain('text-green-800');
      expect(indicator.className).toContain('border-green-200');
      expect(screen.getByText('↗')).toBeInTheDocument();
    });

    it('SHOULD render DEMOTED indicator with red styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="DEMOTED" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('bg-red-100');
      expect(indicator.className).toContain('text-red-800');
      expect(indicator.className).toContain('border-red-200');
      expect(screen.getByText('↘')).toBeInTheDocument();
    });

    it('SHOULD render NEW indicator with blue styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="NEW" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('bg-blue-100');
      expect(indicator.className).toContain('text-blue-800');
      expect(indicator.className).toContain('border-blue-200');
      expect(screen.getByText('✦')).toBeInTheDocument();
    });

    it('SHOULD render NO_CHANGE indicator with gray styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="NO_CHANGE" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('bg-gray-100');
      expect(indicator.className).toContain('text-gray-800');
      expect(indicator.className).toContain('border-gray-200');
      expect(screen.getByText('→')).toBeInTheDocument();
    });
  });

  describe('Change type labels', () => {
    it('SHOULD display Promotion label WHEN changeType is PROMOTED WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="PROMOTED" />);


      // then
      expect(screen.getByText('Promotion')).toBeInTheDocument();
    
    });

    it('SHOULD display Demotion label WHEN changeType is DEMOTED WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="DEMOTED" />);


      // then
      expect(screen.getByText('Demotion')).toBeInTheDocument();
    
    });

    it('SHOULD display Initial Rank label WHEN changeType is NEW WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="NEW" />);


      // then
      expect(screen.getByText('Initial Rank')).toBeInTheDocument();
    
    });

    it('SHOULD display No Change label WHEN changeType is NO_CHANGE WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="NO_CHANGE" />);


      // then
      expect(screen.getByText('No Change')).toBeInTheDocument();
    
    });
  });

  describe('Size variants', () => {
    it('SHOULD apply medium size by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('px-2');
      expect(indicator.className).toContain('py-1');
      expect(indicator.className).toContain('text-sm');
    });

    it('SHOULD apply small size WHEN size is sm WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" size="sm" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('px-1.5');
      expect(indicator.className).toContain('py-0.5');
      expect(indicator.className).toContain('text-xs');
    });

    it('SHOULD apply large size WHEN size is lg WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" size="lg" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('px-2.5');
      expect(indicator.className).toContain('py-1.5');
      expect(indicator.className).toContain('text-base');
    });
  });

  describe('showText prop', () => {
    it('SHOULD show text by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="PROMOTED" />);


      // then
      expect(screen.getByText('Promotion')).toBeInTheDocument();
      expect(screen.getByText('↗')).toBeInTheDocument();
    
    });

    it('SHOULD show text WHEN showText is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="DEMOTED" showText={true

      // then
      // Add assertions here
    } />);

      expect(screen.getByText('Demotion')).toBeInTheDocument();
    });

    it('SHOULD hide text WHEN showText is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="PROMOTED" showText={false

      // then
      // Add assertions here
    } />);

      expect(screen.queryByText('Promotion')).not.toBeInTheDocument();
      expect(screen.getByText('↗')).toBeInTheDocument();
    });
  });

  describe('Rank values and tooltip', () => {
    it('SHOULD display basic tooltip WHEN no rank values provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveAttribute('title', 'Promotion');
    });

    it('SHOULD display tooltip with rank change WHEN both ranks provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator
          changeType="PROMOTED"
          currentRank={5}
          previousRank={10}
        />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveAttribute('title', 'Promotion: 10 → 5');
    });

    it('SHOULD display tooltip with rank change for demotion WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator
          changeType="DEMOTED"
          currentRank={15}
          previousRank={8}
        />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveAttribute('title', 'Demotion: 8 → 15');
    });

    it('SHOULD not show rank change WHEN only currentRank provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator
          changeType="PROMOTED"
          currentRank={5}
        />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveAttribute('title', 'Promotion');
    });

    it('SHOULD not show rank change WHEN only previousRank provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator
          changeType="PROMOTED"
          previousRank={10}
        />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveAttribute('title', 'Promotion');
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
        <ChangeIndicator changeType="PROMOTED" className="custom-indicator" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveClass('custom-indicator');
    });

    it('SHOULD merge custom className with default classes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" className="my-class" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveClass('my-class');
      expect(indicator.className).toContain('inline-flex');
      expect(indicator.className).toContain('rounded');
    });
  });

  describe('Base styles', () => {
    it('SHOULD apply base indicator styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('inline-flex');
      expect(indicator.className).toContain('items-center');
      expect(indicator.className).toContain('gap-1');
      expect(indicator.className).toContain('rounded');
      expect(indicator.className).toContain('border');
      expect(indicator.className).toContain('font-medium');
    });

    it('SHOULD apply icon styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ChangeIndicator changeType="PROMOTED" />
      );

      const icon = container.querySelector('.font-semibold');
      expect(icon).toBeInTheDocument();
      expect(icon?.className).toContain('text-green-600');
    });
  });

  describe('Text display logic', () => {
    it('SHOULD use changeTextMapping for text WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="NEW" />);

      // then
      expect(screen.getByText('Initial Rank')).toBeInTheDocument();
    
    });

    it('SHOULD fall back to label WHEN not in mapping WHEN condition is met', () => {

      
      // given
      // No setup required

      // when
render(<ChangeIndicator changeType="PROMOTED" />);

      // then
      expect(screen.getByText('Promotion')).toBeInTheDocument();
    
    });
  });
});

describe('RankComparison', () => {
  describe('Basic rendering', () => {
    it('SHOULD render ChangeIndicator with rank values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <RankComparison currentRank={5} previousRank={10} />
      );

      expect(container.firstChild).toBeInTheDocument();
    });

    it('SHOULD use NO_CHANGE as default changeType WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <RankComparison currentRank={5} previousRank={5} />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('bg-gray-100');
      expect(screen.getByText('→')).toBeInTheDocument();
    });

    it('SHOULD use provided changeType WHEN specified WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <RankComparison
          currentRank={5

      // then
      // Add assertions here
    }
          previousRank={10}
          changeType="PROMOTED"
        />
      );

      expect(screen.getByText('↗')).toBeInTheDocument();
      expect(screen.getByText('Promotion')).toBeInTheDocument();
    });

    it('SHOULD pass size prop to ChangeIndicator WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <RankComparison currentRank={5} previousRank={10} size="lg" />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator.className).toContain('px-2.5');
      expect(indicator.className).toContain('text-base');
    });

    it('SHOULD pass className prop to ChangeIndicator WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <RankComparison
          currentRank={5}
          previousRank={10}
          className="custom-comparison"
        />
      );

      const indicator = container.firstChild as HTMLElement;
      expect(indicator).toHaveClass('custom-comparison');
    });

    it('SHOULD handle null rank values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <RankComparison currentRank={null} previousRank={null} />
      );

      expect(container.firstChild).toBeInTheDocument();
      expect(screen.getByText('No Change')).toBeInTheDocument();
    });

    it('SHOULD always show text in RankComparison WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <RankComparison currentRank={5

      // then
      // Add assertions here
    } previousRank={10} changeType="PROMOTED" />
      );


      expect(screen.getByText('Promotion')).toBeInTheDocument();
    });
  });
});
