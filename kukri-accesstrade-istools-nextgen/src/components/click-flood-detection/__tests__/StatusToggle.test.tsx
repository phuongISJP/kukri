/**
 * StatusToggle Tests
 * Testing status toggle switch component for CFD rules
 */

import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {StatusToggle} from '../StatusToggle';


jest.mock('@/components/ui/switch', () => ({
    Switch: ({id, checked, onCheckedChange, disabled, 'data-testid': testId, className}: any) => (
        <button
            id={id}
            data-testid={testId}
            aria-checked={checked}
            disabled={disabled}
            className={className}
            onClick={() => onCheckedChange && onCheckedChange(!checked)}
        >
            {checked ? 'ON' : 'OFF'}
        </button>
    ),
}));


jest.mock('@/utils/testId', () => ({
    getTestId: (value: string) => ({ 'data-testid': value }),
    getTestIdValue: (value: string) => value,
}));

describe('StatusToggle', () => {
    const defaultProps = {
        id: 'test-configuration-1',
        checked: false,
        onChange: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();

        if (typeof window !== 'undefined') {
            (window as any).testConsoleMessages = [];
        }
    });

    describe('Basic rendering', () => {
        it('SHOULD render toggle switch with OFF state WHEN checked is false WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} />);

            // then
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).toBeInTheDocument();
            expect(toggle).toHaveTextContent('OFF');
            expect(toggle).toHaveAttribute('aria-checked', 'false');
        });

        it('SHOULD render toggle switch with ON state WHEN checked is true WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} checked={true}/>);

            // then
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).toHaveTextContent('ON');
            expect(toggle).toHaveAttribute('aria-checked', 'true');
        });

        it('SHOULD apply disabled state WHEN disabled prop is true WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} disabled={true}/>);

            // then
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).toBeDisabled();
            expect(toggle).toHaveClass('cursor-not-allowed');
        });

        it('SHOULD apply enabled state WHEN disabled prop is false WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} disabled={false}/>);

            // then
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).not.toBeDisabled();
            expect(toggle).toHaveClass('cursor-pointer');
        });

        it('SHOULD apply disabled and opacity-50 WHEN loading prop is true WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} loading={true}/>);

            // then
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).toBeDisabled();
            expect(toggle).toHaveClass('cursor-not-allowed');
            expect(toggle).toHaveClass('opacity-50');
        });

        it('SHOULD not show loading spinner WHEN loading is true WHEN condition is met', () => {
            // when
            const { container } = render(<StatusToggle {...defaultProps} loading={true}/>);

            // then - Should still render switch, not spinner
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');
            expect(toggle).toBeInTheDocument();
            expect(container.querySelector('svg')).not.toBeInTheDocument(); // No spinner SVG
        });

        it('SHOULD use custom test id WHEN provided WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} data-testid="custom-toggle"/>);

            // then
            expect(screen.getByTestId('custom-toggle')).toBeInTheDocument();
        });
    });

    describe('Toggle interactions', () => {
        it('SHOULD call onChange with true WHEN toggling from OFF to ON WHEN condition is met', () => {
            // given
            const onChange = jest.fn();
            render(<StatusToggle {...defaultProps} onChange={onChange}/>);

            // when
            fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));

            // then
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(true);
        });

        it('SHOULD call onChange with false WHEN toggling from ON to OFF WHEN condition is met', () => {
            // given
            const onChange = jest.fn();
            render(<StatusToggle {...defaultProps} checked={true} onChange={onChange}/>);

            // when
            fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));

            // then
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(false);
        });

        it('SHOULD not call onChange WHEN disabled and clicked WHEN condition is met', () => {
            // given
            const onChange = jest.fn();
            render(<StatusToggle {...defaultProps} disabled={true} onChange={onChange}/>);

            // when
            fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));

            // then
            expect(onChange).not.toHaveBeenCalled();
        });
    });

    describe('Test console logging', () => {
        it('SHOULD log to testConsoleMessages WHEN toggling to enabled WHEN condition is met', () => {
            // given
            (window as any).testConsoleMessages = [];
            render(<StatusToggle {...defaultProps} />);

            // when
            fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));

            // then
            expect((window as any).testConsoleMessages).toContain(
                'Configuration test-configuration-1 status changed to: enabled'
            );
        });

        it('SHOULD log to testConsoleMessages WHEN toggling to disabled WHEN condition is met', () => {
            // given
            (window as any).testConsoleMessages = [];
            render(<StatusToggle {...defaultProps} checked={true}/>);

            // when
            fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));

            // then
            expect((window as any).testConsoleMessages).toContain(
                'Configuration test-configuration-1 status changed to: disabled'
            );
        });

        it('SHOULD not throw error WHEN testConsoleMessages is undefined WHEN condition is met', () => {
            // given
            delete (window as any).testConsoleMessages;
            render(<StatusToggle {...defaultProps} />);

            // when & then - should not throw
            expect(() => {
                fireEvent.click(screen.getByTestId('status-toggle-test-configuration-1'));
            }).not.toThrow();
        });
    });

    describe('Edge cases', () => {
        it('SHOULD handle rapid toggling correctly WHEN condition is met', () => {
            // given
            const onChange = jest.fn();
            render(<StatusToggle {...defaultProps} onChange={onChange}/>);
            const toggle = screen.getByTestId('status-toggle-test-configuration-1');

            // when - rapid clicks
            fireEvent.click(toggle);
            fireEvent.click(toggle);
            fireEvent.click(toggle);

            // then


            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(true);
        });

        it('SHOULD handle empty string id correctly WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} id=""/>);

            // then
            expect(screen.getByTestId('status-toggle-')).toBeInTheDocument();
        });

        it('SHOULD handle special characters in id WHEN condition is met', () => {
            // when
            render(<StatusToggle {...defaultProps} id="configuration@123#special"/>);

            // then
            expect(screen.getByTestId('status-toggle-configuration@123#special')).toBeInTheDocument();
        });
    });
});
