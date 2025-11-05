import {
    CFDConfiguration,
    ClickFloodDetectionConfigApiResponse,
    ClickFloodDetectionConfigRequest,
    ClickFloodDetectionConfigResponse,
} from '@/types/cfd';

export function toApiRequestFormat(rule: Partial<CFDConfiguration>): Partial<ClickFloodDetectionConfigRequest> {
  const apiData: Partial<ClickFloodDetectionConfigRequest> = {
    configLevel: rule.configLevel,
    campaignId: rule.campaignId ?? null,
    siteIds: rule.siteIds ?? null,
    minuteThreshold: rule.minuteThreshold ?? 0,
    enableDetectMinute: rule.enableDetectMinute ?? false,
    hourThreshold: rule.hourThreshold ?? 0,
    enableDetectHour: rule.enableDetectHour ?? false,
    dayThreshold: rule.dayThreshold ?? 0,
    enableDetectDay: rule.enableDetectDay ?? false,
    enableNotification: rule.enableNotification ?? false,
    emailRecipients: rule.emailRecipients ?? null,
  };

  Object.keys(apiData).forEach(key => {
    if (apiData[key as keyof typeof apiData] === undefined) {
      delete apiData[key as keyof typeof apiData];
    }
  });

  return apiData;
}

export function fromApiResponseFormat(apiResponse: ClickFloodDetectionConfigApiResponse): ClickFloodDetectionConfigResponse {
  if (!apiResponse) {
    console.error('[cfdTransformers] Invalid apiResponse:', apiResponse);
    throw new Error('Invalid API response: apiResponse is null or undefined');
  }

  let emailRecipients: string[] = [];
  if (apiResponse.emailRecipients) {
    if (Array.isArray(apiResponse.emailRecipients)) {
      emailRecipients = apiResponse.emailRecipients.filter(email => email && email.trim().length > 0);
    } else {
        emailRecipients = apiResponse.emailRecipients
            .split(',')
            .map(email => email.trim())
            .filter(email => email.length > 0);
    }
  }

  return {
      id: apiResponse.id,
      configLevel: apiResponse.configLevel,
      campaignId: apiResponse.campaignId ?? null,
      siteIds: apiResponse.siteIds ?? null,
      minuteThreshold: apiResponse.minuteThreshold ?? 0,
      enableDetectMinute: apiResponse.enableDetectMinute ?? false,
      hourThreshold: apiResponse.hourThreshold ?? 0,
      enableDetectHour: apiResponse.enableDetectHour ?? false,
      dayThreshold: apiResponse.dayThreshold ?? 0,
      enableDetectDay: apiResponse.enableDetectDay ?? false,
      enableNotification: apiResponse.enableNotification ?? false,
      emailRecipients: emailRecipients,
      status: apiResponse.status ?? true,
      updatedOn: apiResponse.updatedOn,
      createdOn: apiResponse.createdOn,
      createdBy: apiResponse.createdBy,
      updatedBy: apiResponse.updatedBy,
  };
}

export function fromApiResponseArrayFormat(apiResponses: ClickFloodDetectionConfigApiResponse[]): ClickFloodDetectionConfigResponse[] {
  return apiResponses.map(fromApiResponseFormat);
}
