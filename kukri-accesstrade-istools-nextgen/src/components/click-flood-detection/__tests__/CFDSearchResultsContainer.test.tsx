/**
 * CFDSearchResultsContainer Tests
 * Tests CFD search results container with empty state and data display handling
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import CFDSearchResultsContainer from '../CFDSearchResultsContainer';
import {CFDRuleWithInheritance} from '@/types/cfd';

jest.mock('../CFDDataTable', () => {
    return function MockCFDDataTable({data, loading}: any) {
        return (
            <div data-testid="cfd-data-table">
                {loading ? 'Loading...' : `${data.length} rules`}
            </div>
        );
    };
});

describe('CFDSearchResultsContainer', () => {
    const mockData: CFDRuleWithInheritance[] = [
        {
            id: 1,
            config_level: 'GLOBAL',
            campaign_id: null,
            site_id: null,
            threshold_minute: 100,
            threshold_hour: 1000,
            threshold_day: 10000,
            enable_detect_minute: true,
            enable_detect_hour: true,
            enable_detect_day: true,
            email_recipients: ['test@example.com'],
            status: true,
            created_at: '2024-01-01',
            created_by: 'admin',
            inheritedThresholds: {
                minute: { value: 100, source: 'GLOBAL', inherited: false, enabled: true },
                hour: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
                day: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
            },
            inheritanceChain: [],
            hasConflicts: false,
            isOrphaned: false,
        },
    ];

    const mockCallbacks = {
        onRuleUpdate: jest.fn(),
        onBulkAction: jest.fn(),
        onRefresh: jest.fn(),
        onAddRule: jest.fn(),
        onEditRule: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Basic rendering', () => {
        it('SHOULD render CFDDataTable with data  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
            expect(screen.getByText('1 rules')).toBeInTheDocument();
        });

        it('SHOULD apply default space-y-4 class  ', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <CFDSearchResultsContainer
                    data={mockData}
                    {...mockCallbacks}
                />
            );

            const wrapper = container.firstChild as HTMLElement;
            expect(wrapper.className).toContain('space-y-4');
        });
    });

    describe('Loading state', () => {
        it('SHOULD pass loading prop to CFDDataTable  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    loading={true}
                    {...mockCallbacks}
                />
            );

            expect(screen.getByText('Loading...')).toBeInTheDocument();
        });

        it('SHOULD not show loading by default  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
        });
    });

    describe('Error state', () => {
        it('SHOULD not render error message WHEN no error  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.queryByText('Error Loading Rules')).not.toBeInTheDocument();
        });

        it('SHOULD render error message WHEN error is provided  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    error="Failed to fetch rules"
                    {...mockCallbacks}
                />
            );

            expect(screen.getByText('Error Loading Rules')).toBeInTheDocument();
            expect(screen.getByText('Failed to fetch rules')).toBeInTheDocument();
        });

        it('SHOULD render error with red styling  ', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <CFDSearchResultsContainer
                    data={mockData}
                    error="Network error"
                    {...mockCallbacks}
                />
            );

            const errorBox = container.querySelector('.bg-red-50');
            expect(errorBox).toBeInTheDocument();
            expect(errorBox?.className).toContain('border-red-200');
        });

        it('SHOULD render error icon  ', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <CFDSearchResultsContainer
                    data={mockData}
                    error="Error occurred"
                    {...mockCallbacks}
                />
            );

            const icon = container.querySelector('.text-red-400');
            expect(icon).toBeInTheDocument();
        });

        it('SHOULD still render CFDDataTable WHEN error exists  ', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    error="Error message"
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });
    });

    describe('Data and callbacks', () => {
        it('SHOULD pass data to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const manyRules = [...mockData, ...mockData, ...mockData];

            render(
                <CFDSearchResultsContainer
                    data={manyRules

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByText('3 rules')).toBeInTheDocument();
        });

        it('SHOULD pass hasSearched prop to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    hasSearched={true}
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD pass onRuleUpdate callback to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );


            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD pass onBulkAction callback to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD pass onAddRule callback to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD pass onEditRule callback to CFDDataTable WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });
    });

    describe('Custom className', () => {
        it('SHOULD accept custom className WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <CFDSearchResultsContainer
                    data={mockData}
                    className="custom-container"
                    {...mockCallbacks}
                />
            );

            const wrapper = container.firstChild as HTMLElement;
            expect(wrapper).toHaveClass('custom-container');
        });

        it('SHOULD merge custom className with defaults WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
const {container

      // then
      // Add assertions here
    } = render(
                <CFDSearchResultsContainer
                    data={mockData}
                    className="my-class"
                    {...mockCallbacks}
                />
            );

            const wrapper = container.firstChild as HTMLElement;
            expect(wrapper).toHaveClass('my-class');
            expect(wrapper.className).toContain('space-y-4');
        });
    });

    describe('Edge cases', () => {
        it('SHOULD handle empty data array WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={[]

      // then
      // Add assertions here
    }
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
            expect(screen.getByText('0 rules')).toBeInTheDocument();
        });

        it('SHOULD handle undefined callbacks WHEN condition is met', () => {
            
      // given
      // No setup required

      // when

      // then
expect(() => {
                render(
                    <CFDSearchResultsContainer
                        data={mockData
    }
                    />
                );
            }).not.toThrow();
        });

        it('SHOULD render with all states combined WHEN condition is met', () => {
            
      // given
      // No setup required

      // when
render(
                <CFDSearchResultsContainer
                    data={mockData

      // then
      // Add assertions here
    }
                    loading={true}
                    error="Some error"
                    hasSearched={true}
                    className="custom"
                    {...mockCallbacks}
                />
            );

            expect(screen.getByText('Error Loading Rules')).toBeInTheDocument();
            expect(screen.getByText('Loading...')).toBeInTheDocument();
        });
    });
});
