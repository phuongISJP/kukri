/**
 * ThresholdDisplay Tests
 * Testing threshold display components for CFD rules
 */

import React from 'react';
import {render, screen, within} from '@testing-library/react';
import {ThresholdBadge, ThresholdCell, ThresholdsCell} from '../ThresholdDisplay';
import {ThresholdSource} from '@/types/cfd';
import type { CFDDisplayLabel } from '@/constants/cfd';


jest.mock('@/components/ui/tooltip', () => ({
    Tooltip: ({children}: any) => <div>{children}</div>,
    TooltipContent: ({children, 'data-testid': testId}: any) => (
        <div data-testid={testId}>{children}</div>
    ),
    TooltipProvider: ({children}: any) => <div>{children}</div>,
    TooltipTrigger: ({children}: any) => <div>{children}</div>,
}));


jest.mock('@/components/ui/badge', () => ({
    Badge: ({children, variant, className, 'data-testid': testId}: any) => (
        <div data-testid={testId} className={className} data-variant={variant}>
            {children}
        </div>
    ),
}));


jest.mock('@/utils/testId', () => ({
    getTestId: (value: string) => ({ 'data-testid': value }),
    getTestIdValue: (value: string) => value,
}));

describe('ThresholdBadge', () => {
    const defaultThreshold: ThresholdSource = {
        value: 100,
        source: 'Global',
        inherited: false,
    };

    const defaultProps = {
        configurationId: 'test-rule',
        type: 'minute' as const,
        threshold: defaultThreshold,
    };

    describe('Basic rendering', () => {
        it('SHOULD render minute threshold badge WHEN type is minute  ', () => {
            // when
            render(<ThresholdBadge {...defaultProps} />);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(badge).toBeInTheDocument();
            expect(within(badge).getByText(/Min: 100/)).toBeInTheDocument();
        });

        it('SHOULD render hour threshold badge WHEN type is hour  ', () => {
            // when
            render(<ThresholdBadge {...defaultProps} type="hour"/>);

            // then
            const badge = screen.getByTestId('threshold-hour-test-rule');
            expect(badge).toBeInTheDocument();
            expect(within(badge).getByText(/Hour: 100/)).toBeInTheDocument();
        });

        it('SHOULD render day threshold badge WHEN type is day  ', () => {
            // when
            render(<ThresholdBadge {...defaultProps} type="day"/>);

            // then
            const badge = screen.getByTestId('threshold-day-test-rule');
            expect(badge).toBeInTheDocument();
            expect(within(badge).getByText(/Day: 100/)).toBeInTheDocument();
        });

        it('SHOULD format large numbers with locale formatting  ', () => {
            // given
            const largeThreshold = {...defaultThreshold, value: 1000000};

            // when
            render(<ThresholdBadge {...defaultProps} threshold={largeThreshold}/>);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(within(badge).getByText(/1,000,000/)).toBeInTheDocument();
        });

        it('SHOULD display dash WHEN threshold value is null  ', () => {
            // given
            const nullThreshold = {...defaultThreshold, value: null};

            // when
            render(<ThresholdBadge {...defaultProps} threshold={nullThreshold}/>);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(within(badge).getByText(/Min: -/)).toBeInTheDocument();
        });
    });

    describe('Badge variants', () => {
        it('SHOULD use default variant WHEN not inherited and no conflict  ', () => {
            // when
            render(<ThresholdBadge {...defaultProps} />);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(badge).toHaveAttribute('data-variant', 'default');
            expect(badge).toHaveClass('font-medium');
        });

        it('SHOULD use secondary variant and italic style WHEN inherited  ', () => {
            // given
            const inheritedThreshold = {...defaultThreshold, inherited: true};

            // when
            render(<ThresholdBadge {...defaultProps} threshold={inheritedThreshold}/>);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(badge).toHaveAttribute('data-variant', 'secondary');
            expect(badge).toHaveClass('italic');
        });

        it('SHOULD use destructive variant WHEN has conflict  ', () => {
            // when
            render(<ThresholdBadge {...defaultProps} hasConflict={true}/>);

            // then
            const badge = screen.getByTestId('threshold-minute-test-rule');
            expect(badge).toHaveAttribute('data-variant', 'destructive');
            expect(badge).toHaveClass('border-red-500');
        });

        it('SHOULD show conflict indicator WHEN has conflict WHEN condition is met', () => {
            // when
            render(<ThresholdBadge {...defaultProps} hasConflict={true}/>);

            // then
            expect(screen.getByTestId('conflict-indicator-test-rule')).toBeInTheDocument();
            expect(screen.getByTestId('conflict-indicator-test-rule')).toHaveTextContent('⚠️');
        });
    });

    describe('Tooltip content', () => {
        it('SHOULD display threshold details in tooltip WHEN condition is met', () => {
            // when
            render(<ThresholdBadge {...defaultProps} />);

            // then
            const tooltip = screen.getByTestId('threshold-tooltip');
            expect(tooltip).toHaveTextContent('Min: 100');
            expect(tooltip).toHaveTextContent('Source: Global Override');
        });

        it('SHOULD display inherited source in tooltip WHEN condition is met', () => {
            // given
            const inheritedThreshold: ThresholdSource = {
                value: 200,
                source: 'Campaign',
                inherited: true,
                configurationId: 'campaign-456',
            };

            // when
            render(<ThresholdBadge {...defaultProps} threshold={inheritedThreshold}/>);

            // then
            const tooltip = screen.getByTestId('threshold-tooltip');
            expect(tooltip).toHaveTextContent('Inherited from Campaign');
        });

        it('SHOULD display conflict warning in tooltip WHEN condition is met', () => {
            // when
            render(<ThresholdBadge {...defaultProps} hasConflict={true}/>);

            // then
            const tooltip = screen.getByTestId('conflict-tooltip');
            expect(tooltip).toHaveTextContent('⚠️ This threshold conflicts with other thresholds');
        });

        it('SHOULD not display rule ID WHEN not provided WHEN condition is met', () => {
            // given
            const thresholdWithoutRuleId = {...defaultThreshold, configurationId: undefined};

            // when
            render(<ThresholdBadge {...defaultProps} threshold={thresholdWithoutRuleId}/>);

            // then
            const tooltip = screen.getByTestId('threshold-tooltip');
            expect(tooltip).not.toHaveTextContent('Rule ID:');
        });
    });
});

describe('ThresholdCell', () => {
    const defaultThreshold: ThresholdSource = {
        value: 500,
        source: 'Global',
        inherited: false,
        configurationId: 'global-123',
    };

    const defaultProps = {
        configurationId: 'cell-rule',
        type: 'hour' as const,
        threshold: defaultThreshold,
    };

    describe('Cell rendering and styling', () => {
        it('SHOULD render threshold cell with value and source WHEN condition is met', () => {
            // when
            render(<ThresholdCell {...defaultProps} />);

            // then
            expect(screen.getByTestId('threshold-hour-cell-rule')).toBeInTheDocument();
            expect(screen.getByText('500')).toBeInTheDocument();
            expect(screen.getByTestId('source-indicator-cell-rule')).toHaveTextContent('Global Override');
        });

        it('SHOULD apply overridden styles WHEN not inherited WHEN condition is met', () => {
            // when
            render(<ThresholdCell {...defaultProps} />);

            // then
            const cell = screen.getByTestId('threshold-hour-cell-rule');
            expect(cell).toHaveClass('overridden-value', 'text-gray-900', 'font-medium');
        });

        it('SHOULD apply inherited styles WHEN inherited WHEN condition is met', () => {
            // given
            const inheritedThreshold = {...defaultThreshold, inherited: true};

            // when
            render(<ThresholdCell {...defaultProps} threshold={inheritedThreshold}/>);

            // then
            const cell = screen.getByTestId('threshold-hour-cell-rule');
            expect(cell).toHaveClass('inherited-value', 'text-gray-600', 'italic');
        });

        it('SHOULD apply conflict styles WHEN has conflict WHEN condition is met', () => {
            // when
            render(<ThresholdCell {...defaultProps} hasConflict={true}/>);

            // then
            const cell = screen.getByTestId('threshold-hour-cell-rule');
            expect(cell).toHaveClass('bg-red-50', 'border', 'border-red-200', 'text-red-800');
            expect(screen.getByTestId('conflict-indicator-cell-rule')).toBeInTheDocument();
        });

        it('SHOULD capitalize type label correctly WHEN condition is met', () => {
            // when
            render(<ThresholdCell {...defaultProps} type="minute"/>);

            // then
            const tooltip = screen.getByTestId('threshold-tooltip');
            expect(tooltip).toHaveTextContent('Minute: 500');
        });
    });
});

describe('ThresholdsCell', () => {
    const createThreshold = (value: number, source: CFDDisplayLabel, inherited: boolean = false): ThresholdSource => ({
        value,
        source,
        inherited,
        configurationId: `${source.toLowerCase()}-id`,
    });

    const defaultThresholds = {
        minute: createThreshold(60, 'Global'),
        hour: createThreshold(3600, 'Campaign', true),
        day: createThreshold(86400, 'Global'),
    };

    const defaultProps = {
        configurationId: 'multi-rule',
        thresholds: defaultThresholds,
    };

    describe('Multiple thresholds rendering', () => {
        it('SHOULD render all three threshold badges WHEN condition is met', () => {
            // when
            render(<ThresholdsCell {...defaultProps} />);

            // then
            expect(screen.getByTestId('thresholds-cell-multi-rule')).toBeInTheDocument();
            expect(screen.getByTestId('threshold-minute-multi-rule')).toBeInTheDocument();
            expect(screen.getByTestId('threshold-hour-multi-rule')).toBeInTheDocument();
            expect(screen.getByTestId('threshold-day-multi-rule')).toBeInTheDocument();
        });

        it('SHOULD display correct values for each threshold WHEN condition is met', () => {
            // when
            render(<ThresholdsCell {...defaultProps} />);

            // then
            const minuteBadge = screen.getByTestId('threshold-minute-multi-rule');
            const hourBadge = screen.getByTestId('threshold-hour-multi-rule');
            const dayBadge = screen.getByTestId('threshold-day-multi-rule');

            expect(within(minuteBadge).getByText(/Min: 60/)).toBeInTheDocument();
            expect(within(hourBadge).getByText(/Hour: 3,600/)).toBeInTheDocument();
            expect(within(dayBadge).getByText(/Day: 86,400/)).toBeInTheDocument();
        });

        it('SHOULD apply conflict state to all badges WHEN hasConflict is true WHEN condition is met', () => {
            // when
            render(<ThresholdsCell {...defaultProps} hasConflict={true}/>);

            // then
            const badges = [
                screen.getByTestId('threshold-minute-multi-rule'),
                screen.getByTestId('threshold-hour-multi-rule'),
                screen.getByTestId('threshold-day-multi-rule'),
            ];

            badges.forEach(badge => {
                expect(badge).toHaveAttribute('data-variant', 'destructive');
            });
        });

        it('SHOULD apply correct variant based on inheritance WHEN condition is met', () => {
            // when
            render(<ThresholdsCell {...defaultProps} />);

            // then
            expect(screen.getByTestId('threshold-minute-multi-rule')).toHaveAttribute('data-variant', 'default');
            expect(screen.getByTestId('threshold-hour-multi-rule')).toHaveAttribute('data-variant', 'secondary');
            expect(screen.getByTestId('threshold-day-multi-rule')).toHaveAttribute('data-variant', 'default');
        });
    });

    describe('Edge cases', () => {
        it('SHOULD handle null values in thresholds WHEN condition is met', () => {
            // given
            const nullThresholds = {
                minute: {...createThreshold(0, 'Site-Specific'), value: null},
                hour: {...createThreshold(0, 'Campaign'), value: null},
                day: {...createThreshold(0, 'Global'), value: null},
            };

            // when
            render(<ThresholdsCell {...defaultProps} thresholds={nullThresholds}/>);

            // then
            const minuteBadge = screen.getByTestId('threshold-minute-multi-rule');
            const hourBadge = screen.getByTestId('threshold-hour-multi-rule');
            const dayBadge = screen.getByTestId('threshold-day-multi-rule');

            expect(within(minuteBadge).getByText(/Min: -/)).toBeInTheDocument();
            expect(within(hourBadge).getByText(/Hour: -/)).toBeInTheDocument();
            expect(within(dayBadge).getByText(/Day: -/)).toBeInTheDocument();
        });

        it('SHOULD handle zero values correctly WHEN condition is met', () => {
            // given
            const zeroThresholds = {
                minute: createThreshold(0, 'Site-Specific'),
                hour: createThreshold(0, 'Campaign'),
                day: createThreshold(0, 'Global'),
            };

            // when
            render(<ThresholdsCell {...defaultProps} thresholds={zeroThresholds}/>);

            // then
            const minuteBadge = screen.getByTestId('threshold-minute-multi-rule');
            const hourBadge = screen.getByTestId('threshold-hour-multi-rule');
            const dayBadge = screen.getByTestId('threshold-day-multi-rule');

            expect(within(minuteBadge).getByText(/Min: 0/)).toBeInTheDocument();
            expect(within(hourBadge).getByText(/Hour: 0/)).toBeInTheDocument();
            expect(within(dayBadge).getByText(/Day: 0/)).toBeInTheDocument();
        });

        it('SHOULD handle special characters in rule ID WHEN condition is met', () => {
            // when
            render(<ThresholdsCell {...defaultProps} configurationId="rule@123#special"/>);

            // then
            expect(screen.getByTestId('thresholds-cell-rule@123#special')).toBeInTheDocument();
            expect(screen.getByTestId('threshold-minute-rule@123#special')).toBeInTheDocument();
        });
    });
});
