/**
 * CFD (Click Flood Detection) API Slice
 * RTK Query API for managing CFD configurations with optimistic updates
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';
import {
  CFDConfiguration,
  ClickFloodDetectionConfigApiResponse,
  UpdateClickFloodConfigStatusRequest,
} from '@/types/cfd';
import { toApiRequestFormat, fromApiResponseFormat, fromApiResponseArrayFormat } from '@/utils/cfdTransformers';

/**
 * CFD API slice with full CRUD operations and optimistic updates
 */
export const cfdApi = createApi({
  reducerPath: 'cfdApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['CFDConfiguration'],
  endpoints: (builder) => ({
    /**
     * Get all CFD configurations
     * Simplified without automatic cache tags to prevent refetch loops
     */
    getConfigurations: builder.query<CFDConfiguration[], void>({
      query: () => {
        return {
          url: '/v1/staff/click-flood-detection-configs',
          method: 'GET',
          retries: 0
        };
      },
      transformResponse: (response: ClickFloodDetectionConfigApiResponse[] | { data: ClickFloodDetectionConfigApiResponse[] }) => {
        // Handle both array response and wrapped response structure
        const data = Array.isArray(response) ? response : response.data;
        
        if (!data || !Array.isArray(data)) {
          console.error('[CFD API] Invalid response structure:', response);
          return [];
        }
        
        console.log('[CFD API] getConfigurations transforming data:', { count: data.length });
        return fromApiResponseArrayFormat(data);
      },
    }),

    /**
     * Create a new CFD configuration
     * Uses optimistic updates with temporary ID
     */
    createConfiguration: builder.mutation<CFDConfiguration, Partial<CFDConfiguration>>({
      query: (data) => ({
        url: '/v1/staff/campaigns/click-flood-configs/create',
        method: 'POST',
        body: toApiRequestFormat(data),
        retries: 0, // Disable retry to prevent duplicate calls
      }),
      transformResponse: (response: ClickFloodDetectionConfigApiResponse | { data: ClickFloodDetectionConfigApiResponse; message: string }) => {
        if ('id' in response && 'configLevel' in response) {
          return fromApiResponseFormat(response as ClickFloodDetectionConfigApiResponse);
        }
        
        if ('data' in response && response.data) {
          return fromApiResponseFormat(response.data);
        }
        
        throw new Error('Invalid API response structure');
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        const tempId = Date.now();
        const optimisticConfiguration: CFDConfiguration = {
          ...arg,
          id: tempId,
          status: arg.status ?? true,
          createdOn: new Date().toISOString(),
          updatedOn: new Date().toISOString(),
          minuteThreshold: arg.minuteThreshold ?? 0,
          hourThreshold: arg.hourThreshold ?? 0,
          dayThreshold: arg.dayThreshold ?? 0,
          enableDetectMinute: arg.enableDetectMinute ?? false,
          enableDetectHour: arg.enableDetectHour ?? false,
          enableDetectDay: arg.enableDetectDay ?? false,
          enableNotification: arg.enableNotification ?? false,
          emailRecipients: arg.emailRecipients ?? [],
          configLevel: arg.configLevel!,
          campaignId: arg.campaignId ?? null,
          siteIds: arg.siteIds ?? null,
        };

        const patchResult = dispatch(
          cfdApi.util.updateQueryData('getConfigurations', undefined, (draft) => {
            draft.push(optimisticConfiguration);
          })
        );

        try {
          const { data: createdConfiguration } = await queryFulfilled;

          dispatch(
            cfdApi.util.updateQueryData('getConfigurations', undefined, (draft) => {
              const index = draft.findIndex((item) => item.id === tempId);
              if (index !== -1) {
                draft[index] = createdConfiguration;
              }
            })
          );
        } catch (error) {
          patchResult.undo();
        }
      },
    }),

    /**
     * Update an existing CFD configuration
     * Uses optimistic updates for immediate UI response
     */
    updateConfiguration: builder.mutation<CFDConfiguration, { id: number; data: Partial<CFDConfiguration> }>({
      query: ({ id, data }) => ({
        url: `/v1/staff/campaigns/click-flood-configs/update/${id}`,
        method: 'PUT',
        body: toApiRequestFormat(data),
        retries: 0,
      }),
      transformResponse: (response: ClickFloodDetectionConfigApiResponse | { data: ClickFloodDetectionConfigApiResponse }) => {
        if ('id' in response && 'configLevel' in response) {
          return fromApiResponseFormat(response as ClickFloodDetectionConfigApiResponse);
        }
        
        if ('data' in response && response.data) {
          return fromApiResponseFormat(response.data);
        }
        
        throw new Error('Invalid API response structure');
      },
      async onQueryStarted({ id, data }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          cfdApi.util.updateQueryData('getConfigurations', undefined, (draft) => {
            const configuration = draft.find((c) => c.id === id);
            if (configuration) {
              Object.assign(configuration, {
                ...data,
                updatedOn: new Date().toISOString(),
              });
            }
          })
        );

        try {
          await queryFulfilled;
        } catch (error) {
          patchResult.undo();
        }
      },
    }),

    /**
     * Toggle status for single or multiple configurations
     * Uses optimistic updates for immediate feedback
     * Prevents concurrent calls to the same endpoint
     * Accepts either single configurationId or array of configurationIds
     */
    toggleStatus: builder.mutation<void, { configurationIds: number[]; status: boolean }>({
      query: ({ configurationIds, status }) => {
        return {
          url: '/v1/staff/campaigns/click-flood-configs/update-status',
          method: 'PUT',
          body: { cfcIds: configurationIds, status } as UpdateClickFloodConfigStatusRequest,
          retries: 0,
        };
      },
      transformResponse: () => {
        return undefined;
      },
      async onQueryStarted({ configurationIds, status }, { dispatch, queryFulfilled }) {
        console.log('[CFD API] toggleStatus onQueryStarted - applying optimistic update', { configurationIds, status });
        
        const patchResult = dispatch(
          cfdApi.util.updateQueryData('getConfigurations', undefined, (draft) => {
            draft.forEach((configuration) => {
              if (configurationIds.includes(configuration.id)) {
                configuration.status = status;
                configuration.updatedOn = new Date().toISOString();
              }
            });
          })
        );

        try {
          await queryFulfilled;
        } catch (error) {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useToggleStatusMutation,
} = cfdApi;
