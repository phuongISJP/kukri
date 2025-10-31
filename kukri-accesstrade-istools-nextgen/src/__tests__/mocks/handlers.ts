import {http, HttpResponse} from 'msw';
import {mockCFDRules, toApiResponseFormat} from './mock-data';

/**
 * MSW Request Handlers
 * Define mock API responses for testing
 * Updated to match actual API endpoints from cfdApi.ts
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api-staging.accesstrade.co.id';

export const handlers = [

  http.get(`${API_BASE_URL}/accounts/info/:id`, ({ params }) => {
    const { id } = params;

    return HttpResponse.json({
      accountId: id as string,
      userUid: 'test-user-uid-123',
      secretKey: 'test-secret-key-456',
      email: (id as string).includes('@') ? id : 'test@example.com',
    });
  }),

  http.get(`${API_BASE_URL}/timestamp`, () => {
    return HttpResponse.text(Math.floor(Date.now() / 1000).toString());
  }),

  // Actual API endpoint: GET /v1/staff/click-flood-detection-configs
  http.get(`${API_BASE_URL}/v1/staff/click-flood-detection-configs`, () => {
    // Return array directly (no wrapper) - matches actual API
    return HttpResponse.json(mockCFDRules.map(rule => toApiResponseFormat(rule)));
  }),

  // Actual API endpoint: POST /v1/staff/campaigns/click-flood-configs/create
  http.post(`${API_BASE_URL}/v1/staff/campaigns/click-flood-configs/create`, async ({ request }) => {
    const body = await request.json() as any;
    const newRule = {
      id: Date.now(),
      ...body,
      updatedOn: new Date().toISOString(),
      createdOn: new Date().toISOString(),
    };

    // Return direct object (actual API format) or wrapped format
    return HttpResponse.json(toApiResponseFormat(newRule), { status: 200 });
  }),

  // Actual API endpoint: PUT /v1/staff/click-flood-detection-configs/:id
  http.put(`${API_BASE_URL}/v1/staff/click-flood-detection-configs/:id`, async ({ params, request }) => {
    const { id } = params;
    const body = await request.json() as any;

    const updatedRule = {
      id: Number(id),
      ...body,
      updatedOn: new Date().toISOString(),
    };

    // Return direct object (actual API format)
    return HttpResponse.json(toApiResponseFormat(updatedRule));
  }),

  // Actual API endpoint: PUT /v1/staff/campaigns/click-flood-configs/update-status
  // Handles both single and bulk status updates
  http.put(`${API_BASE_URL}/v1/staff/campaigns/click-flood-configs/update-status`, async ({ request }) => {
    const body = await request.json() as any;
    // Return void response (no data)
    return HttpResponse.json({});
  }),

  // Legacy endpoints for backward compatibility
  http.get(`${API_BASE_URL}/api/click-flood-detection/rules`, () => {
    return HttpResponse.json({ data: mockCFDRules });
  }),

  http.post(`${API_BASE_URL}/api/click-flood-detection/rules`, async ({ request }) => {
    const body = await request.json() as any;
    const newRule = {
      id: Date.now(),
      ...body,
      updatedOn: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return HttpResponse.json({
      data: newRule,
      message: 'Rule created successfully',
    }, { status: 201 });
  }),

  http.put(`${API_BASE_URL}/api/click-flood-detection/rules/:id`, async ({ params, request }) => {
    const { id } = params;
    const body = await request.json() as any;

    const updatedRule = {
      id: Number(id),
      ...body,
      updated_at: new Date().toISOString(),
    };

    return HttpResponse.json({
      data: updatedRule,
      message: 'Rule updated successfully',
    });
  }),

  http.patch(`${API_BASE_URL}/api/click-flood-detection/rules/:id/status`, async ({ params, request }) => {
    const { id } = params;
    const body = await request.json() as any;

    return HttpResponse.json({
      data: { id: Number(id), status: body.status },
      message: 'Rule status updated successfully',
    });
  }),

  http.patch(`${API_BASE_URL}/api/click-flood-detection/rules/bulk/status`, async ({ request }) => {
    const body = await request.json() as any;

    return HttpResponse.json({
      data: { updated: body.ruleIds?.length || body.cfcIds?.length || 0 },
      message: 'Rules updated successfully',
    });
  }),


  http.get(`${API_BASE_URL}/campaigns`, () => {
    return HttpResponse.json({
      data: [
        { id: 1, name: 'Campaign 1', status: 'active' },
        { id: 2, name: 'Campaign 2', status: 'active' },
      ],
    });
  }),
];

/**
 * Error handlers for testing error scenarios
 */
export const errorHandlers = {
  authenticationFailed: http.get(`${API_BASE_URL}/accounts/info/:id`, () => {
    return HttpResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    );
  }),

  serverError: http.get(`${API_BASE_URL}/*`, () => {
    return HttpResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }),

  networkError: http.get(`${API_BASE_URL}/*`, () => {
    return HttpResponse.error();
  }),

  // Actual API error handlers
  cfdConfigNotFound: http.get(`${API_BASE_URL}/v1/staff/click-flood-detection-configs/:id`, () => {
    return HttpResponse.json(
      { error: 'Configuration not found' },
      { status: 404 }
    );
  }),

  cfdConfigConflict: http.post(`${API_BASE_URL}/v1/staff/campaigns/click-flood-configs/create`, () => {
    return HttpResponse.json(
      { error: 'A configuration with this setup already exists' },
      { status: 409 }
    );
  }),

  cfdConfigValidationError: http.post(`${API_BASE_URL}/v1/staff/campaigns/click-flood-configs/create`, () => {
    return HttpResponse.json(
      { error: 'Invalid configuration. Please check your inputs.' },
      { status: 422 }
    );
  }),

  // Legacy error handlers for backward compatibility
  cfdRuleNotFound: http.get(`${API_BASE_URL}/api/click-flood-detection/rules/:id`, () => {
    return HttpResponse.json(
      { error: 'Rule not found' },
      { status: 404 }
    );
  }),

  cfdRuleConflict: http.post(`${API_BASE_URL}/api/click-flood-detection/rules`, () => {
    return HttpResponse.json(
      { error: 'A rule with this configuration already exists' },
      { status: 409 }
    );
  }),

  cfdRuleValidationError: http.post(`${API_BASE_URL}/api/click-flood-detection/rules`, () => {
    return HttpResponse.json(
      { error: 'Invalid rule configuration' },
      { status: 422 }
    );
  }),
};
