import {http, HttpResponse} from 'msw';
import {mockCFDRules} from './mock-data';

/**
 * MSW Request Handlers
 * Define mock API responses for testing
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


  http.get(`${API_BASE_URL}/api/click-flood-detection/rules`, () => {
    return HttpResponse.json({ data: mockCFDRules });
  }),

  http.post(`${API_BASE_URL}/api/click-flood-detection/rules`, async ({ request }) => {
    const body = await request.json() as any;
    const newRule = {
      id: Date.now(),
      ...body,
      created_at: new Date().toISOString(),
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
      data: { updated: body.ruleIds.length },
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
