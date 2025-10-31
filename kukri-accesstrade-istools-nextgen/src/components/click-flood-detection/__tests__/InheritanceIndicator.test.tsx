/**
 * InheritanceIndicator Tests
 * Testing inheritance chain display and warning indicators for CFD rules
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import {InheritanceIndicator} from '../InheritanceIndicator';


jest.mock('@/components/ui/tooltip', () => ({
    Tooltip: ({children}: any) => <div>{children}</div>,
    TooltipContent: ({children, 'data-testid': testId}: any) => (
        <div data-testid={testId}>{children}</div>
    ),
    TooltipProvider: ({children}: any) => <div>{children}</div>,
    TooltipTrigger: ({children}: any) => <div>{children}</div>,
}));


jest.mock('lucide-react', () => ({
    Info: ({className}: any) => <span className={className} data-testid="info-icon">Info</span>,
    AlertTriangle: ({className}: any) => <span className={className} data-testid="alert-icon">Alert</span>,
}));


jest.mock('@/utils/testId', () => ({
    getTestIdValue: (value: string) => value,
    getTestId: (value: string) => ({ 'data-testid': value }),
}));

describe('InheritanceIndicator', () => {
    const defaultProps = {
        configurationId: 'rule-123',
        inheritanceChain: ['Global', 'Campaign', 'Rule'],
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Basic rendering', () => {
        it('SHOULD display inheritance chain WHEN provided WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            expect(screen.getByText('Global → Campaign → Rule')).toBeInTheDocument();
            expect(screen.getByTestId('inheritance-chain-rule-123')).toBeInTheDocument();
        });

        it('SHOULD display info icon WHEN no conflicts or orphaned state WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            expect(screen.getByTestId('info-icon')).toBeInTheDocument();
            expect(screen.getByTestId('info-icon')).toHaveClass('text-blue-500');
        });

        it('SHOULD display single item chain correctly WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} inheritanceChain={['Global']}/>);

            // then
            expect(screen.getByText('Global')).toBeInTheDocument();
        });

        it('SHOULD display empty chain correctly WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} inheritanceChain={[]}/>);

            // then
            expect(screen.getByTestId('inheritance-chain-rule-123')).toBeInTheDocument();
        });
    });

    describe('Warning states', () => {
        it('SHOULD display alert icon WHEN rule is orphaned WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} isOrphaned={true}/>);

            // then
            expect(screen.getByTestId('alert-icon')).toBeInTheDocument();
            expect(screen.getByTestId('alert-icon')).toHaveClass('text-amber-500');
            expect(screen.getByTestId('warning-indicator-rule-123')).toBeInTheDocument();
            expect(screen.getByTestId('warning-indicator-rule-123')).toHaveTextContent('!');
        });

        it('SHOULD display alert icon WHEN has conflicts WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} hasConflicts={true}/>);

            // then
            expect(screen.getByTestId('alert-icon')).toBeInTheDocument();
            expect(screen.getByTestId('alert-icon')).toHaveClass('text-amber-500');
            expect(screen.getByTestId('warning-indicator-rule-123')).toBeInTheDocument();
        });

        it('SHOULD display alert icon WHEN both orphaned and has conflicts WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} isOrphaned={true} hasConflicts={true}/>);

            // then
            expect(screen.getByTestId('alert-icon')).toBeInTheDocument();
            expect(screen.getByTestId('warning-indicator-rule-123')).toBeInTheDocument();
        });

        it('SHOULD not display warning indicator WHEN no issues WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            expect(screen.queryByTestId('warning-indicator-rule-123')).not.toBeInTheDocument();
        });
    });

    describe('Tooltip content', () => {
        it('SHOULD display basic inheritance chain in tooltip WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            const tooltip = screen.getByTestId('inheritance-tooltip');
            expect(tooltip).toHaveTextContent('Inheritance chain: Global → Campaign → Rule');
        });

        it('SHOULD display warnings in tooltip WHEN warnings provided WHEN condition is met', () => {
            // given
            const warnings = ['Threshold conflict detected', 'Invalid parent reference'];

            // when
            render(<InheritanceIndicator {...defaultProps} warnings={warnings}/>);

            // then
            const tooltip = screen.getByTestId('inheritance-tooltip');
            expect(tooltip).toHaveTextContent('Warnings:');
            expect(tooltip).toHaveTextContent('• Threshold conflict detected');
            expect(tooltip).toHaveTextContent('• Invalid parent reference');
        });

        it('SHOULD display orphaned warning in tooltip WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} isOrphaned={true}/>);

            // then
            const tooltip = screen.getByTestId('warning-tooltip');
            expect(tooltip).toHaveTextContent('⚠️ Missing parent configuration');
        });

        it('SHOULD display conflict warning in tooltip WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} hasConflicts={true}/>);

            // then
            const tooltip = screen.getByTestId('conflict-tooltip');
            expect(tooltip).toHaveTextContent('⚠️ Threshold conflicts detected');
        });

        it('SHOULD display all warnings combined in tooltip WHEN condition is met', () => {
            // given
            const warnings = ['Custom warning'];

            // when
            render(
                <InheritanceIndicator
                    {...defaultProps}
                    warnings={warnings}
                    isOrphaned={true}
                    hasConflicts={true}
                />
            );

            // then
            const tooltip = screen.getByTestId('warning-tooltip');
            expect(tooltip).toHaveTextContent('Inheritance chain: Global → Campaign → Rule');
            expect(tooltip).toHaveTextContent('• Custom warning');
            expect(tooltip).toHaveTextContent('⚠️ Missing parent configuration');
            expect(tooltip).toHaveTextContent('⚠️ Threshold conflicts detected');
        });
    });

    describe('Styling classes', () => {
        it('SHOULD apply cursor-help class to container WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            const container = screen.getByTestId('inheritance-chain-rule-123');
            expect(container).toHaveClass('cursor-help');
        });

        it('SHOULD apply text styling to chain text WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} />);

            // then
            const chainText = screen.getByText('Global → Campaign → Rule');
            expect(chainText).toHaveClass('text-xs', 'text-gray-600', 'font-mono');
        });

        it('SHOULD apply warning styling to warning indicator WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} hasConflicts={true}/>);

            // then
            const warningIndicator = screen.getByTestId('warning-indicator-rule-123');
            expect(warningIndicator).toHaveClass('text-xs', 'text-amber-600', 'font-semibold');
        });
    });

    describe('Edge cases', () => {
        it('SHOULD handle long inheritance chains WHEN condition is met', () => {
            // given
            const longChain = Array.from({length: 10}, (_, i) => `Level${i + 1}`);

            // when
            render(<InheritanceIndicator {...defaultProps} inheritanceChain={longChain}/>);

            // then
            expect(screen.getByText(longChain.join(' → '))).toBeInTheDocument();
        });

        it('SHOULD handle special characters in rule ID WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} configurationId="rule@123#special"/>);

            // then
            expect(screen.getByTestId('inheritance-chain-rule@123#special')).toBeInTheDocument();
        });

        it('SHOULD handle empty warnings array WHEN condition is met', () => {
            // when
            render(<InheritanceIndicator {...defaultProps} warnings={[]}/>);

            // then
            const tooltip = screen.getByTestId('inheritance-tooltip');
            expect(tooltip).not.toHaveTextContent('Warnings:');
        });

        it('SHOULD handle special characters in chain items WHEN condition is met', () => {
            // given
            const specialChain = ['Global@1', 'Campaign#2', 'Rule&3'];

            // when
            render(<InheritanceIndicator {...defaultProps} inheritanceChain={specialChain}/>);

            // then
            expect(screen.getByText('Global@1 → Campaign#2 → Rule&3')).toBeInTheDocument();
        });
    });
});
