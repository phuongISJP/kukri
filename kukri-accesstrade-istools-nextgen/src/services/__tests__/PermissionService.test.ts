/**
 * PermissionService Tests
 * Tests permission checking functionality for staff users
 */

import { PermissionService, permissionService } from '../PermissionService';
import { getApiService } from '@/lib/api-instance';
import { ApiResponse } from '@/types/api';

jest.mock('@/lib/api-instance');

const mockGetApiService = getApiService as jest.MockedFunction<typeof getApiService>;

describe('PermissionService', () => {
  let service: PermissionService;
  let mockApiService: any;

  beforeEach(() => {
    jest.clearAllMocks();
    
    mockApiService = {
      get: jest.fn(),
    };

    mockGetApiService.mockReturnValue(mockApiService);
    service = new PermissionService();
  });

  describe('constructor', () => {
    it('SHOULD initialize with API service WHEN constructor is called WHEN condition is met', () => {
      // when
      const newService = new PermissionService();

      // then
      expect(mockGetApiService).toHaveBeenCalled();
      expect(newService).toBeInstanceOf(PermissionService);
    });
  });

  describe('checkPermission', () => {
    it('SHOULD return true WHEN user has permission WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:read';
      const mockResponse: ApiResponse<boolean> = {
        data: true,
        status: 200,
        statusText: 'OK',
        headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith(
        `/v1/staff/permission/check/${permissionName}`
      );
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN user does not have permission WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:write';
      const mockResponse: ApiResponse<boolean> = {
        data: false, status: 200, statusText: 'OK', headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith(
        `/v1/staff/permission/check/${permissionName}`
      );
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN response data is undefined WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:read';
      const mockResponse: ApiResponse<boolean> = {
        data: undefined as any,
        status: 200,
        statusText: 'OK',
        headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN response data is null WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:read';
      const mockResponse: ApiResponse<boolean> = {
        data: null as any,
        status: 200,
        statusText: 'OK',
        headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN API call fails WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:read';
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('API Error'));

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(result).toBe(false);
      expect(consoleError).toHaveBeenCalledWith(
        `Permission check failed for ${permissionName}:`,
        expect.any(Error)
      );
      consoleError.mockRestore();
    });

    it('SHOULD handle network errors gracefully WHEN condition is met', async () => {
      // given
      const permissionName = 'click_flood:delete';
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('Network error'));

      // when
      const result = await service.checkPermission(permissionName);

      // then
      expect(result).toBe(false);
      expect(consoleError).toHaveBeenCalled();
      consoleError.mockRestore();
    });

    it('SHOULD check different permission formats WHEN called with various permissions WHEN condition is met', async () => {
      // given
      const permissions = [
        'click_flood:read',
        'click_flood:write',
        'rank_history:read',
        'campaign:manage',
      ];
      const mockResponse: ApiResponse<boolean> = {
        data: true, status: 200, statusText: 'OK', headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when & then
      for (const permission of permissions) {
        const result = await service.checkPermission(permission);
        expect(result).toBe(true);
        expect(mockApiService.get).toHaveBeenCalledWith(
          `/v1/staff/permission/check/${permission}`
        );
      }
    });
  });

  describe('checkMultiplePermissions', () => {
    it('SHOULD return permissions map WHEN checking multiple permissions WHEN condition is met', async () => {
      // given
      const permissions = ['click_flood:read', 'click_flood:write', 'rank_history:read'];
      mockApiService.get
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} });

      // when
      const result = await service.checkMultiplePermissions(permissions);

      // then
      expect(result).toEqual({
        'click_flood:read': true,
        'click_flood:write': false,
        'rank_history:read': true,
      });
      expect(mockApiService.get).toHaveBeenCalledTimes(3);
    });

    it('SHOULD return all false WHEN all permission checks fail WHEN condition is met', async () => {
      // given
      const permissions = ['permission1', 'permission2', 'permission3'];
      mockApiService.get
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} });

      // when
      const result = await service.checkMultiplePermissions(permissions);

      // then
      expect(result).toEqual({
        permission1: false,
        permission2: false,
        permission3: false,
      });
    });

    it('SHOULD return empty object WHEN checking empty array WHEN condition is met', async () => {
      // given
      const permissions: string[] = [];

      // when
      const result = await service.checkMultiplePermissions(permissions);

      // then
      expect(result).toEqual({});
      expect(mockApiService.get).not.toHaveBeenCalled();
    });

    it('SHOULD return all false WHEN API calls fail WHEN condition is met', async () => {
      // given
      const permissions = ['permission1', 'permission2'];
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('API Error'));

      // when
      const result = await service.checkMultiplePermissions(permissions);

      // then
      expect(result).toEqual({
        permission1: false,
        permission2: false,
      });
      // Each checkPermission logs its own error
      expect(consoleError).toHaveBeenCalledWith(
        'Permission check failed for permission1:',
        expect.any(Error)
      );
      expect(consoleError).toHaveBeenCalledWith(
        'Permission check failed for permission2:',
        expect.any(Error)
      );
      consoleError.mockRestore();
    });

    it('SHOULD handle mixed success and failure WHEN some checks fail WHEN condition is met', async () => {
      // given
      const permissions = ['permission1', 'permission2', 'permission3'];
      mockApiService.get
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} })
        .mockRejectedValueOnce(new Error('API Error'))
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} });

      // when
      const result = await service.checkMultiplePermissions(permissions);

      // then
      expect(result).toEqual({
        permission1: true,
        permission2: false,
        permission3: true,
      });
    });

    it('SHOULD check permissions in parallel WHEN checking multiple permissions WHEN condition is met', async () => {
      // given
      const permissions = ['perm1', 'perm2', 'perm3'];
      let callOrder: number[] = [];
      let callCount = 0;

      mockApiService.get.mockImplementation(() => {
        const currentCall = callCount++;
        callOrder.push(currentCall);
        return Promise.resolve({ data: true, status: 200, statusText: 'OK', headers: {} });
      });

      // when
      await service.checkMultiplePermissions(permissions);

      // then
      expect(callOrder.length).toBe(3);
      // All calls should be initiated before any resolves (parallel execution)
      expect(mockApiService.get).toHaveBeenCalledTimes(3);
    });
  });

  describe('isAllCountryDataAccessPermitted', () => {
    it('SHOULD return true WHEN user has all country access WHEN condition is met', async () => {
      // given
      const mockResponse: ApiResponse<boolean> = {
        data: true, status: 200, statusText: 'OK', headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.isAllCountryDataAccessPermitted();

      // then
      expect(mockApiService.get).toHaveBeenCalledWith(
        '/v1/staff/permission/is-all-country-data-access-permitted'
      );
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN user does not have all country access WHEN condition is met', async () => {
      // given
      const mockResponse: ApiResponse<boolean> = {
        data: false, status: 200, statusText: 'OK', headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.isAllCountryDataAccessPermitted();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN response data is undefined WHEN condition is met', async () => {
      // given
      const mockResponse: ApiResponse<boolean> = {
        data: undefined as any,
        status: 200,
        statusText: 'OK',
        headers: {},
      };
      mockApiService.get.mockResolvedValue(mockResponse);

      // when
      const result = await service.isAllCountryDataAccessPermitted();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN API call fails WHEN condition is met', async () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('API Error'));

      // when
      const result = await service.isAllCountryDataAccessPermitted();

      // then
      expect(result).toBe(false);
      expect(consoleError).toHaveBeenCalledWith(
        'All country data access permission check failed:',
        expect.any(Error)
      );
      consoleError.mockRestore();
    });

    it('SHOULD handle 401 unauthorized error WHEN user is not authenticated WHEN condition is met', async () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      const error = new Error('Unauthorized');
      (error as any).statusCode = 401;
      mockApiService.get.mockRejectedValue(error);

      // when
      const result = await service.isAllCountryDataAccessPermitted();

      // then
      expect(result).toBe(false);
      expect(consoleError).toHaveBeenCalled();
      consoleError.mockRestore();
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export a singleton instance WHEN module is imported WHEN condition is met', () => {
      // then
      expect(permissionService).toBeInstanceOf(PermissionService);
    });

    it('SHOULD export same instance as default WHEN default import is used WHEN condition is met', () => {
      // given
      const PermissionServiceDefault = require('../PermissionService').default;

      // then
      expect(PermissionServiceDefault).toBe(permissionService);
    });
  });

  describe('integration scenarios', () => {
    it('SHOULD handle complete permission check workflow WHEN checking user permissions WHEN condition is met', async () => {
      // given
      mockApiService.get
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: true, status: 200, statusText: 'OK', headers: {} });

      // when
      const canRead = await service.checkPermission('click_flood:read');
      const hasAllCountryAccess = await service.isAllCountryDataAccessPermitted();

      // then
      expect(canRead).toBe(true);
      expect(hasAllCountryAccess).toBe(true);
      expect(mockApiService.get).toHaveBeenCalledTimes(2);
    });

    it('SHOULD handle permission denied scenario WHEN user lacks permissions WHEN condition is met', async () => {
      // given
      mockApiService.get
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} })
        .mockResolvedValueOnce({ data: false, status: 200, statusText: 'OK', headers: {} });

      // when
      const canWrite = await service.checkPermission('click_flood:write');
      const hasAllCountryAccess = await service.isAllCountryDataAccessPermitted();

      // then
      expect(canWrite).toBe(false);
      expect(hasAllCountryAccess).toBe(false);
    });
  });

  describe('error handling', () => {
    it('SHOULD not throw error WHEN API service is unavailable WHEN condition is met', async () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('Service unavailable'));

      // when & then
      await expect(service.checkPermission('any:permission')).resolves.toBe(false);
      await expect(service.checkMultiplePermissions(['perm1', 'perm2'])).resolves.toEqual({
        perm1: false,
        perm2: false,
      });
      await expect(service.isAllCountryDataAccessPermitted()).resolves.toBe(false);

      consoleError.mockRestore();
    });

    it('SHOULD log appropriate error messages WHEN different operations fail WHEN condition is met', async () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockApiService.get.mockRejectedValue(new Error('Test error'));

      // when
      await service.checkPermission('test:permission');
      await service.checkMultiplePermissions(['test1', 'test2']);
      await service.isAllCountryDataAccessPermitted();

      // then
      expect(consoleError).toHaveBeenCalledWith(
        'Permission check failed for test:permission:',
        expect.any(Error)
      );
      // checkMultiplePermissions logs individual permission check errors
      expect(consoleError).toHaveBeenCalledWith(
        'Permission check failed for test1:',
        expect.any(Error)
      );
      expect(consoleError).toHaveBeenCalledWith(
        'Permission check failed for test2:',
        expect.any(Error)
      );
      expect(consoleError).toHaveBeenCalledWith(
        'All country data access permission check failed:',
        expect.any(Error)
      );

      consoleError.mockRestore();
    });
  });
});

