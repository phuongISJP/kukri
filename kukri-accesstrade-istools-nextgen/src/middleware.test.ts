/**
 * Middleware Tests
 * Testing authentication and routing logic for protected routes
 */

import {middleware} from './middleware';

jest.mock('next/server', () => ({
  NextResponse: {
    next: jest.fn(() => ({ type: 'next' })),
    redirect: jest.fn((url: URL) => ({ type: 'redirect', url: url.toString() })),
  },
}));


const mockNextResponse = require('next/server').NextResponse;

describe('Middleware', () => {
  const mockUrl = 'http://localhost:3000';
  

  const createMockRequest = (url: string, cookies?: Record<string, string>) => {
    const request = {
      url,
      nextUrl: new URL(url),
      cookies: {
        get: jest.fn((name: string) => {
          return cookies && cookies[name] 
            ? { value: cookies[name] } 
            : undefined;
        }),
        set: jest.fn(),
      },
    };
    return request as any;
  };
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Static files handling', () => {
    it('SHOULD bypass middleware WHEN request is for static files', () => {
      // given
      const staticFiles = [
        '/image.svg', '/photo.png', '/pic.jpg', '/image.jpeg',
        '/animation.gif', '/image.webp', '/favicon.ico',
        '/styles.css', '/script.js', '/font.woff', '/font.woff2',
        '/font.ttf', '/font.eot'
      ];

      staticFiles.forEach(file => {
        // when
        const request = createMockRequest(`${mockUrl}${file}`);
        const result = middleware(request);

        // then
        expect(result).toEqual({ type: 'next' });
      });
    });
  });

  describe('Next.js internal routes', () => {
    it('SHOULD bypass middleware WHEN request is for _next routes', () => {
      // given
      const request = createMockRequest(`${mockUrl}/_next/static/chunk.js`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.next).toHaveBeenCalled();
      expect(result).toEqual({ type: 'next' });
    });

    it('SHOULD bypass middleware WHEN request is for API routes', () => {
      // given
      const request = createMockRequest(`${mockUrl}/api/auth/signin`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.next).toHaveBeenCalled();
      expect(result).toEqual({ type: 'next' });
    });
  });

  describe('Root route handling', () => {
    it('SHOULD redirect to /istools WHEN accessing root path  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/istools');
    });
  });

  describe('Protected routes - Unauthenticated', () => {
    it('SHOULD redirect to sign-in WHEN accessing /istools without authentication  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/sign-in');
      expect(redirectCall.toString()).toContain('returnUrl=%2Fistools');
    });

    it('SHOULD redirect to sign-in WHEN accessing /dashboard without authentication  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/dashboard`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/sign-in');
      expect(redirectCall.toString()).toContain('returnUrl=%2Fdashboard');
    });

    it('SHOULD preserve query params in returnUrl WHEN redirecting to sign-in  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools/report?id=123&type=test`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('returnUrl=%2Fistools%2Freport%3Fid%3D123%26type%3Dtest');
    });
  });

  describe('Protected routes - Authenticated', () => {
    it('SHOULD allow access WHEN user has all required cookies  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools`, {
        accountId: 'account123',
        userUid: 'user456',
        secretKey: 'secret789'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.next).toHaveBeenCalled();
      expect(mockNextResponse.redirect).not.toHaveBeenCalled();
      expect(result).toEqual({ type: 'next' });
    });

    it('SHOULD redirect to sign-in WHEN missing accountId cookie  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools`, {
        userUid: 'user456',
        secretKey: 'secret789'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/sign-in');
    });

    it('SHOULD redirect to sign-in WHEN missing userUid cookie  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools`, {
        accountId: 'account123',
        secretKey: 'secret789'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
    });

    it('SHOULD redirect to sign-in WHEN missing secretKey cookie  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools`, {
        accountId: 'account123',
        userUid: 'user456'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
    });
  });

  describe('Sign-in page handling', () => {
    it('SHOULD allow access to sign-in WHEN not authenticated  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/sign-in`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.next).toHaveBeenCalled();
      expect(mockNextResponse.redirect).not.toHaveBeenCalled();
    });

    it('SHOULD redirect to /istools WHEN accessing sign-in while authenticated  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/sign-in`, {
        accountId: 'account123',
        userUid: 'user456',
        secretKey: 'secret789'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/istools');
    });

    it('SHOULD redirect to returnUrl WHEN accessing sign-in while authenticated with returnUrl  ', () => {
      // given
      const request = createMockRequest(`${mockUrl}/sign-in?returnUrl=/dashboard`, {
        accountId: 'account123',
        userUid: 'user456',
        secretKey: 'secret789'
      });

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/dashboard');
    });
  });

  describe('Non-protected routes', () => {
    it('SHOULD allow access to public routes WITHOUT authentication WHEN condition is met', () => {
      // given
      const publicRoutes = ['/about', '/contact', '/help', '/privacy'];
      
      publicRoutes.forEach(route => {
        const request = createMockRequest(`${mockUrl}${route}`);

        // when
        const result = middleware(request);

        // then
        expect(mockNextResponse.next).toHaveBeenCalled();
        expect(mockNextResponse.redirect).not.toHaveBeenCalled();
        expect(result).toEqual({ type: 'next' });
      });
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle nested protected routes correctly WHEN condition is met', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools/click-flood-detection/rules`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('/sign-in');
      expect(redirectCall.toString()).toContain('returnUrl=%2Fistools%2Fclick-flood-detection%2Frules');
    });

    it('SHOULD handle special characters in URL correctly WHEN condition is met', () => {
      // given
      const request = createMockRequest(`${mockUrl}/istools/report?filter=test%20value&id=123`);

      // when
      const result = middleware(request);

      // then
      expect(mockNextResponse.redirect).toHaveBeenCalled();
      const redirectCall = (mockNextResponse.redirect as jest.Mock).mock.calls[0][0];
      expect(redirectCall.toString()).toContain('returnUrl=');
      expect(redirectCall.toString()).toContain('istools');
    });
  });
});
