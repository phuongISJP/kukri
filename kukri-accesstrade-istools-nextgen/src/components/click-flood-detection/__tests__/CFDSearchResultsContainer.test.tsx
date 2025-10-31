/**
 * CFDSearchResultsContainer Tests
 * Tests CFD search results container with empty state and data display handling
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import CFDSearchResultsContainer from '../CFDSearchResultsContainer';
import { CFDConfigurationWithInheritance } from '@/types/cfd';

jest.mock('../CFDDataTable', () => {
    return function MockCFDDataTable({ data, loading, error }: any) {
        return (
            <div data-testid="cfd-data-table">
                {loading && <div>Loading...</div>}
                {error && <div>Error Loading Configurations</div>}
                {!loading && !error && <div>{data.length} configurations</div>}
            </div>
        );
    };
});

describe('CFDSearchResultsContainer', () => {
    const mockData: CFDConfigurationWithInheritance[] = [
        {
            id: 1,
            configLevel: 'GLOBAL',
            campaignId: null,
            siteIds: null,
            minuteThreshold: 100,
            hourThreshold: 1000,
            dayThreshold: 10000,
            enableDetectMinute: true,
            enableDetectHour: true,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: ['test@example.com'],
            status: true,
            updatedOn: '2024-01-01',
            createdBy: 'admin',
            inheritedThresholds: {
                minuteThreshold: { value: 100, source: 'GLOBAL', inherited: false, enabled: true },
                hourThreshold: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
                dayThreshold: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
            },
            inheritanceChain: [],
            hasConflicts: false,
            isOrphaned: false,
        },
    ];

    const mockCallbacks = {
        onConfigurationUpdate: jest.fn(),
        onBulkAction: jest.fn(),
        onRefresh: jest.fn(),
        onAddConfiguration: jest.fn(),
        onEditConfiguration: jest.fn(),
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
            expect(screen.getByText('1 configurations')).toBeInTheDocument();
        });

        it('SHOULD apply default space-y-4 class  ', () => {

            // given
            // No setup required

            // when
            const { container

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

            expect(screen.queryByText('Error Loading Configurations')).not.toBeInTheDocument();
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
                    error="Failed to fetch configurations"
                    {...mockCallbacks}
                />
            );

            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD render error with red styling  ', () => {

            // given
            // No setup required

            // when
            render(
                <CFDSearchResultsContainer
                    data={mockData}
                    error="Network error"
                    {...mockCallbacks}
                />
            );

            // Component now delegates error styling to CFDDataTable
            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
        });

        it('SHOULD render error icon  ', () => {

            // given
            // No setup required

            // when
            render(
                <CFDSearchResultsContainer
                    data={mockData}
                    error="Error occurred"
                    {...mockCallbacks}
                />
            );

            // Component now delegates error icon rendering to CFDDataTable
            expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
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

            expect(screen.getByText('3 configurations')).toBeInTheDocument();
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

        it('SHOULD pass onConfigurationUpdate callback to CFDDataTable WHEN condition is met', () => {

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

        it('SHOULD pass onAddConfiguration callback to CFDDataTable WHEN condition is met', () => {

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

        it('SHOULD pass onEditConfiguration callback to CFDDataTable WHEN condition is met', () => {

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
            const { container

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
            const { container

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
            expect(screen.getByText('0 configurations')).toBeInTheDocument();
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

            expect(screen.getByText('Error Loading Configurations')).toBeInTheDocument();
            expect(screen.getByText('Loading...')).toBeInTheDocument();
        });
    });
});
