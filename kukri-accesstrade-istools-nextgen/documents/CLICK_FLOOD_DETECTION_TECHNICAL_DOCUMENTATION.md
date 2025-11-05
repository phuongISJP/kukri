# Click Flood Detection - Technical Documentation

## Document Metadata

| Property | Value |
|----------|-------|
| **Document Title** | Click Flood Detection (CFD) Feature - Technical Documentation |
| **Creation Date** | October 12, 2025 |
| **Last Updated** | December 19, 2024 |
| **Document Version** | 5.0.0 |
| **Author** | Tan Nguyen |
| **Contact** | tannguyen.jp@interspace.vn |
| **Review Status** | ✅ Active |
| **Target Audience** | Developers, System Administrators, Security Analysts |
| **Application** | AccessTrade ISTools NextGen |

---

## Table of Contents

1. [Feature Overview](#1-feature-overview)
2. [Technical Implementation](#2-technical-implementation)
3. [API Endpoints](#3-api-endpoints)
4. [Usage Guidelines](#4-usage-guidelines)
5. [Validation Rules & Logic](#5-validation-rules--logic)
6. [Troubleshooting Guide](#6-troubleshooting-guide)
7. [Additional Recommendations](#7-additional-recommendations)
8. [Appendix](#8-appendix)

---

## 1. Feature Overview

### 1.1 Definition

**Click Flood Detection (CFD)** is a fraud prevention system designed to identify and prevent click flooding attacks in affiliate marketing. Click flooding occurs when fraudulent publishers generate an abnormally high volume of clicks in a short time period to claim credit for conversions they didn't legitimately drive.

### 1.2 Primary Objectives

The CFD feature aims to:

1. **Protect Advertisers**: Prevent fraudulent click activity from impacting campaign performance and ROI
2. **Maintain Platform Integrity**: Ensure fair competition among legitimate publishers
3. **Enable Real-time Detection**: Identify suspicious patterns across three time windows (minute, hour, day)
4. **Provide Granular Control**: Configure detection settings at global, campaign, or site-specific levels
5. **Automate Notifications**: Alert relevant stakeholders when thresholds are exceeded

### 1.3 Business Goals

- **Reduce Fraud Losses**: Minimize financial impact from click flooding attacks
- **Improve Campaign Quality**: Maintain high-quality traffic standards
- **Enhance Trust**: Build confidence with advertisers through robust fraud prevention
- **Operational Efficiency**: Automate detection and notification processes
- **Multi-Country Support**: Consistent fraud prevention across ID, VN, TH markets

### 1.4 Target Audience

| Audience | Use Case |
|----------|----------|
| **Internal Staff** | Configure and manage fraud detection settings |
| **Security Analysts** | Monitor fraud patterns and adjust thresholds |
| **Campaign Managers** | Set campaign-specific detection parameters |
| **System Administrators** | Maintain and troubleshoot the CFD system |
| **Developers** | Extend functionality and integrate with other systems |

### 1.5 Integration Points

The CFD feature integrates with:

- **Authentication System**: Uses `AuthContext` for user authentication and authorization
- **Permission System**: Uses `usePermission` hook to check `click_flood:read` and `click_flood:write` permissions
- **Campaign Management**: Pulls campaign data via `CampaignAsyncSelect` component
- **Publisher System**: Links to publisher/site identifiers for site-level rules
- **Email Notification Service**: Sends alerts when thresholds are exceeded
- **Audit Logging**: Tracks all configuration changes and status updates
- **API Gateway**: Communicates with backend services through a centralized RTK Query API slice.

### 1.6 Permission-Based Access Control

The CFD feature implements comprehensive permission-based access control to ensure secure and controlled access:

#### Permission Types

| Permission | Description | Required For |
|-----------|-------------|--------------|
| **`click_flood:read`** | View and access CFD feature | - Viewing CFD page<br>- Seeing CFD menu in sidebar<br>- Viewing configurations |
| **`click_flood:write`** | Modify CFD configurations | - Creating new rules<br>- Editing existing rules<br>- Toggling rule status<br>- Bulk operations |

#### Security Layers

The feature implements **defense-in-depth** with multiple security layers:

1. **UI Layer (Sidebar)**
   - Hides CFD menu item for users without `click_flood:read` permission
   - Provides seamless UX by not showing unavailable features

2. **Route Layer (Page Component)**
   - Checks `click_flood:read` permission on page load
   - Shows loading state while checking permissions
   - Displays access denied message and redirects to dashboard if unauthorized
   - Prevents direct URL access to protected pages

3. **Component Layer (Action Buttons)**
   - Disables "Add Configuration" button without `click_flood:write` permission
   - Disables "Edit" and "Toggle Status" actions without `click_flood:write` permission
   - Shows appropriate tooltips explaining permission requirements

4. **API Layer (Backend)**
   - Ultimate authority for permission validation
   - Validates permissions on every API request
   - Returns 403 Forbidden for unauthorized requests

#### Permission Check Flow

```
User Authentication
    ↓
Load Application
    ↓
Sidebar Component → usePermission('click_flood:read')
    ↓
API: GET /v1/staff/permission/check/click_flood:read
    ↓
Backend validates user permissions
    ↓
Returns true/false
    ↓
┌─────────────────┬─────────────────┐
│ Has Permission  │ No Permission   │
│ - Show menu     │ - Hide menu     │
│ - Allow access  │ - Block access  │
└─────────────────┴─────────────────┘
```

#### Implementation Example

```typescript
// Page-level permission check
const { hasPermission, loading } = usePermission(PERMISSIONS.CLICK_FLOOD.READ);

if (loading) return <LoadingSpinner />;
if (!hasPermission) {
  // Show access denied and redirect
  return <AccessDenied />;
}

// Component-level permission check for actions
const { hasPermission: canWrite } = usePermission(PERMISSIONS.CLICK_FLOOD.WRITE);

<Button disabled={!canWrite} onClick={handleCreate}>
  Add Configuration
</Button>
```

**Note:** All permission implementation details, including technical architecture, testing strategies, and code examples, are documented in this section. For E2E test implementation, see the test files in `e2e/tests/click-flood-detection/`.

---

## 2. Technical Implementation

### 2.1 Architecture Overview

The CFD feature is built on a modern React stack, leveraging **Redux Toolkit (RTK) Query** for state management and API interactions. RTK Query provides a robust, centralized data fetching and caching layer, while integrating seamlessly with the existing **ApiService** for comprehensive error handling, retry logic, and request/response interceptors.

```
┌───────────────────────────────────────────────────────────────────┐
│                        Client Layer (React)                       │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌───────────────────────┐     ┌────────────────┐                 │
│  │ ClickFloodDetection   │ --> │ CFDFilterPanel │                 │
│  │       Client          │     └────────────────┘                 │
│  └───────────────────────┘                                        │
│           │                                                       │
│           ├─────> CFDConfigurationFormModal (Create/Edit Configs) │
│           │                                                       │
│           └─────> CFDDataTable (Display/Actions)                  │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                            Hook Layer                             │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌───────────────────────────┐                                    │
│  │ useGetConfigurationsQuery ├─> RTK Query ──> ApiService ──> API │
│  │ (manages data fetching)   │                                    │
│  └───────────────────────────┘                                    │
│  ┌───────────────────────────┐                                    │
│  │ useCFDConfigurationForm   │ (Form State & Validation)          │
│  └───────────────────────────┘                                    │
│  ┌───────────────────────────┐                                    │
│  │ useCFDConfigurationSearch │ (Search & Filter Logic)            │
│  └───────────────────────────┘                                    │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                          Service Layer                            │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  RTK Query API Slice (`cfdApi.ts`):                               │
│  ├─ getConfigurations (Query)                                     │
│  ├─ createConfiguration (Mutation)                                │
│  ├─ updateConfiguration (Mutation)                                │
│  └─ toggleStatus (Mutation)                                       │
│                                                                   │
│  Data Transformers (`cfdTransformers.ts`):                        │
│  ├─ toApiRequestFormat (Client → API)                             │
│  ├─ fromApiResponseFormat (API → Client)                          │
│  └─ fromApiResponseArrayFormat (API Array → Client)               │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                         Integration Layer                         │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Custom Base Query (`apiServiceBaseQuery`):                       │
│  ├─ Wraps existing ApiService                                     │
│  ├─ Preserves interceptors & retry logic                          │
│  ├─ Maintains error handling                                      │
│  └─ Enables RTK Query features                                    │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                             API Layer                             │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  GET    /v1/staff/click-flood-detection-configs                   │
│  POST   /v1/staff/campaigns/click-flood-configs/create            │
│  PUT    /v1/staff/campaigns/click-flood-detection-configs/{id}    │
│  PUT    /v1/staff/campaigns/click-flood-configs/update-status     │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

### 2.2 Configuration Hierarchy & Inheritance

The CFD system uses a three-tier hierarchical configuration structure:

```
                    ┌──────────────────┐
                    │   GLOBAL RULE    │
                    │  (System-wide)   │
                    └────────┬─────────┘
                             │
                    Inherits │ If no override
                             ↓
                    ┌──────────────────┐
                    │  CAMPAIGN RULE   │
                    │ (Campaign-level) │
                    └────────┬─────────┘
                             │
                    Inherits │ If no override
                             ↓
                    ┌──────────────────┐
                    │ CAMPAIGN_SITE    │
                    │  (Site-specific) │
                    └──────────────────┘
```

**Inheritance Rules:**

1. **Global Configurations**: No inheritance; defines baseline thresholds for all campaigns.
2. **Campaign Configurations**:
   - Inherit from Global if a threshold is not explicitly set.
   - Override Global thresholds when specified.
3. **Campaign-Site Configurations**:
   - **First priority**: Inherit from a matching Campaign configuration (same `campaignId`).
   - **Second priority**: Inherit from Global if no matching Campaign configuration exists.
   - Override inherited values when specified.

### 2.3 Data Flow

**Create Configuration:**
```
User Action (Clicks "Add Configuration")
    ↓
CFDConfigurationFormModal Component Opens
    ↓
Form Validation (useCFDConfigurationForm)
    ↓
Submit Handler (Calls `createConfiguration` mutation hook)
    ↓
API Call: POST /v1/staff/click-flood-detection/configurations
    ↓
Backend API Processing
    ↓
Response Received
    ↓
RTK Query Cache is Automatically Updated
    ↓
Table Re-renders with New Data
```

**Update Configuration:**
```
User Action (Clicks "Edit" icon)
    ↓
CFDConfigurationFormModal Component Opens with Existing Data
    ↓
Form Validation (useCFDConfigurationForm)
    ↓
Submit Handler (Calls `updateConfiguration` mutation hook)
    ↓
API Call: PUT /v1/staff/click-flood-detection/configurations/{id}
    ↓
Backend API Processing
    ↓
Response Received
    ↓
RTK Query Cache is Automatically Updated
    ↓
Table Re-renders with Updated Data
```

### 2.4 Component Architecture

#### Main Components

| Component | Responsibility | Location |
|-----------|---------------|----------|
| **ClickFloodDetectionClient** | Main orchestrator component, ties hooks and components together. | `src/components/click-flood-detection/ClickFloodDetectionClient.tsx` |
| **CFDConfigurationFormModal** | Multi-step wizard for creating and editing configurations. | `src/components/click-flood-detection/CFDConfigurationFormModal.tsx` |
| **CFDFilterPanel** | Search and filter UI. | `src/components/click-flood-detection/CFDFilterPanel.tsx` |
| **ClickFloodDetectionDataTable** | Data table with sorting, pagination, and inheritance display. | `src/components/click-flood-detection/index.ts` |
| **BulkActionsPanel** | Appears for bulk enable/disable actions. | `src/components/click-flood-detection/BulkActionsPanel.tsx` |
| **StatusToggle** | Individual rule status toggle switch. | `src/components/click-flood-detection/StatusToggle.tsx` |
| **ViewModeToggle** | Switches between GROUP and LIST view modes. | `src/components/click-flood-detection/ViewModeToggle.tsx` |
| **InheritanceIndicator** | Visually indicates if a value is inherited. | `src/components/click-flood-detection/InheritanceIndicator.tsx` |
| **ThresholdDisplay** | Formats and displays threshold values. | `src/components/click-flood-detection/ThresholdDisplay.tsx` |

#### Custom Hooks & RTK Query Hooks

| Hook | Purpose | Location |
|------|---------|----------|
| **useGetConfigurationsQuery** | Fetches all CFD configurations and manages caching. | `src/store/features/cfd/cfdApi.ts` |
| **useCreateConfigurationMutation** | Handles the creation of a new configuration. | `src/store/features/cfd/cfdApi.ts` |
| **useUpdateConfigurationMutation** | Handles updates to an existing configuration. | `src/store/features/cfd/cfdApi.ts` |
| **useToggleStatusMutation** | Handles single or bulk status updates. | `src/store/features/cfd/cfdApi.ts` |
| **useCFDConfigurationForm** | Manages the state and validation logic for the multi-step creation/edit form. Includes draft auto-save functionality. | `src/hooks/useCFDConfigurationForm.ts` |
| **useCFDConfigurationSearch** | Handles the logic for filtering and searching configurations based on user input in the `CFDFilterPanel`. | `src/hooks/useCFDConfigurationSearch.ts` |

### 2.5 Type System

**Core Types** (`src/types/cfd.ts`)

```typescript
// Base configuration interface from the API
export interface ClickFloodDetectionConfigResponse {
  id: number;
  configLevel: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaignId: number | null;
  siteIds: number[] | null;
  minuteThreshold: number;
  enableDetectMinute: boolean;
  hourThreshold: number;
  enableDetectHour: boolean;
  dayThreshold: number;
  enableDetectDay: boolean;
  enableNotification: boolean;
  emailRecipients: string[];
  status: boolean;
  updatedOn: string;
  createdOn?: string;
  createdBy?: string;
  updatedBy?: string | null;
}

// Enriched configuration type used in the client
export interface CFDConfiguration extends ClickFloodDetectionConfigResponse {
  name?: string; // Campaign name, added client-side
  children?: number[];
}

// Configuration with computed inheritance data for the UI
export interface CFDConfigurationWithInheritance extends CFDConfiguration {
  inheritedThresholds: {
    minuteThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    hourThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    dayThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  };
  inheritanceChain: number[];
  hasConflicts: boolean;
  isOrphaned: boolean;
}
```

### 2.6 State Management

The CFD feature leverages a sophisticated state management architecture that combines RTK Query with custom hooks and local state:

1.  **Data State (RTK Query with ApiService Integration)**:
    *   Uses a dedicated **API slice** (`@/store/features/cfd/cfdApi.ts`) that integrates with the existing ApiService through a custom base query.
    *   **Optimistic Updates**: All mutations (create, update, toggle status) implement optimistic updates for immediate UI feedback with automatic rollback on error.
    *   **Retry Prevention**: Mutations are configured with `retries: 0` to prevent duplicate API calls, as ApiService handles retry logic internally.
    *   **Data Transformation**: Automatic transformation between API response format and client-side data structures using `cfdTransformers.ts`.
    *   **Cache Management**: RTK Query automatically handles caching, but with simplified tag-based invalidation to prevent refetch loops.

2.  **Form State (`useCFDConfigurationForm`)**:
    *   Manages the state of the multi-step wizard for creating and editing configurations.
    *   Handles real-time validation with detailed error tracking for each step.
    *   Includes a draft auto-save feature that persists form state to `localStorage` every 2 seconds during creation mode.
    *   Supports both create and edit modes with proper data initialization.

3.  **Search & Filter State (`useCFDConfigurationSearch`)**:
    *   Manages search and filtering logic for the CFD configurations.
    *   Provides real-time filtering capabilities across multiple fields.
    *   Handles complex search scenarios with multiple criteria.

4.  **UI State**:
    *   Standard React `useState` and `useRef` hooks manage local UI state such as modal visibility, selected items for bulk actions, and loading states.
    *   **Concurrent Request Prevention**: Uses `useRef` to track in-flight requests and prevent duplicate API calls.
    *   **Toast Notifications**: Integrated with Sonner for user feedback on successful operations and errors.

### 2.7 ApiService Integration

The CFD feature seamlessly integrates with the existing ApiService through a custom base query (`apiServiceBaseQuery`):

**Integration Benefits:**
- **Preserved Functionality**: Maintains all existing ApiService features (interceptors, retry logic, logging)
- **Enhanced Error Handling**: Leverages the robust ApiError class with correlation ID tracking
- **Request/Response Interceptors**: Automatic authentication headers and response processing
- **Retry Logic**: Intelligent retry for transient failures (502, 503, 504, 429)
- **Logging**: Comprehensive request/response logging for debugging

**Custom Base Query Implementation:**
```typescript
export const apiServiceBaseQuery: BaseQueryFn<
  CustomBaseQueryArgs,
  unknown,
  CustomBaseQueryError
> = async (args) => {
  const apiService = getApiService();
  const { url, method = 'GET', body, params, headers, retries } = args;
  
  try {
    let response;
    const config: ApiRequestConfig = {
      ...(retries !== undefined && { retries }),
      ...(headers && { headers }),
      ...(params && { params }),
    };

    switch (method) {
      case 'GET': response = await apiService.get(url, config); break;
      case 'POST': response = await apiService.post(url, body, config); break;
      case 'PUT': response = await apiService.put(url, body, config); break;
      case 'PATCH': response = await apiService.patch(url, body, config); break;
      case 'DELETE': response = await apiService.delete(url, body, config); break;
    }

    return { data: response.data };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        error: {
          status: error.status || 500,
          data: error.response?.data,
          error: error.message,
        },
      };
    }
    // Handle other error types...
  }
};
```

### 2.8 Key Features Implementation

#### View Mode Toggle

The CFD interface supports two view modes for displaying configurations:

*   **GROUP Mode (Default):** Organizes configurations by hierarchy (Global → Campaign → Site), showing visual inheritance relationships.
*   **LIST Mode:** Displays all configurations in a flat, sorted list, which is easier for searching and filtering.

#### Draft Autosave

When creating a new configuration, the form data is automatically saved to `localStorage` every 2 seconds. If the browser is closed or crashes, the user can restore the draft upon reopening the form. This feature is only active in "create" mode.

```typescript
// In useCFDConfigurationForm.ts
useEffect(() => {
  if (mode !== 'create' || typeof window === 'undefined') return;

  const timer = setTimeout(() => {
    localStorage.setItem('cfd-rule-form-draft', JSON.stringify(formData));
  }, 2000); // Autosave delay

  return () => clearTimeout(timer);
}, [formData, mode]);
```

#### UI Updates via RTK Query

Instead of manual cache updates, the system leverages RTK Query's automatic cache invalidation. Endpoints are configured with `providesTags` and mutations with `invalidatesTags`. When a mutation is successful, RTK Query automatically re-fetches the data associated with the invalidated tags, ensuring the UI always reflects the true state of the backend data.

```typescript
// In cfdApi.ts (simplified)
export const cfdApi = createApi({
  // ...
  endpoints: (builder) => ({
    getConfigurations: builder.query<CFDConfiguration[], void>({
      query: () => 'configurations',
      providesTags: ['CFD'],
    }),
    createConfiguration: builder.mutation<void, Partial<CFDConfiguration>>({
      query: (data) => ({ url: 'configurations', method: 'POST', body: data }),
      invalidatesTags: ['CFD'], // Invalidate cache on success
    }),
  }),
});
```

#### Data Transformation

The `cfdTransformers.ts` utility handles the transformation between API response format and client-side data structures:

**Key Transformations:**
- **Email Recipients**: Converts between comma-separated string (API) and array (client)
- **Null Handling**: Ensures proper null/undefined handling for optional fields
- **Type Safety**: Maintains TypeScript type safety across transformations
- **Error Handling**: Provides graceful fallbacks for malformed data

**Functions:**
- `toApiRequestFormat()`: Converts client data to API request format
- `fromApiResponseFormat()`: Converts single API response to client format
- `fromApiResponseArrayFormat()`: Converts API response array to client format

#### Inheritance Calculation

The `cfdInheritance.ts` utility contains the core logic to calculate effective thresholds for each rule by traversing the inheritance chain (Site → Campaign → Global). This logic is used within the form to show inherited defaults and in the data table to display the correct values.

---

## 3. API Endpoints

The application communicates with the backend via a set of RESTful API endpoints defined in the RTK Query API slice (`@/store/features/cfd/cfdApi.ts`). All endpoints integrate with the existing ApiService for comprehensive error handling, retry logic, and request/response interceptors.

### 3.1 Fetch All CFD Configurations

**Endpoint:** `GET /v1/staff/click-flood-detection-configs`

**Description:** Retrieves all CFD configurations across all levels.

**Authentication:** Required (Bearer token via ApiService interceptors)

**RTK Query Hook:** `useGetConfigurationsQuery`

**Response (Success - 200 OK):**
```json
[
  {
    "id": 1,
    "configLevel": "GLOBAL",
    "campaignId": null,
    "siteIds": null,
    "minuteThreshold": 100,
    "enableDetectMinute": true,
    "hourThreshold": 500,
    "enableDetectHour": true,
    "dayThreshold": 2000,
    "enableDetectDay": true,
    "enableNotification": true,
    "emailRecipients": "admin@example.com",
    "status": true,
    "createdOn": "2024-12-19T10:00:00Z",
    "createdBy": "admin@accesstrade.com",
    "updatedOn": "2024-12-19T10:00:00Z"
  }
]
```

**Note:** The API returns `emailRecipients` as a comma-separated string, which is automatically transformed to an array by `cfdTransformers.ts`.

### 3.2 Create New CFD Configuration

**Endpoint:** `POST /v1/staff/campaigns/click-flood-configs/create`

**Description:** Creates a new click flood detection configuration with optimistic updates.

**Authentication:** Required (Bearer token via ApiService interceptors)

**RTK Query Hook:** `useCreateConfigurationMutation`

**Request Body:**
```json
{
  "configLevel": "CAMPAIGN",
  "campaignId": 12345,
  "siteIds": null,
  "minuteThreshold": 50,
  "enableDetectMinute": true,
  "hourThreshold": 300,
  "enableDetectHour": true,
  "dayThreshold": 1500,
  "enableDetectDay": true,
  "enableNotification": true,
  "emailRecipients": "manager@example.com",
  "status": true
}
```

**Response (Success - 201 Created):**
```json
{
  "data": {
    "id": 2,
    "configLevel": "CAMPAIGN",
    "campaignId": 12345,
    "siteIds": null,
    "minuteThreshold": 50,
    "enableDetectMinute": true,
    "hourThreshold": 300,
    "enableDetectHour": true,
    "dayThreshold": 1500,
    "enableDetectDay": true,
    "enableNotification": true,
    "emailRecipients": "manager@example.com",
    "status": true,
    "createdOn": "2024-12-19T10:00:00Z",
    "updatedOn": "2024-12-19T10:00:00Z"
  },
  "message": "Configuration created successfully"
}
```

**Optimistic Updates:** The UI updates immediately with a temporary ID, then updates with the real ID upon successful response.

### 3.3 Update CFD Configuration

**Endpoint:** `PUT /v1/staff/campaigns/click-flood-detection-configs/{id}`

**Description:** Updates an existing CFD configuration with optimistic updates. Only provided fields are updated.

**Authentication:** Required (Bearer token via ApiService interceptors)

**RTK Query Hook:** `useUpdateConfigurationMutation`

**Request Body:**
```json
{
  "minuteThreshold": 75,
  "hourThreshold": 400,
  "emailRecipients": "updated-manager@example.com"
}
```

**Response (Success - 200 OK):**
```json
{
  "data": {
    "id": 2,
    "configLevel": "CAMPAIGN",
    "campaignId": 12345,
    "siteIds": null,
    "minuteThreshold": 75,
    "enableDetectMinute": true,
    "hourThreshold": 400,
    "enableDetectHour": true,
    "dayThreshold": 1500,
    "enableDetectDay": true,
    "enableNotification": true,
    "emailRecipients": "updated-manager@example.com",
    "status": true,
    "createdOn": "2024-12-19T10:00:00Z",
    "updatedOn": "2024-12-19T10:30:00Z"
  },
  "message": "Configuration updated successfully"
}
```

### 3.4 Bulk Toggle Configuration Status

**Endpoint:** `PUT /v1/staff/campaigns/click-flood-configs/update-status`

**Description:** Enables or disables multiple configurations in a single operation with optimistic updates.

**Authentication:** Required (Bearer token via ApiService interceptors)

**RTK Query Hook:** `useToggleStatusMutation`

**Request Body:**
```json
{
  "cfcIds": [1, 2, 3],
  "status": false
}
```

**Response (Success - 200 OK):**
```json
{
  "data": {
    "updated": 3
  },
  "message": "3 configuration(s) updated successfully"
}
```

**Note:** The request uses `cfcIds` field name as required by the API, while the RTK Query hook accepts `configurationIds` for better developer experience.

---

## 4. Usage Guidelines

### 4.1 Accessing the CFD Feature

1.  **Navigate to the Feature:**
    *   Log in to AccessTrade ISTools.
    *   Click **"Click Flood Detection"** in the sidebar.
    *   URL: `https://{domain}/istools/click-flood-detection`
2.  **Required Permissions:**
    *   User must be an authenticated internal staff member.
    *   Valid auth cookies (`accountId`, `userUid`, `secretKey`) must be present.

### 4.2 Creating a New Configuration

Follow the 4-step wizard to create a new rule. The form includes real-time validation and allows you to inherit settings from parent configurations by leaving fields blank.

### 4.3 Editing an Existing Configuration

1.  **Locate the Configuration:** Find the rule in the data table.
2.  **Open Edit Modal:** Click the **Edit** icon (pencil) in the Actions column.
3.  **Modify Settings:** The same 4-step wizard opens, pre-filled with the rule's data. You can change any value.
4.  **Submit Changes:** Click **"Update Configuration"** on the final step.

**Note:** `configLevel`, `campaignId`, and `siteIds` cannot be changed after a rule is created. To modify these, you must create a new configuration and disable the old one.

### 4.4 Enabling/Disabling Configurations

You can toggle the status of a single rule using the switch in the "Status" column or enable/disable multiple rules at once using the bulk actions panel that appears when you select items in the table.

### 4.5 Searching and Filtering

The filter panel allows you to search and filter configurations by:
*   Configuration Level
*   Campaign (name or ID)
*   Site ID(s)
*   Status (Enabled/Disabled)

### 4.6 View Mode Selection

Switch between **GROUP** view (hierarchical) and **LIST** view (flat list) using the toggle buttons above the table to best suit your data analysis needs.

### 4.7 Draft Recovery

When creating a new rule, the form automatically saves a draft to your browser's `localStorage`. If you accidentally close the tab or your browser crashes, the system will offer to restore your draft the next time you open the creation form.

### 4.8 Understanding Inheritance

The data table uses visual indicators to show how settings are inherited:
*   **Green Badge**: The value is defined on the rule itself.
*   **Blue Badge with Arrow**: The value is inherited from a parent rule (e.g., a Site rule inheriting from a Campaign rule).
*   **Orange Badge**: The rule has a conflict (e.g., it's an orphan or has inconsistent thresholds).

---

## 5. Validation Rules & Logic

The validation logic is implemented in the `useCFDConfigurationForm` hook and is triggered in real-time as you type and when you navigate between steps.

### 5.1 Configuration Level Validation (Step 1)

| Field | Rule Level | Validation Rule | Error Message |
|-------|-----------|-----------------|---------------|
| `configLevel` | All | Required | "Configuration level is required" |
| `campaignId` | CAMPAIGN, CAMPAIGN_SITE | Required, must be numeric | "Campaign is required" |
| `siteIds` | CAMPAIGN_SITE | Required, comma-separated integers | "Site IDs are required" |
| `siteIds` | CAMPAIGN_SITE | Max 1,000 IDs | "Maximum of 1,000 Site IDs allowed" |
| `siteIds` | CAMPAIGN_SITE | All IDs must be positive integers | "Site IDs must be comma-separated positive integers" |

### 5.2 Threshold Validation (Step 2)

| Threshold | Validation Rules |
|-----------|------------------|
| **General** | At least one threshold (Minute, Hour, or Day) must be enabled. |
| **All (If Enabled)** | Must be a positive integer greater than 0. |
| **All (If Disabled)** | Must be a valid integer (0 or greater). This is an OpenAPI requirement. |
| **Minute** | Max value: 1,000,000. Must be ≤ Hour threshold (if Hour is enabled). |
| **Hour** | Max value: 10,000,000. Must be ≥ Minute threshold and ≤ Day threshold. |
| **Day** | Max value: 50,000,000. Must be ≥ Hour threshold (if Hour is enabled). |

### 5.3 Email Validation (Step 3)

| Field | Validation Rule | Error Message |
|-------|-----------------|---------------|
| `emailRecipients` | Required if notifications are enabled | "At least one email recipient is required" |
| `emailRecipients` | Must be a valid email format (RFC 5322) | "Invalid email format: {invalid_email}" |
| `emailRecipients` | Comma-separated list for multiple emails | N/A (parsed automatically) |

---

## 6. Troubleshooting Guide

This section remains largely the same but is now consistent with the updated implementation (e.g., mentioning RTK Query, correct hook names).

### 6.1 Common Errors

*   **"Campaign is required..."**: Ensure a campaign is selected from the async dropdown. Check the browser's network tab to see if the API call to fetch campaigns is succeeding.
*   **"Site IDs must be..."**: Check for invalid characters, spaces, or non-numeric values. IDs must be positive integers separated only by commas.
*   **"Minute threshold must be ≤ hour threshold"**: Ensure thresholds follow the hierarchical rule: Minute ≤ Hour ≤ Day.
*   **"Invalid email format"**: Check for typos, missing `@` symbols, or incorrect domain parts.

### 6.2 API Errors

The CFD feature uses the enhanced `ApiError` class for comprehensive error handling:

**Error Classification:**
*   **Status 401: Unauthorized**: Your session has likely expired. Log out and log back in.
*   **Status 500: Internal Server Error**: This is a server-side issue. Refresh the page and if the problem persists, contact the development team with the error details from the browser console.
*   **Status 502/503/504: Service Unavailable**: Temporary server issues. The system will automatically retry these requests.
*   **Status 429: Rate Limited**: Too many requests. Wait a moment before trying again.

**Enhanced Error Features:**
*   **Correlation ID Tracking**: All errors include correlation IDs for request tracing
*   **Retry Logic**: Automatic retry for retryable errors (502, 503, 504, 429)
*   **Error Message Extraction**: Intelligent extraction of user-friendly error messages from API responses
*   **JSON Serialization**: Complete error context available for debugging

**Error Message Priority:**
1. Original error message from the error object
2. `errorMessage` field from API response
3. `message` field from API response  
4. `error` field from API response
5. String response data
6. Fallback: "An unexpected error occurred"

### 6.3 UI/UX Issues

*   **Modal Won't Close**: Check for and resolve any validation errors displayed in the form.
*   **Form Data Lost**: The draft-saving feature is only for "create" mode and requires `localStorage` to be enabled in your browser. It will not work in private/incognito mode.
*   **Campaign Search Returns No Results**: Check your network connection and the spelling of your search term. Try searching by a known campaign ID.

---

## 7. Additional Recommendations

This section provides general advice for monitoring, maintenance, and future enhancements and remains relevant.

### 7.1 Monitoring and Alerting
- Monitor API performance (response times, error rates).
- Track user activity (rule creation/modification).
- Set up alerts for high error rates or slow API responses.

### 7.2 Maintenance Procedures
- Regularly audit active rules and clean up disabled or orphaned configurations.
- Perform database checks for duplicates.
- Rotate logs to manage disk space.

### 7.3 Testing Coverage

The CFD feature includes comprehensive testing at multiple levels:

**Unit Testing (Jest + React Testing Library):**
- **API Error Handling**: 1,029 tests covering ApiError class functionality, retry logic, and error message extraction
- **CFD API Slice**: Complete test coverage for all RTK Query endpoints with optimistic updates
- **Data Transformers**: Tests for `cfdTransformers.ts` ensuring proper data format conversion
- **Custom Hooks**: Tests for `useCFDConfigurationForm` and `useCFDConfigurationSearch`
- **Components**: Individual component tests for all CFD UI components

**E2E Testing (Playwright):**
- **CFD Workflows**: 100+ E2E tests covering complete user journeys
- **CRUD Operations**: Create, read, update, and status toggle operations
- **Bulk Actions**: Multi-selection and bulk enable/disable functionality
- **Form Validation**: Multi-step form validation and error handling
- **Search & Filtering**: Real-time search and filter functionality

**Test Coverage Thresholds:**
- **Global Minimum**: 70% lines, 70% statements, 60% branches, 65% functions
- **Services**: 80% lines, 75% branches, 80% functions
- **Lib Utilities**: 80% lines, 75% branches, 80% functions
- **Utils**: 70% lines, 65% branches, 70% functions

**Test Commands:**
```bash
# Unit tests
npm test
npm run test:watch
npm run test:coverage

# E2E tests
npm run test:e2e
npm run test:e2e:ui
npm run test:e2e:debug
```

### 7.4 Future Enhancement Roadmap
- **Short-term**: Bulk rule import/export, enhanced filtering, and a full audit trail.
- **Medium-term**: Rule templates, advanced analytics, and ML-based rule suggestions.
- **Long-term**: A real-time monitoring dashboard and potential mobile application.

---

## 8. Implementation Status & Recent Changes

### 8.1 Current Implementation Status

**Version 5.0.0 (December 19, 2024)**

The CFD feature has been fully implemented with the following key improvements:

**✅ Completed Features:**
- **RTK Query Integration**: Complete migration from custom hooks to RTK Query with optimistic updates
- **ApiService Integration**: Seamless integration with existing ApiService for error handling and retry logic
- **Data Transformers**: Robust data transformation layer for API/client format conversion
- **Enhanced Error Handling**: Comprehensive error handling with ApiError class improvements
- **Optimistic Updates**: All mutations implement optimistic updates for immediate UI feedback
- **Comprehensive Testing**: 1,000+ unit tests and 100+ E2E tests with full coverage
- **Type Safety**: Complete TypeScript coverage with strict type checking

**🔧 Technical Improvements:**
- **Custom Base Query**: `apiServiceBaseQuery` bridges RTK Query with existing ApiService
- **Retry Prevention**: Mutations configured with `retries: 0` to prevent duplicate calls
- **Correlation ID Tracking**: Enhanced error tracking and debugging capabilities
- **Toast Notifications**: User-friendly feedback using Sonner library
- **Concurrent Request Prevention**: Prevents duplicate API calls using `useRef` tracking

**📊 Test Coverage:**
- **Unit Tests**: 1,029 tests for ApiError class alone
- **E2E Tests**: 100+ tests covering complete user workflows
- **Coverage Thresholds**: Exceeds minimum requirements across all categories
- **Mock Service Worker**: Comprehensive API mocking for testing

### 8.2 Migration Notes

**From Custom Hooks to RTK Query:**
- All data fetching now uses RTK Query hooks (`useGetConfigurationsQuery`, etc.)
- Optimistic updates replace manual cache management
- Error handling is centralized through ApiService integration
- Type safety is enhanced with proper TypeScript generics

**API Endpoint Changes:**
- Updated to current backend endpoints (`/v1/staff/click-flood-detection-configs`)
- Proper request/response format handling with transformers
- Enhanced error response processing

**State Management Evolution:**
- RTK Query handles server state automatically
- Custom hooks manage form and UI state
- Local state uses React hooks with proper cleanup

### 8.3 Performance Optimizations

- **Optimistic Updates**: Immediate UI feedback without waiting for server response
- **Retry Prevention**: Prevents unnecessary duplicate API calls
- **Efficient Caching**: RTK Query's intelligent caching reduces redundant requests
- **Concurrent Request Management**: Prevents race conditions in status toggles
- **Data Transformation**: Efficient client-side data processing

## 9. Appendix

This section can be used for glossaries, contact lists, or other reference materials.
