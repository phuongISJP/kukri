/**
 * Mock API endpoint for failed postback details
 * This is a temporary mock until the real API is implemented
 * 
 * Endpoint: GET /api/v1/staff/postback/failed-details?date=YYYY-MM-DD&siteId=123
 */

import { NextRequest, NextResponse } from 'next/server';
import { FailedPostbackDetailsResponse, FailedPostbackDetail } from '@/types/postback';

// Sample error messages
const ERROR_MESSAGES = [
  'Connection timeout after 30 seconds',
  'HTTP 404: Partner endpoint not found',
  'HTTP 500: Internal server error from partner',
  'Invalid response format from partner',
  'SSL certificate verification failed',
  'Network unreachable',
  'HTTP 403: Forbidden - Invalid API key',
  'Request rate limit exceeded',
  'HTTP 400: Bad request - Invalid parameters',
  'Connection refused by partner server',
];

// Sample postback URL templates
const POSTBACK_URL_TEMPLATES = [
  'https://partner-a.com/postback?txid={conversionId}&status=approved',
  'https://partner-b.net/tracking/postback.php?conversion_id={conversionId}',
  'https://api.partner-c.io/v1/conversions/{conversionId}/callback',
  'https://tracking.partner-d.com/pb?cid={conversionId}&action=approve',
  'https://partner-e.com/api/postback?transaction={conversionId}',
];

/**
 * Generate mock failed postback details
 */
function generateMockFailedDetails(count: number, date: string, siteId: number): FailedPostbackDetail[] {
  const details: FailedPostbackDetail[] = [];
  
  for (let i = 0; i < count; i++) {
    const conversionId = `CONV-${date.replace(/-/g, '')}-${siteId}-${String(i + 1).padStart(4, '0')}`;
    const urlTemplate = POSTBACK_URL_TEMPLATES[Math.floor(Math.random() * POSTBACK_URL_TEMPLATES.length)];
    const postbackUrl = urlTemplate.replace('{conversionId}', conversionId);
    const errorMessage = ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)];
    const retryCount = Math.floor(Math.random() * 5); // 0-4 retries
    
    details.push({
      conversionId,
      postbackUrl,
      errorMessage,
      retryCount,
    });
  }
  
  return details;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    const siteIdParam = searchParams.get('siteId');

    // Validate required parameters
    if (!date || !siteIdParam) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required parameters: date and siteId',
          data: [],
          total: 0,
        } as FailedPostbackDetailsResponse,
        { status: 400 }
      );
    }

    const siteId = parseInt(siteIdParam, 10);
    
    if (isNaN(siteId)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid siteId parameter',
          data: [],
          total: 0,
        } as FailedPostbackDetailsResponse,
        { status: 400 }
      );
    }

    // Generate random number of failed postbacks (15-30 for pagination testing)
    const failedCount = Math.floor(Math.random() * 16) + 15;
    
    // Generate mock failed postback details
    const mockDetails = generateMockFailedDetails(failedCount, date, siteId);

    const response: FailedPostbackDetailsResponse = {
      success: true,
      data: mockDetails,
      total: mockDetails.length,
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
    console.error('Error in failed postback details mock API:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        data: [],
        total: 0,
      } as FailedPostbackDetailsResponse,
      { status: 500 }
    );
  }
}
