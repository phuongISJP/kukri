# Click Session Search - Technical Documentation

## Document Metadata

| Property | Value |
|----------|-------|
| **Document Title** | Click Session Search Feature - Technical Documentation |
| **Creation Date** | November 10, 2025 |
| **Last Updated** | November 19, 2025 |
| **Document Version** | 1.1.0 |
| **Author** | Development Team |
| **Contact** | dev-team@accesstrade.vn |
| **Review Status** | ✅ Active |
| **Target Audience** | Developers, System Administrators, Internal Staff |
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

**Click Session Search** is a data retrieval and analysis feature that enables internal staff to search and display detailed click session information from the AccessTrade platform. It allows users to search for specific sessions by campaign and session IDs, retrieve session metadata, and analyze click patterns with comprehensive filtering and export capabilities.

The feature supports searching across multiple sessions simultaneously (up to 100 per request) and provides session details including site information, creative IDs, click timestamps, and additional tracking parameters.

### 1.2 Primary Objectives

The Click Session Search feature aims to:

1. **Enable Session Data Access**: Provide internal staff with a streamlined interface to search and retrieve session data
2. **Support Multi-Session Search**: Allow bulk search of up to 100 session IDs in a single request
3. **Facilitate Data Analysis**: Display comprehensive session metadata for analysis and troubleshooting
4. **Ensure Data Integrity**: Validate input data and prevent duplicate or invalid session ID submissions
5. **Maintain Performance**: Optimize data retrieval and rendering for large datasets
6. **Support Campaign Context**: Link session searches to specific campaigns for better data organization

### 1.3 Business Goals

- **Operational Efficiency**: Reduce time spent searching for individual session data
- **Troubleshooting Support**: Enable faster identification and resolution of click-related issues
- **Data-Driven Decisions**: Provide accurate session data for analysis and reporting
- **Internal Transparency**: Give internal staff visibility into click session details
- **Multi-Country Support**: Support ID, VN, TH market operations with consistent interface
- **Audit Trail**: Maintain comprehensive logs of session search activities

### 1.4 Target Audience

| Audience | Use Case |
|----------|----------|
| **Internal Staff** | Search sessions, analyze click patterns, troubleshoot issues |
| **Operations Team** | Monitor session data, verify click integrity |
| **Campaign Managers** | Access session details for campaign performance analysis |
| **System Administrators** | Monitor system usage, manage data retention |
| **Developers** | Extend functionality, integrate with reporting systems |
| **Quality Assurance** | Verify click data accuracy and completeness |

### 1.5 Integration Points

The Click Session Search feature integrates with:

- **Authentication System**: Uses `AuthContext` for user authentication and authorization
- **Campaign Management**: Integrates with `CampaignAsyncSelect` for campaign selection
- **Backend API**: Communicates with backend service via `POST /v1/staff/sessions/get` endpoint
- **State Management**: Uses Redux Toolkit (RTK) Query for data fetching and caching
- **UI Components**: Leverages shared UI components (Panel, Form, Button, Table) from design system
- **Date/Time Handling**: Uses `dayjs` library for timestamp formatting
- **Data Export**: Supports session data export for external analysis
- **Notification System**: Integrates with success/error notification display

---

## 2. Technical Implementation

### 2.1 Architecture Overview

The Click Session Search feature follows a modern React architecture pattern with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────────┐
│                      Client Layer (React)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────┐        page.tsx                       │
│  │ Click Session Page   │    (Main Container)                   │
│  │ (Main Container)     │           │                           │
│  └──────────────────────┘           │                           │
│           │                          ├─────────────────┐        │
│           │                          │                 │        │
│           ├─────────────────────────▶ SessionFilterPanel │       │
│           │                         │  (Filter + Search)        │
│           │                         └──────────────────┘        │
│           │                                                     │
│           │        ┌─ sessionApi hook ─────────────────────┐   │
│           └───────▶│  useSearchSessionsMutation            │   │
│                    └─ RTK Query Mutation ──────────────────┘   │
│                                                                 │
│           ┌──────────────────────────────────────────────────┐ │
│           │ SessionDataTable (Results Display)               │ │
│           │ - Renders session rows                           │ │
│           │ - Expandable row details                         │ │
│           │ - Copy to clipboard functionality                │ │
│           │ - Loading/Error/Empty states                     │ │
│           └──────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                      Hook Layer (RTK Query)                     │
├─────────────────────────────────────────────────────────────────┤
│  sessionApi.ts (Redux Toolkit Query API slice)                  │
│  - Endpoint: POST /v1/staff/sessions/get                        │
│  - Response transformation                                      │
│  - Error handling and logging                                   │
│  - Tag-based invalidation for cache management                  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                    Utility Layer (Data Processing)              │
├─────────────────────────────────────────────────────────────────┤
│  sessionUtils.ts Functions:                                     │
│  - generateSessionIds: Add MD5 prefix to session IDs            │
│  - transformSessionData: Map API response to table format       │
│  - formatClickTime: Normalize timestamp display                 │
│  - copyToClipboard: Browser clipboard operations                │
│  - truncateText: Format long text for display                   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                       Network Layer                             │
├─────────────────────────────────────────────────────────────────┤
│  apiService (Shared Error Handling & Retry Logic)               │
│  - Request interceptors                                         │
│  - Response interceptors                                        │
│  - Error transformation                                         │
│  - Retry mechanism                                              │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                    Backend API Service                          │
├─────────────────────────────────────────────────────────────────┤
│  POST /v1/staff/sessions/get                                    │
│  - Session data retrieval                                       │
│  - Multi-session search support                                 │
│  - Data filtering and sorting                                   │
```

### 2.2 Component Hierarchy

```
page.tsx (Main Container)
├── SessionFilterPanel.tsx
│   ├── CampaignAsyncSelect (Campaign selection)
│   ├── Textarea (Session IDs input)
│   ├── Search Button
│   └── Reset Button
│
└── SessionDataTable.tsx (Results)
    ├── Table (Tailwind-styled)
    │   ├── Header Row
    │   ├── Data Rows (with expandable details)
    │   ├── Copy Button (per row)
    │   └── Loading/Error/Empty States
    │
    └── Pagination Controls (if needed)
```

### 2.3 Data Flow Diagram

**User Flow:**
```
1. User selects Campaign from dropdown
                │
                ▼
2. User enters Session IDs (one per line, up to 100)
                │
                ▼
3. User clicks Search button
                │
                ▼
4. Client-side validation:
   - Campaign required
   - Session IDs required
   - Maximum 100 IDs
   - No duplicates
                │
                ▼
5. If validation passes:
   - Session IDs are prefixed with MD5(campaignNo)
   - generateSessionIds utility adds prefix
                │
                ▼
6. RTK Query mutation triggered:
   - POST /v1/staff/sessions/get
   - Body: { campaignNo, sessionIds: [...] }
                │
                ▼
7. API Response received:
   - Response transformed via transformSessionData
   - Timestamps formatted with formatClickTime
   - Data mapped to SessionTableRow format
                │
                ▼
8. Results displayed in SessionDataTable
   - Loading state shown during request
   - Error state if API fails
   - Empty state if no results
   - Data rows with expandable details
                │
                ▼
9. User can:
   - Copy session details to clipboard
   - Expand rows for additional info
   - Reset form to search again
   - Export data (future enhancement)
```

### 2.4 Key Technologies & Libraries

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.x | UI framework |
| Next.js | 14.x | Framework & routing |
| Redux Toolkit | 1.9.x | State management |
| RTK Query | 1.9.x | Data fetching & caching |
| React Testing Library | Latest | Component testing |
| Jest | Latest | Test runner & unit testing |
| Playwright | Latest | E2E testing |
| dayjs | 1.11.x | Date/time formatting |
| ts-md5 | Latest | MD5 hashing for session IDs |
| Tailwind CSS | 3.x | Styling |
| Lucide React | Latest | Icons (Search, RotateCcw) |

### 2.5 File Structure

```
src/
├── components/
│   ├── click-session/
│   │   ├── SessionFilterPanel.tsx         # Filter & search UI
│   │   ├── SessionDataTable.tsx           # Results display
│   │   └── __tests__/
│   │       ├── SessionFilterPanel.test.tsx (24 tests)
│   │       └── SessionDataTable.test.tsx   (deleted - E2E coverage)
│   │
│   └── ui/
│       ├── tailwind/
│       │   ├── Panel.tsx                  # Container component
│       │   ├── Form.tsx                   # Form wrapper
│       │   ├── Button.tsx                 # Button component
│       │   ├── Table.tsx                  # Table component
│       │   └── ...
│       └── CampaignAsyncSelect.tsx        # Campaign dropdown
│
├── store/
│   ├── features/
│   │   └── session/
│   │       ├── sessionApi.ts              # RTK Query API slice (29 tests)
│   │       ├── __tests__/
│   │       │   └── sessionApi.test.ts
│   │       └── session.ts                 # Type definitions
│   │
│   ├── api/
│   │   └── baseQuery.ts                   # API configuration
│   │
│   └── hooks.ts                           # useAppDispatch, useAppSelector
│
├── utils/
│   ├── sessionUtils.ts                    # Utility functions (31 tests)
│   └── __tests__/
│       └── sessionUtils.test.ts
│
├── types/
│   └── session.ts                         # Type definitions
│
└── app/
    └── (staff)/
        └── click-session/
            └── page.tsx                   # Main page component
```

### 2.6 State Management

**Redux Store Structure:**

```typescript
store: {
  // RTK Query slices
  [sessionApi.reducerPath]: {
    queries: {
      // Cached mutation results
      // Key: mutation ID
      // Value: { data, status, error }
    }
  },
  
  // Other slices
  auth: { ... },
  campaign: { ... },
  // ...
}
```

**RTK Query Hook:**
```typescript
const [searchSessions, { isLoading, isError, error }] = useSearchSessionsMutation();
```

### 2.7 Permission & Access Control

**Permission System Overview:**

The Click Session feature implements permission-based access control to ensure only authorized users can view and search session data. Access is controlled through the `click_session:view` permission.

**Access Control Flow:**

```
User navigates to /istools/click-session
                │
                ▼
┌──────────────────────────────────────────┐
│ 1. Page Component Mounts                 │
│    - usePermission hook initializes      │
│    - loading = true                      │
└──────────────────────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│ 2. Permission API Call                   │
│    GET /v1/staff/permission/check/       │
│        click_session:view                │
└──────────────────────────────────────────┘
                │
        ┌───────┴────────┐
        │                │
        ▼                ▼
    [200 OK]         [403/401]
  hasPermission     hasPermission
    = true           = false
        │                │
        ▼                ▼
┌──────────────┐   ┌──────────────────────┐
│ 3a. Grant    │   │ 3b. Deny Access      │
│    Access    │   │  - Show "Access      │
│  - Show      │   │    Denied" message   │
│    loading   │   │  - Log warning       │
│    spinner   │   │  - Redirect to       │
│  - Render    │   │    /istools          │
│    page      │   └──────────────────────┘
│    content   │
└──────────────┘
```

**Permission Check Behavior:**

| Scenario | Menu Visibility | Direct URL Access | Behavior |
|----------|----------------|-------------------|----------|
| User has `click_session:view` | ✅ Visible | ✅ Allowed | Full access to feature |
| User lacks `click_session:view` | ❌ Hidden | ❌ Blocked | Redirected to dashboard |
| Permission loading | ⏳ Hidden temporarily | ⏳ Shows spinner | Waits for API response |
| Permission API error | ❌ Hidden | ❌ Blocked | Treats as no permission |

**Permission API Endpoint:**

| Property | Value |
|----------|-------|
| **URL** | `/v1/staff/permission/check/{permissionName}` |
| **Method** | `GET` |
| **Permission Name** | `click_session:view` |
| **Response** | `boolean` (true/false) |
| **Caching** | Enabled via usePermission hook |

**Security Considerations:**

1. **Frontend Protection**: Menu items hidden, routes protected
2. **Backend Validation**: API endpoints verify permissions server-side
3. **No Bypass**: Direct URL access also checks permissions
4. **Graceful Degradation**: Permission errors treated as denial
5. **Audit Trail**: Console warnings logged for denied access
6. **Independent Permissions**: Works separately from other features (e.g., Click Flood Detection)

**E2E Test Coverage:**

The permission system is thoroughly tested with 15 E2E test cases:

**Test File:** `e2e/tests/click-session/click-session-permissions.spec.ts`

**Test Suites:**

| Suite | Tests | Coverage |
|-------|-------|----------|
| Menu Visibility | 3 | Menu item show/hide based on permission |
| Route Protection | 5 | Page access control and redirects |
| Access Denied UI | 2 | Error message display |
| Integration | 3 | Interaction with other features |
| Error Handling | 2 | API errors and timeouts |

**Running Permission Tests:**

```powershell
# Run all permission tests
npm run test:e2e -- e2e/tests/click-session/click-session-permissions.spec.ts

# Run with UI mode for debugging
npm run test:e2e:ui -- e2e/tests/click-session/click-session-permissions.spec.ts

# Run specific test suite
npm run test:e2e -- e2e/tests/click-session/click-session-permissions.spec.ts -g "Menu Visibility"
```

**Permission Configuration Guide:**

To grant users access to Click Session:

1. **Database Configuration**: Add `click_session:view` permission to user role
2. **Backend API**: Ensure permission endpoint recognizes the permission
3. **Frontend Deployment**: Deploy updated frontend with permission checks
4. **Verification**: Test with user account to confirm access

**Troubleshooting Permission Issues:**

| Issue | Possible Cause | Solution |
|-------|---------------|----------|
| Menu item not showing | Permission not granted | Verify user has `click_session:view` permission in database |
| Redirect loop | Permission API error | Check network tab for API errors, verify endpoint |
| Always shows "Access Denied" | Frontend/backend mismatch | Ensure permission name matches: `click_session:view` |
| Loading forever | Permission API timeout | Check API endpoint availability and response time |

---

## 3. API Endpoints

### 3.1 Search Sessions Endpoint

**Endpoint Details:**

| Property | Value |
|----------|-------|
| **URL** | `/v1/staff/sessions/get` |
| **Method** | `POST` |
| **Authentication** | Required (Bearer Token) |
| **Rate Limiting** | Standard platform limits apply |
| **Timeout** | 30 seconds |
| **Max Payload** | 5MB |

### 3.2 Request Schema

**Request Format:**

```typescript
interface SessionSearchRequest {
  campaignNo: string;           // Campaign identifier (required)
  sessionIds: string[];         // Array of session IDs (required)
                                // Max: 100 IDs per request
                                // IDs prefixed with MD5(campaignNo)
}
```

**Example Request:**

```json
{
  "campaignNo": "12345",
  "sessionIds": [
    "e1f53135fb5a0ba1ab3c5748bb5e7c6f123abc456",
    "e1f53135fb5a0ba1ab3c5748bb5e7c6f789def012",
    "e1f53135fb5a0ba1ab3c5748bb5e7c6fabcdef345"
  ]
}
```

**Request Headers:**

```
Content-Type: application/json
Authorization: Bearer <access_token>
```

### 3.3 Response Schema

**Success Response (200 OK):**

```typescript
type SessionSearchResponse = SessionData[];

interface SessionData {
  sessionId: string;              // Unique session identifier
  rk: number;                     // Rank value
  siteId: string;                 // Publisher/Site identifier
  creativeId: string;             // Banner/Creative ID
  clickTime: string;              // Click timestamp "YYYY-MM-DD HH:mm:ss"
  additionalParameters?: Record<string, any>;  // Extra tracking data
}
```

**Example Response:**

```json
[
  {
    "sessionId": "sess_123456",
    "rk": 5,
    "siteId": "site_789",
    "creativeId": "creative_abc",
    "clickTime": "2025-11-10 14:30:45",
    "additionalParameters": {
      "referrer": "google.com",
      "device": "desktop",
      "country": "VN"
    }
  },
  {
    "sessionId": "sess_123457",
    "rk": 3,
    "siteId": "site_790",
    "creativeId": "creative_def",
    "clickTime": "2025-11-10 14:35:12",
    "additionalParameters": {}
  }
]
```

### 3.4 Error Responses

**Common Error Cases:**

| Status | Code | Message | Cause |
|--------|------|---------|-------|
| 400 | `INVALID_REQUEST` | Invalid campaign or session IDs | Malformed request body |
| 401 | `UNAUTHORIZED` | Authentication required | Missing or invalid token |
| 403 | `FORBIDDEN` | Insufficient permissions | User lacks access rights |
| 404 | `NOT_FOUND` | Sessions not found | No matching sessions in database |
| 500 | `SERVER_ERROR` | Internal server error | Backend service failure |

### 3.5 RTK Query Configuration

**sessionApi.ts Implementation:**

```typescript
export const sessionApi = createApi({
  reducerPath: 'sessionApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['Session'],
  endpoints: (builder) => ({
    searchSessions: builder.mutation<SessionSearchResponse, SessionSearchRequest>({
      query: (data) => ({
        url: '/v1/staff/sessions/get',
        method: 'POST',
        body: data,
        retries: 0,
      }),
      transformResponse: (response: SessionSearchResponse) => {
        // Log and validate response
        console.log('[Session API] Response count:', response?.length || 0);
        return Array.isArray(response) ? response : [];
      },
      transformErrorResponse: (error) => {
        // Transform error for consistent handling
        return {
          status: error.status || 500,
          data: error.data || null,
          message: error.message || 'An error occurred',
        };
      },
    }),
  }),
});
```

---

## 4. Usage Guidelines

### 4.1 Searching for Sessions

**Step-by-Step Guide:**

1. **Navigate to Click Session Page**
   - URL: `/staff/click-session` (or equivalent)
   - Ensure you have proper authentication

2. **Select Campaign**
   - Click on Campaign dropdown field
   - Search by campaign name or ID
   - Select desired campaign from dropdown options
   - Selection is required before search

3. **Enter Session IDs**
   - Click in Session IDs textarea
   - Enter session IDs (one per line)
   - Maximum 100 IDs per search
   - IDs should be validated by the backend
   - Whitespace is automatically trimmed

4. **Validate Input** (Automatic)
   - Form validates on search click:
     - Campaign must be selected
     - At least one session ID required
     - Maximum 100 session IDs enforced
     - Duplicate IDs detected and flagged
   - Error messages appear if validation fails

5. **Execute Search**
   - Click "Search" button
   - Loading indicator displays
   - Results appear when request completes

6. **Review Results**
   - Session data displays in table format
   - Each row shows: UUID, Rank, Site ID, Creative ID, Click Date
   - Click "Expand" icon to view additional parameters
   - Use "Copy" button to copy session details

7. **Export Data** (if available)
   - Select sessions you want to export
   - Click "Export" button
   - Download as CSV for external analysis

8. **Reset Form**
   - Click "Reset" button to clear all fields
   - Return to initial search state
   - Campaign and session IDs are cleared

### 4.2 Input Format & Examples

**Campaign Selection:**
```
Valid formats:
- Campaign name: "Summer 2025 Campaign"
- Campaign ID: "CAM-2025-001"
- Dropdown selection from list

Note: Only one campaign per search
```

**Session ID Input:**
```
Format (one per line):
sess_123456
sess_123457
sess_123458

Constraints:
- Minimum: 1 session ID
- Maximum: 100 session IDs
- Duplicates: Automatically detected
- Whitespace: Automatically trimmed
- Case: Preserved as entered

Example Block:
sess_2025_001
sess_2025_002
sess_2025_003
sess_2025_004
sess_2025_005
```

### 4.3 Understanding Results

**Table Columns:**

| Column | Format | Description |
|--------|--------|-------------|
| UUID | String | Unique session identifier |
| Rank (RK) | Number | Ranking value assigned to session |
| Site ID | String | Publisher/site identifier |
| Creative ID | String | Banner or creative identifier |
| Click Date | YYYY-MM-DD HH:mm:ss | Timestamp of click |
| Actions | Buttons | Copy, Expand buttons |

**Expandable Row Details:**
- Additional parameters (if present)
- Tracking data
- Device information
- Geographic data
- Referrer information

**Status Indicators:**

| State | Indicator | Meaning |
|-------|-----------|---------|
| Loading | Spinner | Search in progress |
| Success | Data rows | Results retrieved successfully |
| Error | Error message | API error or validation failure |
| Empty | Empty state | No sessions found for criteria |

### 4.4 Best Practices

**Search Efficiency:**
- Use smaller batches (10-20 sessions) for faster results
- Search during off-peak hours for production environments
- Cache previous searches to reduce API calls

**Data Quality:**
- Verify session IDs before entering
- Use copy-paste to avoid typos
- Check for duplicate IDs in bulk lists

**Troubleshooting:**
- If search fails, verify campaign selection
- Check session ID format matches backend expectations
- Review error message for specific guidance
- Contact support if API errors persist

---

## 5. Validation Rules & Logic

### 5.1 Form Validation

**Campaign Selection Validation:**

```typescript
Rule: Campaign selection is required
When: User clicks Search button
Then: 
  - If campaign NOT selected: Show error "Campaign selection is required"
  - If campaign selected: Proceed to session ID validation
Trigger: Search button click
Scope: Form-level, required field
Error Message: "Campaign selection is required"
```

**Session IDs Validation:**

```typescript
Rule 1: Session IDs field is required
When: Search button clicked
Then: If sessionIds empty or whitespace only → Error

Rule 2: Minimum one session ID required
When: Validation step
Then: After trimming lines, must have ≥ 1 ID

Rule 3: Maximum 100 session IDs
When: Validation step
Then: If sessionIds.length > 100 → Error with count
Message: "Maximum 100 session IDs allowed (you entered X)"

Rule 4: No duplicate session IDs
When: Validation step
Then: If duplicates found → Show error with examples
Message: "Duplicate session IDs found: id1, id2, id3 and X more"
Logic: Show first 3 duplicates, count remaining

Rule 5: Whitespace handling
When: Input processing
Then: Trim leading/trailing whitespace from each line
Ignore: Empty lines between entries
```

**Validation Sequence:**

1. Campaign required validation
2. Session IDs required validation
3. Session IDs format validation
4. Duplicate detection
5. Count validation

### 5.2 Data Transformation

**Session ID Prefix Generation:**

```typescript
Function: generateSessionIds(campaignNo: string, sessionIds: string[]): string[]

Process:
1. Calculate MD5 hash of campaignNo
   - Input: "12345"
   - Output: "e1f53135fb5a0ba1ab3c5748bb5e7c6f"

2. Prefix each session ID with MD5 hash
   - Before: ["sess_001", "sess_002"]
   - After: ["e1f53135...sess_001", "e1f53135...sess_002"]

3. Return prefixed array for API request

Purpose: Security & data integrity verification
Backend Validation: Backend verifies MD5 prefix matches campaignNo
```

**Data Transformation to Table Format:**

```typescript
Function: transformSessionData(sessions: SessionData[]): SessionTableRow[]

Mapping:
- sessionId          → uuid
- rk                 → rk
- siteId             → siteNo
- creativeId         → bannerId
- clickTime          → clickDate (formatted via formatClickTime)
- additionalParameters → additionalParameters
- (entire input)     → _original (store original for reference)

Result: Data restructured for table display
```

**Timestamp Formatting:**

```typescript
Function: formatClickTime(clickTime: string): string

Input Format: "2025-11-10 17:21:44" (YYYY-MM-DD HH:mm:ss)
Process:
1. Parse using dayjs with explicit format
2. Validate parsed date is valid
3. If valid: Format to "YYYY-MM-DD HH:mm:ss"
4. If invalid: Return original string

Output: Validated/formatted timestamp
```

### 5.3 Constraint Rules

**Search Request Constraints:**

| Constraint | Value | Enforcement |
|-----------|-------|-------------|
| Max session IDs | 100 | Client-side validation, API validation |
| Campaign required | Yes | Client-side validation, API validation |
| Session ID format | String, non-empty | Client-side validation |
| Duplicate IDs | Not allowed | Client-side validation, API validation |
| Request timeout | 30s | Network layer |
| Max payload | 5MB | Network layer |
| Rate limiting | Platform default | API gateway |

**Data Quality Rules:**

| Rule | Enforcement |
|------|-------------|
| Session IDs must be non-empty | Trim whitespace, validate length > 0 |
| No duplicate session IDs | Set-based uniqueness check |
| Campaign must exist | Dropdown provides valid options |
| Timestamps must be valid | Parse and validate with dayjs |
| Rank values must be numeric | Type checked in data structure |

### 5.4 Error Handling Rules

**Client-Side Error Handling:**

```typescript
ValidationError (Client)
├── Campaign not selected
│   └── Action: Show inline error, disable search
├── No session IDs entered
│   └── Action: Show inline error, disable search
├── Too many session IDs (>100)
│   └── Action: Show count error, disable search
├── Duplicate session IDs detected
│   └── Action: Show duplicates list, disable search
└── Invalid session ID format
    └── Action: Show format error, disable search

APIError (Network)
├── 400 Bad Request
│   └── Action: Show API error message, enable retry
├── 401 Unauthorized
│   └── Action: Redirect to login
├── 403 Forbidden
│   └── Action: Show permission error
├── 404 Not Found
│   └── Action: Show "no results found" message
└── 500+ Server Error
    └── Action: Show server error, enable retry
```

---

## 6. Troubleshooting Guide

### 6.1 Common Issues & Solutions

**Issue 1: Campaign Not Appearing in Dropdown**

**Symptoms:**
- Campaign dropdown shows no options
- "Search" button cannot be clicked
- Error message: "Campaign selection is required"

**Possible Causes:**
1. No campaigns available in system
2. User lacks permission to view campaigns
3. Campaign service API failure
4. Network connectivity issue

**Solutions:**
1. Verify user has campaign access permissions
2. Check authentication status (token not expired)
3. Refresh page and try again
4. Contact administrator if problem persists
5. Check browser console for network errors

**Prevention:**
- Ensure user permissions are properly configured
- Verify campaign data sync is working

---

**Issue 2: "Campaign selection is required" Error**

**Symptoms:**
- Error appears when clicking Search button
- Campaign dropdown appears empty or unchanged
- Form submission blocked

**Possible Causes:**
1. Campaign selection didn't register
2. Selected campaign value not properly saved
3. Form reset occurred

**Solutions:**
1. Click Campaign dropdown again and select campaign
2. Verify campaign shows as selected
3. Wait for dropdown animation to complete
4. Try different campaign if available
5. Refresh page and retry

**Prevention:**
- Clear form state before new search
- Verify dropdown shows selected value

---

**Issue 3: "Session IDs are required" Error**

**Symptoms:**
- Error appears even when session IDs appear to be entered
- "Search" button cannot be clicked
- Error persists after typing

**Possible Causes:**
1. All lines contain only whitespace
2. Text not properly pasted (clipboard issues)
3. Session ID textarea not properly focused
4. Line breaks not recognized

**Solutions:**
1. Click Reset button to clear form
2. Manually re-enter session IDs (avoid copy-paste)
3. Verify IDs are on separate lines
4. Check for invisible characters (paste as plain text)
5. Try smaller batch of session IDs

**Prevention:**
- Use plain text paste (Ctrl+Shift+V on Windows)
- Verify each session ID on its own line
- Test with single session ID first

---

**Issue 4: Duplicate Session IDs Detected**

**Symptoms:**
- Error: "Duplicate session IDs found: id1, id2, id3..."
- "Search" button cannot be clicked
- Form shows specific duplicate IDs

**Possible Causes:**
1. Session IDs were pasted multiple times
2. Manual entry errors resulted in duplicates
3. Bulk import included duplicates

**Solutions:**
1. Review session ID list carefully
2. Remove duplicate entries manually
3. Use text editor to identify and remove duplicates
4. Copy-paste data from original source (not previous search)
5. Click Reset and start fresh

**Prevention:**
- Validate session ID list before entering
- Use bulk data cleaning tools if working with large lists
- Sort IDs and check for adjacent duplicates

---

**Issue 5: "Maximum X session IDs allowed" Error**

**Symptoms:**
- Error message shows: "Maximum 100 session IDs allowed (you entered 150)"
- "Search" button cannot be clicked
- User trying to search too many sessions

**Possible Causes:**
1. Exceeded 100 session ID limit per request
2. Accidentally pasted large block with duplicates counted

**Solutions:**
1. Reduce number of session IDs to ≤ 100
2. Split search into multiple requests (e.g., 50 + 50)
3. Remove duplicate entries first
4. Verify actual count of unique IDs
5. Use Click Reset and enter smaller batch

**Prevention:**
- Batch large searches into multiple requests
- Remove duplicates before counting
- Keep lists organized and manageable

---

### 6.2 API Error Responses

**Error Code: `INVALID_REQUEST`**

**HTTP Status:** 400

**Message:** Invalid campaign or session IDs

**Causes:**
- Campaign ID not found in system
- Session ID format doesn't match backend expectations
- Request body malformed

**Resolution:**
1. Verify campaign ID is correct
2. Check session ID format (length, allowed characters)
3. Ensure request body is properly formatted JSON
4. Check API documentation for exact format
5. Contact support with request details

---

**Error Code: `UNAUTHORIZED`**

**HTTP Status:** 401

**Message:** Authentication required / Invalid token

**Causes:**
- User not logged in
- Session token expired
- Token revoked

**Resolution:**
1. Refresh page
2. Check if authentication needed
3. Login again with valid credentials
4. Check token expiration time
5. Clear browser cache and retry

---

**Error Code: `FORBIDDEN`**

**HTTP Status:** 403

**Message:** Insufficient permissions

**Causes:**
- User role doesn't have access to click-session feature
- Campaign access restricted by permissions
- Feature disabled for user account

**Resolution:**
1. Verify user role includes required permissions
2. Contact administrator to grant access
3. Check if feature is enabled for account
4. Review permission matrix for click-session access

---

**Error Code: `NOT_FOUND`**

**HTTP Status:** 404

**Message:** Sessions not found

**Causes:**
- Session IDs don't exist in database
- Sessions have expired/been deleted
- Wrong campaign context

**Resolution:**
1. Verify session IDs are correct
2. Check if sessions are recent enough (not archived)
3. Confirm campaign context is correct
4. Try with different session IDs
5. Check session data retention policy

---
**Error Code: `SERVER_ERROR`**

**HTTP Status:** 500+

**Message:** Internal server error

**Causes:**
- Backend service failure
- Database connectivity issue
- Unexpected error condition

**Resolution:**
1. Wait and retry after 30-60 seconds
2. Check platform status page
3. Try with simpler request (fewer IDs)
4. Contact support with:
   - Exact timestamp of error
   - Campaign ID used
   - Session IDs in request
   - Full error message

---

### 6.3 Data Display Issues

**Issue: Results Not Showing After Search**

**Symptoms:**
- Search completes but no data displayed
- No error message shown
- Table appears empty

**Possible Causes:**
1. API returned empty result set
2. Data transformation failed
3. Table component rendering issue
4. Results outside table viewport

**Solutions:**
1. Verify session IDs exist in system
2. Check browser console for errors
3. Scroll down to see if table below fold
4. Try with different session IDs
5. Refresh page and retry

---

**Issue: Session Data Truncated or Incomplete**

**Symptoms:**
- Long text cut off with "..."
- Additional parameters not visible
- Session details incomplete

**Possible Causes:**
1. Column width too narrow (text truncation)
2. Additional parameters not expanded
3. Data transformation issue

**Solutions:**
1. Click Expand button for full details
2. Widen browser window or zoom out
3. Use responsive view for full data
4. Copy to clipboard to view full text
5. Check additional parameters section

---

**Issue: Timestamps Formatted Incorrectly**

**Symptoms:**
- Click dates show incorrect time
- Timezone confusion
- Date format inconsistent

**Possible Causes:**
1. Browser timezone differs from server
2. Daylight saving time transition
3. Data format issue from backend

**Solutions:**
1. Verify browser timezone settings
2. Check server timezone configuration
3. Note that times should be in system timezone
4. Contact support if persistent

---

### 6.4 Performance Issues

**Issue: Search Takes Too Long**

**Symptoms:**
- Search request takes >30 seconds
- Timeout error occurs
- "Loading..." spinner displays indefinitely

**Possible Causes:**
1. Large number of session IDs (close to 100)
2. Network latency issues
3. Backend service overload
4. Database performance issue

**Solutions:**
1. Reduce number of session IDs (try 50 or fewer)
2. Split search into multiple smaller requests
3. Retry during off-peak hours
4. Check network connectivity
5. Contact support if consistently slow

---

**Issue: Page Becomes Unresponsive**

**Symptoms:**
- UI freezes after search
- Cannot click buttons or interact
- Browser shows "Not Responding"

**Possible Causes:**
1. Large result set (many sessions)
2. Browser memory issue
3. Table rendering performance
4. JavaScript error

**Solutions:**
1. Try with fewer session IDs
2. Close other browser tabs to free memory
3. Refresh browser page
4. Check browser console for errors
5. Try different browser if issue persists

---

### 6.5 Browser Compatibility

**Supported Browsers:**

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |

**Known Issues:**

- **IE 11:** Not supported (modern React requires ES6+)
- **Safari < 14:** Clipboard API may not work
- **Mobile Browsers:** Responsive design supports all modern mobile browsers

**Troubleshooting by Browser:**

- **Copy button not working:** Check browser allows clipboard access
- **Styling incorrect:** Clear browser cache
- **Script errors:** Update browser to latest version

---

### 6.6 Contacting Support

**When to Contact Support:**

- Persistent API errors (500+) 
- Permission/access issues (403)
- Feature not working after basic troubleshooting
- Performance issues
- Data discrepancies

**Support Information to Provide:**

1. Exact error message
2. Timestamp when issue occurred
3. Campaign ID and session IDs used (if possible)
4. Browser and OS version
5. Steps to reproduce issue
6. Screenshot of error

---

## 7. Additional Recommendations

### 7.1 Monitoring & Performance

**Recommended Monitoring:**

1. **API Response Times**
   - Track average response time per request
   - Alert if response time exceeds 5 seconds
   - Monitor 95th percentile latency

2. **Error Rates**
   - Monitor API error rate (target: <1%)
   - Track specific error codes (4xx, 5xx)
   - Alert on error rate spikes

3. **User Activity**
   - Track search request volume
   - Monitor concurrent active searches
   - Track peak usage times

4. **Data Quality**
   - Validate response data structure
   - Monitor for incomplete or malformed responses
   - Alert on data anomalies

**Metrics to Track:**

```
- Searches per day
- Average session IDs per search
- API success rate (%)
- Average response time (ms)
- 95th percentile response time (ms)
- Error rate by type
- User satisfaction (if feedback collected)
```

---

### 7.2 Security Considerations

**Data Protection:**

1. **Authentication**
   - All requests require valid authentication token
   - Token should be securely stored (HttpOnly cookie)
   - Implement token refresh mechanism
   - Log out automatically on token expiration

2. **Authorization**
   - Verify user has permission to access click-session feature
   - Enforce campaign-level access control
   - Prevent cross-campaign data access

3. **Data In Transit**
   - Use HTTPS for all requests (no HTTP)
   - Implement TLS 1.2+ with strong ciphers
   - Validate SSL certificates

4. **Data At Rest**
   - Backend should encrypt sensitive data
   - Database should have encryption enabled
   - Implement access controls on database

5. **Input Validation**
   - Validate all input on client and server
   - Sanitize data to prevent injection attacks
   - Use parameterized queries (backend)

6. **API Security**
   - Implement rate limiting to prevent abuse
   - Use API keys/tokens for authentication
   - Log all API requests for audit trail
   - Implement CORS properly
   - Use API versioning for backward compatibility

---

### 7.3 Maintenance & Updates

**Regular Maintenance Tasks:**

1. **Monthly**
   - Review API error logs
   - Check performance metrics
   - Monitor disk/storage usage
   - Update dependencies for security patches

2. **Quarterly**
   - Review access controls and permissions
   - Conduct security audit
   - Performance optimization review
   - Update documentation with new features

3. **Annually**
   - Full system audit
   - Capacity planning review
   - Archive old session data
   - Update test coverage

---

### 7.4 Roadmap & Future Enhancements

**Planned Features (Future Versions):**

1. **Version 1.1: Advanced Export**
   - CSV export functionality
   - Excel export with formatting
   - PDF report generation
   - Scheduled export tasks

2. **Version 1.2: Enhanced Filtering**
   - Filter by date range
   - Filter by rank value
   - Filter by site ID
   - Save custom filter presets

3. **Version 1.3: Performance Optimization**
   - Pagination for large result sets
   - Virtual scrolling for huge tables
   - Server-side filtering (reduce payload)
   - Query result caching

4. **Version 2.0: Advanced Analytics**
   - Click pattern analysis
   - Anomaly detection
   - Trend visualization
   - Comparative analysis tools

5. **Version 2.1: Integration Features**
   - API for programmatic access
   - Webhook notifications
   - BI dashboard integration
   - Real-time alerting

---

### 7.5 Compliance & Regulations

**Data Privacy:**

1. **GDPR Compliance** (if applicable)
   - Session data may contain PII
   - Implement data retention policies
   - Support data deletion requests
   - Maintain privacy audit logs

2. **Local Regulations**
   - Comply with Vietnam data protection laws
   - Regional data residency requirements
   - Multi-country data handling

3. **Data Retention**
   - Define session data retention period
   - Implement automatic archival
   - Secure deletion after retention expires
   - Maintain deletion audit logs

---

### 7.6 Training & Knowledge Management

**User Training:**

1. **Internal Staff Training**
   - Feature overview and objectives
   - Hands-on search walkthrough
   - Common use cases
   - Troubleshooting tips

2. **Documentation**
   - This technical documentation
   - User guide with screenshots
   - Video tutorials
   - FAQ document

3. **Support Resources**
   - Knowledge base articles
   - Support ticket system
   - Chat/email support
   - Regular team meetings

---

## 8. Appendix

### 8.1 Type Definitions

**File:** `src/types/session.ts`

```typescript
/**
 * Session search request parameters
 */
export interface SessionSearchRequest {
  campaignNo: string;    // Campaign identifier (required)
  sessionIds: string[];  // Session IDs with MD5 prefix (required, max 100)
}

/**
 * Session search response (array of session data)
 */
export type SessionSearchResponse = SessionData[];

/**
 * Individual session data from API response
 */
export interface SessionData {
  sessionId: string;                          // Unique session ID
  rk: number;                                 // Rank value
  siteId: string;                             // Publisher/site ID
  creativeId: string;                         // Creative/banner ID
  clickTime: string;                          // Timestamp: YYYY-MM-DD HH:mm:ss
  additionalParameters?: Record<string, any>; // Extra tracking data
}

/**
 * Session table row format (transformed from SessionData)
 */
export interface SessionTableRow {
  uuid: string;                               // Session ID
  rk: number;                                 // Rank value
  siteNo: string;                             // Site ID
  bannerId: string;                           // Creative ID
  clickDate: string;                          // Formatted click time
  additionalParameters?: Record<string, any>; // Extra data
  _original: SessionData;                     // Original API response
}
```

---

### 8.2 Component Props & Interfaces

**SessionFilterPanel Props:**

```typescript
interface SessionFilterPanelProps {
  onSearch: (campaignNo: string, sessionIds: string[]) => void;
  isLoading?: boolean;  // Optional loading state
}
```

**SessionDataTable Props:**

```typescript
interface SessionDataTableProps {
  data: SessionTableRow[];           // Session rows
  isLoading?: boolean;               // Loading state
  isError?: boolean;                 // Error state
  error?: Error | null;              // Error object
  onRefresh?: () => void;            // Refresh callback
  emptyMessage?: string;             // Custom empty message
}
```

---

### 8.3 API Configuration

**Base Query Setup (apiService Integration):**

```typescript
// src/store/api/baseQuery.ts
const apiServiceBaseQuery = async (args: any, api: any, extraOptions: any) => {
  return apiService.request({
    url: args.url,
    method: args.method || 'GET',
    data: args.body,
    retries: args.retries ?? 3,
    transformError: (error: any) => ({
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    }),
  });
};
```

---

### 8.4 Utility Functions Reference

**sessionUtils.ts Functions:**

| Function | Parameters | Returns | Purpose |
|----------|-----------|---------|---------|
| `generateSessionIds` | campaignNo, sessionIds[] | string[] | Add MD5 prefix to session IDs |
| `transformSessionData` | SessionData[] | SessionTableRow[] | Transform API response to table format |
| `formatClickTime` | clickTime: string | string | Format timestamp for display |
| `truncateText` | text, maxLength? | string | Truncate long text with ellipsis |
| `copyToClipboard` | text: string | Promise<boolean> | Copy to clipboard (async) |

---

### 8.5 File Structure & Locations

**Directory Tree:**

```
kukri-accesstrade-istools-nextgen/
├── src/
│   ├── components/click-session/
│   │   ├── SessionFilterPanel.tsx
│   │   ├── SessionDataTable.tsx
│   │   └── __tests__/
│   │       ├── SessionFilterPanel.test.tsx
│   │       └── SessionDataTable.test.tsx
│   │
│   ├── store/features/session/
│   │   ├── sessionApi.ts
│   │   ├── session.ts
│   │   └── __tests__/
│   │       └── sessionApi.test.ts
│   │
│   ├── utils/
│   │   ├── sessionUtils.ts
│   │   └── __tests__/
│   │       └── sessionUtils.test.ts
│   │
│   ├── types/
│   │   └── session.ts
│   │
│   ├── constants/
│   │   └── permissions.ts              # Permission constants
│   │
│   ├── app/(staff)/click-session/
│   │   └── page.tsx                     # With permission checks
│   │
│   └── lib/environment.ts
│
├── e2e/
│   └── tests/
│       └── click-session/
│           ├── click-session-search.spec.ts
│           ├── click-session-table.spec.ts
│           └── click-session-permissions.spec.ts  # Permission E2E tests (15 tests)
│
├── documents/
│   └── CLICK_SESSION_TECHNICAL_DOCUMENTATION.md (this file)
│
└── package.json
```

---

### 8.6 Permission Test Coverage

**E2E Test Suite for Permissions:**

**File:** `e2e/tests/click-session/click-session-permissions.spec.ts`

**Total Tests:** 15 test cases across 5 test suites

| Suite | Tests | Description |
|-------|-------|-------------|
| **Menu Visibility** | 3 | Tests sidebar menu item visibility based on `click_session:view` permission |
| **Route Protection** | 5 | Tests page access control, redirects, and loading states |
| **Access Denied UI** | 2 | Tests error message display and page container structure |
| **Integration** | 3 | Tests independent operation and interaction with other features |
| **Error Handling** | 2 | Tests API errors, timeouts, and graceful degradation |

**Test Scenarios Covered:**

✅ Menu item shows when user has permission  
✅ Menu item hides when user lacks permission  
✅ Other menu items remain visible when Click Session permission denied  
✅ Page access allowed with permission  
✅ Redirect to dashboard without permission  
✅ Access denied message displays before redirect  
✅ Loading spinner shows during permission check  
✅ Console warning logged on access denial  
✅ Access denied UI displays proper messages  
✅ Page container structure maintained  
✅ Navigation from menu works with permission  
✅ Other features unaffected by Click Session permission  
✅ Independent operation from Click Flood Detection permission  
✅ Graceful handling of permission API errors  
✅ Proper timeout handling for slow permission checks  

**Running Permission Tests:**

```powershell
# All permission tests
npm run test:e2e -- e2e/tests/click-session/click-session-permissions.spec.ts

# With UI mode
npm run test:e2e:ui -- e2e/tests/click-session/click-session-permissions.spec.ts

# Specific suite
npm run test:e2e -- e2e/tests/click-session/click-session-permissions.spec.ts -g "Route Protection"

# All Click Session tests (search, table, permissions)
npm run test:e2e -- e2e/tests/click-session/
```