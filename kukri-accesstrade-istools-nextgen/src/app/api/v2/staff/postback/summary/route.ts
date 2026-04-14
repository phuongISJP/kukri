/**
 * Mock API endpoint for postback metrics summary
 * This is a temporary mock for testing the UI
 * 
 * Endpoint: GET /api/v1/staff/postback/summary?reportDateFrom=YYYY-MM-DD&reportDateTo=YYYY-MM-DD&siteIds=1,2,3
 */

import { NextRequest, NextResponse } from 'next/server';
import { PostbackMetricsSearchResponse, PostbackMetricRow } from '@/types/postback';

/**
 * Generate mock postback metrics data with some failures
 */
function generateMockPostbackMetrics(
  dateFrom: string,
  dateTo: string,
  siteIds?: string
): PostbackMetricRow[] {
  const metrics: PostbackMetricRow[] = [];
  
  // Parse date range
  const startDate = new Date(dateFrom);
  const endDate = new Date(dateTo);
  
  // Parse site IDs
  const sites = siteIds 
    ? siteIds.split(',').map((id) => parseInt(id.trim(), 10))
    : [1001, 1002, 1003, 1004, 1005]; // Default test sites
  
  // Generate data for each date in range
  const currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    const dateStr = currentDate.toISOString().split('T')[0];
    
    // Generate data for each site
    sites.forEach((siteId) => {
      // Random total postbacks (100-10000)
      const totalPostback = Math.floor(Math.random() * 9900) + 100;
      
      // Some sites/dates have failures, others don't
      // 60% chance of having some failures
      const hasFailures = Math.random() > 0.4;
      
      let totalFailed = 0;
      let failureRate = 0;
      
      if (hasFailures) {
        // Random failure rate between 0.1% and 25%
        failureRate = Math.random() * 25;
        totalFailed = Math.floor((totalPostback * failureRate) / 100);
        
        // Recalculate exact failure rate
        failureRate = (totalFailed / totalPostback) * 100;
      }
      
      metrics.push({
        date: dateStr,
        siteId,
        totalPostback,
        totalFailed,
        failureRate,
      });
    });
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return metrics;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const reportDateFrom = searchParams.get('reportDateFrom');
    const reportDateTo = searchParams.get('reportDateTo');
    const siteIds = searchParams.get('siteIds');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    // Validate required parameters
    if (!reportDateFrom || !reportDateTo) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required parameters: reportDateFrom and reportDateTo',
          data: [],
          pagination: {
            total: 0,
            page: 1,
            limit: 50,
            pages: 0,
          },
        } as PostbackMetricsSearchResponse,
        { status: 400 }
      );
    }

    // Generate mock data
    const allMetrics = generateMockPostbackMetrics(
      reportDateFrom,
      reportDateTo,
      siteIds || undefined
    );

    // Apply pagination
    const totalItems = allMetrics.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = allMetrics.slice(startIndex, endIndex);

    const response: PostbackMetricsSearchResponse = {
      success: true,
      data: paginatedData,
      pagination: {
        total: totalItems,
        page,
        limit,
        pages: totalPages,
      },
    };

    // Add a small delay to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 300));

    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error in postback summary mock API:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        data: [],
        pagination: {
          total: 0,
          page: 1,
          limit: 50,
          pages: 0,
        },
      } as PostbackMetricsSearchResponse,
      { status: 500 }
    );
  }
}
