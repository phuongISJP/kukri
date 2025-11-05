# Rank History Report - Technical Documentation

## Document Metadata

| Property | Value |
|----------|-------|
| **Document Title** | Rank History Report Feature - Technical Documentation |
| **Creation Date** | 2025-10-13 |
| **Last Updated** | 2025-10-13 |
| **Document Version** | 1.0.0 |
| **Author** | Development Team |
| **Contact** | dev-team@accesstrade.com |
| **Review Status** | Active |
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

**Rank History Report** is a comprehensive publisher performance tracking and analysis tool that allows internal staff to search, view, and export historical ranking data for publishers across multiple campaigns and time periods. The feature provides detailed monthly ranking records showing how publisher ranks change over time within specific campaigns.

Publishers are assigned ranks (0-999) within campaigns based on their performance metrics. The Rank History Report allows staff to:
- Search for publisher rankings across specific campaigns and date ranges
- Filter results by publisher IDs, site IDs, and rank values
- View detailed monthly ranking records for each publisher and their associated sites
- Track ranking changes over time (increases, decreases, or no change)
- Export comprehensive data to CSV for further analysis and reporting

This feature is essential for understanding publisher performance trends, identifying top performers, and making data-driven decisions about publisher relationships and campaign strategies.

### 1.2 Primary Objectives

The Rank History Report feature aims to:

1. **Enable Comprehensive Publisher Performance Analysis**: Provide staff with tools to search and analyze historical publisher ranking data across multiple dimensions (campaign, time period, publisher, site, rank).

2. **Support Data-Driven Decision Making**: Allow staff to identify performance trends, track ranking changes, and make informed decisions about publisher management and campaign optimization.

3. **Facilitate Multi-Country Operations**: Support searching and filtering across different country markets (ID, VN, TH) with appropriate data isolation and access controls.

4. **Streamline Data Export for Reporting**: Enable efficient CSV export of ranking data with all monthly records for selected or all publishers, complete with metadata and filter information.

5. **Provide Intuitive User Experience**: Deliver a responsive, mobile-friendly interface with comprehensive validation, clear error messaging, and efficient table interactions (expand/collapse, selection, pagination).

### 1.3 Business Goals

- **Improve Publisher Performance Monitoring**: Enable staff to quickly identify high-performing and underperforming publishers across campaigns, supporting better publisher relationship management.

- **Enhance Campaign Effectiveness**: Provide insights into how publisher rankings evolve over time, helping optimize campaign strategies and publisher assignments.

- **Reduce Manual Data Collection Time**: Automate the process of gathering and analyzing publisher ranking data that previously required manual database queries or spreadsheet work.

- **Support Multi-Country Analytics**: Enable comparison of publisher performance across different markets while maintaining appropriate data access controls.

- **Enable Audit and Compliance**: Provide detailed tracking of who updated rankings and when, supporting operational transparency and accountability.

### 1.4 Target Audience

| Audience | Use Case |
|----------|----------|
| **Campaign Managers** | Track publisher performance within their campaigns, identify top performers for relationship building, and analyze ranking trends over time |
| **Internal Staff / Operations Team** | Search and export ranking data for reporting, analysis, and cross-campaign comparisons |
| **Analytics Team** | Gather publisher performance data for business intelligence dashboards and performance reports |
| **Country Managers** | Monitor publisher performance within their specific market (ID/VN/TH) and compare regional trends |

### 1.5 Integration Points

The Rank History Report feature integrates with:

- **Authentication System**: Uses AuthContext and middleware to ensure only authenticated internal staff can access the feature
- **Campaign API**: Fetches campaign data for the campaign selection dropdown, filtered by country code
- **Publisher Rank API**: Retrieves historical publisher ranking data based on search criteria via POST /v1/staff/publisher-ranks/search
- **Multi-Country Environment System**: Respects country code settings for data isolation and appropriate API endpoint routing
- **CSV Export Service**: Generates downloadable CSV files with complete ranking data and filter metadata

---

## 2. Technical Implementation

### 2.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                       Client Layer (React)                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  RankHistoryReportPage (src/app/istools/rank-history-report)        │
│       │                                                               │
│       ├─────> RankHistoryFilterPanel (Filter & Search Form)         │
│       │         - Date range picker (monthly)                        │
│       │         - Campaign async select (required)                   │
│       │         - Country select                                     │
│       │         - Publisher IDs input (comma-separated, max 100)     │
│       │         - Site IDs input (comma-separated, max 100)          │
│       │         - Rank input (comma-separated, max 10)               │
│       │         - Validation & error display                         │
│       │         - Reset & Search buttons                             │
│       │                                                               │
│       └─────> RankHistoryDataTable                                   │
│                 │                                                     │
│                 └─────> SearchResultsContainer                       │
│                           │                                           │
│                           ├─────> PublisherOverviewTable             │
│                           │         - Checkbox selection (single/all)│
│                           │         - Expand/collapse rows           │
│                           │         - Publisher data display         │
│                           │         - Pagination controls            │
│                           │         - Monthly records expansion      │
│                           │                                           │
│                           └─────> MonthlyRecordsTable                │
│                                     - Month-by-month ranking data    │
│                                     - Site ID, Campaign ID           │
│                                     - Current/Previous Rank          │
│                                     - Change indicators              │
│                                     - Updated by/on metadata         │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                          Hook Layer                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  usePublisherRankSearchWithPagination (Pagination wrapper)          │
│       │                                                               │
│       └─────> usePublisherRankSearch (Core search logic)            │
│                 - Manages search state (data, loading, error)        │
│                 - Validates required fields                          │
│                 - Transforms filters to API request format           │
│                 - Handles response normalization                     │
│                                                                       │
│  useRankHistoryData (Data transformation & UI state)                │
│       - Transforms API response to UI models                         │
│       - Manages selection state                                      │
│       - Manages expansion state                                      │
│       - Calculates date ranges                                       │
│       - Provides pagination handlers                                 │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                         Service Layer                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  useLegacyApi (from useApi.ts)                                      │
│       └─────> ApiService (Custom HTTP client)                       │
│                 - POST requests to backend                           │
│                 - Request/response interceptors                      │
│                 - Error handling                                     │
│                 - Authentication headers                             │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                           API Layer                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  POST  /v1/staff/publisher-ranks/search                             │
│        - Request: PublisherRankSearchRequest                         │
│        - Response: PublisherRankSearchResponse                       │
│        - Pagination support (page, pageSize)                         │
│        - Multiple filter criteria                                    │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 Data Flow

```
User Interaction (Filter Panel)
    ↓
Form Validation (Client-side)
    ↓
Required Fields Check (Campaign, Country, Date Range)
    ↓
Search Button Click
    ↓
usePublisherRankSearch.search(filters)
    ↓
Transform filters to PublisherRankSearchRequest
    - Parse comma-separated IDs
    - Convert to array of numbers
    - Package with pagination params
    ↓
API POST Request (useLegacyApi)
    ↓
Backend Processing
    - Query publisher rank database
    - Apply filters (campaign, date range, IDs, ranks)
    - Calculate pagination
    - Return matching records
    ↓
API Response (PublisherRankSearchResponse)
    - Array of PublisherRankData
    - Pagination metadata
    ↓
Response Normalization (usePublisherRankSearch)
    - Ensure proper response structure
    - Calculate totalPages
    - Set data state
    ↓
Data Transformation (useRankHistoryData)
    - Group records by publisher
    - Transform to Publisher models
    - Organize monthly records
    - Calculate stats (sites count, recent changes)
    ↓
State Update
    - Update publishers array
    - Update monthlyRecords map
    - Update pagination state
    - Clear selections/expansions
    ↓
UI Re-render
    - Display search results
    - Show pagination controls
    - Enable export button
    - Display results counter
```

### 2.3 Component Architecture

#### Main Components

| Component | Responsibility | Location |
|-----------|---------------|----------|
| **RankHistoryReportPage** | Root page component, orchestrates filter panel and data table | `src/app/istools/rank-history-report/page.tsx` |
| **RankHistoryFilterPanel** | Search form with validation, handles user input for all filter criteria | `src/components/rank-history-report/RankHistoryFilterPanel.tsx` |
| **RankHistoryDataTable** | Wrapper component for search results | `src/components/rank-history-report/RankHistoryDataTable.tsx` |
| **SearchResultsContainer** | Results container with export button, error display, and table wrapper | `src/components/rank-history-report/SearchResultsContainer.tsx` |
| **PublisherOverviewTable** | Main table displaying publishers with expand/collapse and selection | `src/components/rank-history-report/PublisherOverviewTable.tsx` |
| **MonthlyRecordsTable** | Nested table showing month-by-month ranking data for expanded publisher | `src/components/ui/MonthlyRecordsTable.tsx` |
| **Pagination** | Pagination controls for table navigation | `src/components/ui/Pagination.tsx` |

#### Custom Hooks

| Hook | Purpose | Location |
|------|---------|----------|
| **usePublisherRankSearch** | Core search logic: validates filters, calls API, manages search state | `src/hooks/usePublisherRankSearch.ts` |
| **usePublisherRankSearchWithPagination** | Wrapper that adds pagination support to base search hook | `src/hooks/useRankHistoryData.ts` |
| **useRankHistoryData** | Transforms API response to UI models, manages selection/expansion state | `src/hooks/useRankHistoryData.ts` |
| **useLegacyApi** | API service hook for making HTTP requests | `src/hooks/useApi.ts` |
| **useCampaigns** | Fetches campaign data for dropdown | `src/hooks/useCampaigns.ts` |

#### Service Layer

The Rank History Report feature uses the custom **ApiService** architecture:

- **useLegacyApi()** provides `post()` method for API calls
- **ApiService** handles authentication headers, error handling, and response normalization
- No dedicated service class; logic is in custom hooks for React integration

### 2.4 Type System

**Core Types** (`src/types/publisher-rank.ts`)

```typescript
// API Request Type
interface PublisherRankSearchRequest {
  campaignId: string;                    // Required: Campaign ID
  publisherIds?: number[];               // Optional: Filter by specific publishers
  siteIds?: number[];                    // Optional: Filter by specific sites
  countryCode: string;                   // Required: Country code (ID/VN/TH)
  ranks?: number[];                      // Optional: Filter by specific rank values
  startMonth: string;                    // Required: Start month (YYYY-MM)
  endMonth: string;                      // Required: End month (YYYY-MM)
  page: number;                          // Required: Page number (1-based)
  pageSize: number;                      // Required: Items per page
}

// Single Publisher Rank Record from API
interface PublisherRankData {
  id: number;                            // Unique record ID
  publisherId: number;                   // Publisher ID
  siteId: number;                        // Site ID
  campaignId: string;                    // Campaign ID
  rank: number;                          // Current rank (0-999)
  previousRank?: number | null;          // Previous rank (for change tracking)
  month: string;                         // Month (YYYY-MM format)
  countryCode: string;                   // Country code
  hasChange: boolean;                    // Whether rank changed
  changeType: string;                    // 'increase', 'decrease', 'no_change'
  updatedBy?: string | null;             // User who updated the rank
  updatedOn?: string | null;             // Timestamp of update
  createdAt: string;                     // Record creation timestamp
  updatedAt: string;                     // Record update timestamp
}

// API Response Type
interface PublisherRankSearchResponse {
  publishers: PublisherRankData[];       // Array of rank records
  pagination: {
    currentPage: number;                 // Current page number
    pageSize: number;                    // Items per page
    totalRecords: number;                // Total matching records
    totalPages: number;                  // Total pages
  };
  success: boolean;                      // Request success flag
  message?: string;                      // Optional message
}

// Filter Form Type
interface PublisherRankFilters {
  campaignId: string | null;             // Selected campaign
  publisherIds: string;                  // Comma-separated IDs (UI format)
  siteIds: string;                       // Comma-separated IDs (UI format)
  countryCode: string | null;            // Selected country
  ranks: string;                         // Comma-separated ranks (UI format)
  startMonth: string | null;             // Start month (YYYY-MM)
  endMonth: string | null;               // End month (YYYY-MM)
  page?: number;                         // Current page
  pageSize?: number;                     // Page size
}
```

**UI Model Types** (`src/types/publisher.ts`)

```typescript
// Publisher Overview (for table display)
interface Publisher {
  id: string;                            // Publisher ID
  status: string;                        // 'ACTIVATED', 'SUSPENDED', etc.
  sitesCount: number;                    // Number of unique sites
  recentChanges: number;                 // Count of ranking changes
  country?: string;                      // Country code
  updatedAt?: string;                    // Last update timestamp
}

// Monthly Ranking Record (for expanded view)
interface MonthlyRecord {
  month: string;                         // YYYY-MM format
  siteId: number;                        // Site ID
  campaignId: string;                    // Campaign ID
  currentRank: number | null;            // Current rank
  previousRank: number | null;           // Previous rank
  changeType: string;                    // Change indicator
  updatedBy: string | null;              // Who updated
  updatedOn: string | null;              // When updated
  hasChange: boolean;                    // Change flag
}

// Pagination Configuration
interface PaginationConfig {
  currentPage: number;                   // Current page (1-based)
  pageSize: number;                      // Items per page
  totalRecords: number;                  // Total matching records
  totalPages: number;                    // Total pages
}
```

### 2.5 State Management

The Rank History Report feature uses React hooks for state management:

1. **Search State** (`usePublisherRankSearch`):
   - `data: PublisherRankSearchResponse | null` - API response data
   - `loading: boolean` - Search in progress indicator
   - `error: string | null` - Error message if search fails
   - Methods: `search(filters)`, `clearResults()`

2. **UI Data State** (`useRankHistoryData`):
   - `publishers: Publisher[]` - Transformed publisher list for table
   - `monthlyRecords: Record<string, MonthlyRecord[]>` - Monthly data keyed by publisher ID
   - `pagination: PaginationConfig` - Current pagination state
   - `selectedPublisherIds: string[]` - Selected publisher IDs (for export)
   - `expandedPublisherIds: string[]` - Expanded row IDs (for monthly records)
   - `hasSearchResults: boolean` - Whether search has been performed
   - Methods: `onPageChange()`, `onExpandPublisher()`, `onSelectPublisher()`

3. **Filter Form State** (`RankHistoryFilterPanel`):
   - `dateRange: MonthRange | null` - Selected date range
   - `campaignId: string | null` - Selected campaign
   - `publisherIds: string` - Comma-separated publisher IDs input
   - `siteIds: string` - Comma-separated site IDs input
   - `country: string | null` - Selected country code
   - `rank: string` - Comma-separated rank values input
   - `errors: { [key: string]: string }` - Validation error messages
   - `hasAttemptedSubmit: boolean` - Whether user has attempted submission

### 2.6 Key Features Implementation

#### Search with Pagination

```typescript
// usePublisherRankSearchWithPagination wrapper
const searchWithPagination = useCallback(async (filters: PublisherRankFilters) => {
  // Store filters for pagination
  lastSearchFiltersRef.current = filters;

  // Execute search
  return await baseHook.search(filters);
}, [baseHook]);

const onPageChange = useCallback(async (page: number, pageSize: number) => {
  if (lastSearchFiltersRef.current) {
    // Re-execute search with new pagination
    const updatedFilters = {
      ...lastSearchFiltersRef.current,
      page,
      pageSize
    };

    return await baseHook.search(updatedFilters);
  }
}, [baseHook]);
```

**How it works:**
1. When user performs search, filters are stored in `lastSearchFiltersRef`
2. Search executes with initial pagination (page 1)
3. When user changes page, `onPageChange` retrieves stored filters
4. New search executes with same filters but updated page/pageSize
5. Results refresh without losing filter context

#### Data Transformation & Grouping

```typescript
// Transform API response to UI models
useEffect(() => {
  if (searchResults) {
    // Group records by publisher
    const uniquePublishers = apiResponse.publishers.reduce((acc, current) => {
      const exists = acc.find(item => item.publisherId === current.publisherId);
      if (!exists) {
        acc.push(current);
      }
      return acc;
    }, []);

    // Transform to UI Publisher models
    const publishers = transformApiResponseToPublishers(uniquePublishers);

    // Organize monthly records by publisher ID
    const monthlyRecords: Record<string, MonthlyRecord[]> = {};
    apiResponse.publishers.forEach(apiPublisher => {
      const publisherId = String(apiPublisher.publisherId);
      monthlyRecords[publisherId] = transformApiMonthlyRecords(apiPublisher);
    });

    // Update state
    setState(prev => ({
      ...prev,
      publishers,
      monthlyRecords,
      hasSearchResults: true
    }));
  }
}, [searchResults]);
```

**How it works:**
1. API returns array of `PublisherRankData` (one per month per site per publisher)
2. Deduplicate to get unique publishers for overview table
3. Transform to `Publisher` UI models with calculated stats
4. Group all monthly records by publisher ID for expand/collapse
5. Update state to trigger table re-render

#### CSV Export with All Records

```typescript
// Export all monthly records (not just expanded ones)
const handleExport = useCallback(async (config: ExportConfig) => {
  // Select publishers (all or selected)
  const publishersToExport = selectedPublisherIds.length > 0
    ? publishers.filter(p => selectedPublisherIds.includes(p.id))
    : publishers;

  // Export data includes ALL monthly records
  const exportData: ExportData = {
    publishers: publishersToExport,
    monthlyRecords, // All records, not just visible ones
    filters: {
      dateRange: { startDate, endDate }
    }
  };

  // Generate CSV with metadata
  await exportToCSV(exportData, config);
}, [publishers, monthlyRecords, selectedPublisherIds]);
```

**How it works:**
1. User clicks export button (with or without selection)
2. If selection exists, only selected publishers are exported
3. If no selection, all publishers from search are exported
4. **All monthly records** for each publisher are included (not just expanded ones)
5. CSV generation adds filter metadata as comments
6. File downloads with descriptive filename including date range

---

## 3. API Endpoints

### 3.1 Search Publisher Ranks

**Endpoint:** `POST /v1/staff/publisher-ranks/search`

**Description:** Searches for historical publisher ranking data based on multiple filter criteria. Returns paginated results with publisher rank records grouped by month, site, and campaign.

**Authentication:** Required (Bearer token via cookies: `accountId`, `userUid`, `secretKey`)

**Request:**
```http
POST /v1/staff/publisher-ranks/search HTTP/1.1
Host: {NEXT_PUBLIC_API_URL}
Authorization: Bearer {token}
Content-Type: application/json

{
  "campaignId": "ABC123",
  "publisherIds": [100, 200, 300],
  "siteIds": [1001, 1002],
  "countryCode": "ID",
  "ranks": [50, 100],
  "startMonth": "2024-01",
  "endMonth": "2024-03",
  "page": 1,
  "pageSize": 10
}
```

**Request Body Schema:**

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `campaignId` | string | **Yes** | Non-empty string | Campaign ID to search within |
| `publisherIds` | number[] | No | Array of integers 1-9999999, max 100 items | Filter by specific publisher IDs |
| `siteIds` | number[] | No | Array of integers 1-9999999, max 100 items | Filter by specific site IDs |
| `countryCode` | string | **Yes** | 'ID', 'VN', or 'TH' | Country code for data isolation |
| `ranks` | number[] | No | Array of integers 0-999, max 10 items | Filter by specific rank values |
| `startMonth` | string | **Yes** | YYYY-MM format | Start of date range (inclusive) |
| `endMonth` | string | **Yes** | YYYY-MM format | End of date range (inclusive) |
| `page` | number | **Yes** | Integer ≥ 1 | Page number (1-based) |
| `pageSize` | number | **Yes** | Integer 1-100 | Number of items per page |

**Response (Success - 200 OK):**
```json
{
  "publishers": [
    {
      "id": 12345,
      "publisherId": 100,
      "siteId": 1001,
      "campaignId": "ABC123",
      "rank": 50,
      "previousRank": 45,
      "month": "2024-01",
      "countryCode": "ID",
      "hasChange": true,
      "changeType": "decrease",
      "updatedBy": "admin@example.com",
      "updatedOn": "2024-01-15T10:30:00Z",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "pageSize": 10,
    "totalRecords": 45,
    "totalPages": 5
  },
  "success": true,
  "message": "Publisher ranks retrieved successfully"
}
```

**Response Field Descriptions:**

| Field | Type | Description |
|-------|------|-------------|
| `publishers` | PublisherRankData[] | Array of rank records matching search criteria |
| `pagination.currentPage` | number | Current page number (matches request) |
| `pagination.pageSize` | number | Items per page (matches request) |
| `pagination.totalRecords` | number | Total matching records across all pages |
| `pagination.totalPages` | number | Total number of pages (calculated) |
| `success` | boolean | Request success indicator |
| `message` | string | Optional success/info message |

**Error Responses:**

| Status Code | Description | Response Body |
|-------------|-------------|---------------|
| 400 | Bad Request - Invalid filter parameters | `{"error": "Invalid request parameters", "details": {...}}` |
| 401 | Unauthorized - Missing or invalid authentication | `{"error": "Authentication required"}` |
| 403 | Forbidden - Insufficient permissions | `{"error": "Insufficient permissions to access this resource"}` |
| 422 | Unprocessable Entity - Validation failed | `{"error": "Validation failed", "details": {"campaignId": "Campaign ID is required"}}` |
| 500 | Server Error - Internal server error | `{"error": "Internal server error", "message": "Database query failed"}` |

**Notes:**
- Results are returned as an array of individual month/site/publisher records
- Client is responsible for grouping records by publisher for display
- Pagination applies to unique records, not unique publishers
- Empty arrays for optional filter fields mean "no filter" (return all matching)
- Date range is inclusive on both ends (startMonth and endMonth included)

---

## 4. Usage Guidelines

### 4.1 Accessing the Rank History Report Feature

1. **Navigate to the Feature:**
   - Log in to AccessTrade ISTools with valid staff credentials
   - Click **"Rank History Report"** in the sidebar navigation
   - URL: `https://{domain}/istools/rank-history-report`
   - Page title: "Rank History Report"

2. **Required Permissions:**
   - User must be authenticated with valid staff account
   - Session cookies must be present: `accountId`, `userUid`, `secretKey`
   - Feature is protected by middleware; unauthenticated users are redirected to `/sign-in`

### 4.2 Performing a Search

#### Step-by-Step Guide

**Step 1: Select Date Range**
- The date range picker defaults to the last 30 days
- Click the date range input to open the month picker
- Select start month and end month (YYYY-MM format)
- Date range is **required** but pre-filled with default
- Range is inclusive (both start and end months included)

**Step 2: Select Campaign (Required)**
- Type to search for campaigns in the async select dropdown
- Campaigns are filtered by the selected country
- Campaign selection is **mandatory** - search button is disabled without it
- If no campaign is selected, an info message displays: "Campaign selection required"

**Step 3: Select Country**
- Country dropdown shows available markets (ID, VN, TH)
- Default country is determined by environment configuration
- If only one country is available, the dropdown is disabled
- Changing country clears campaign selection (campaigns are country-specific)

**Step 4: Add Optional Filters**

**Publisher ID(s):**
- Enter comma-separated publisher IDs (e.g., `100, 200, 300`)
- Maximum 100 IDs allowed
- Each ID must be between 1 and 9,999,999
- Real-time validation with error messages
- Leave empty to search all publishers

**Site ID(s):**
- Enter comma-separated site IDs (e.g., `1001, 1002`)
- Maximum 100 IDs allowed
- Each ID must be between 1 and 9,999,999
- Real-time validation with error messages
- Leave empty to search all sites

**Rank:**
- Enter comma-separated rank values (e.g., `50, 100, 500`)
- Maximum 10 rank values allowed
- Each rank must be between 0 and 999
- Real-time validation with error messages
- Leave empty to search all ranks

**Step 5: Execute Search**
- Click the **"Search"** button
- Button shows "Searching..." during API request
- Results appear in the table below
- Results counter shows total matching publishers
- Export button becomes enabled when results are available

**Success Indicators:**
- Results table populates with publisher data
- Results counter displays: "{count} publishers found"
- Pagination controls appear if results exceed page size
- Export button is enabled and shows result count
- No error messages displayed

### 4.3 Viewing Search Results

1. **Understanding the Results Table:**
   - Each row represents a unique publisher
   - Columns: Checkbox | Expand | Publisher ID | Status | Sites Count | Recent Changes
   - **Publisher ID**: Blue, bold, clickable identifier
   - **Status**: Badge showing ACTIVATED, SUSPENDED, etc.
   - **Sites Count**: Number of unique sites for this publisher in results
   - **Recent Changes**: Count of ranking changes in the result set

2. **Expanding Publisher Details:**
   - Click the **chevron icon** (► or ▼) to expand/collapse
   - Expanded view shows **Monthly Records Table** with:
     - Month (YYYY-MM)
     - Site ID
     - Campaign ID
     - Current Rank
     - Previous Rank
     - Change indicator (↑ increase, ↓ decrease, - no change)
     - Updated By (user email)
     - Updated On (timestamp)
   - Multiple publishers can be expanded simultaneously
   - Expansion state is independent per publisher
   - Collapsing does not affect selection state

3. **Empty States:**
   - **No Search Performed**: "No search performed - Please use the search form above to find publishers"
   - **No Results Found**: "No publishers found - Try adjusting your search filters or criteria"
   - **API Error**: Error message displayed in red alert box above table

### 4.4 Selecting Publishers for Export

**Single Selection:**
1. Click the checkbox next to any publisher row
2. Selected rows have blue background highlight
3. Selected count displays in results bar: "({count} selected)"
4. Export button badge shows selected count

**Multiple Selection:**
1. Click checkboxes for multiple publishers
2. Selection persists across expand/collapse actions
3. Selected count updates in real-time

**Select All:**
1. Click the checkbox in the table header
2. All publishers on the current page are selected
3. Header checkbox shows indeterminate state if some (but not all) are selected

**Deselect All:**
1. Click the header checkbox again to deselect all
2. Or click individual checkboxes to deselect specific publishers

**Important Notes:**
- Selections are cleared when performing a new search
- Selections are cleared when navigating between pages
- Expanded state is also cleared on page navigation (but not on new search)

### 4.5 Pagination

**When Pagination Appears:**
- Pagination controls display when total results exceed page size (default: 10)
- Page info shows: "Showing 1-10 of 45 publishers"

**Navigation:**
- **Previous** button: Goes to previous page (disabled on page 1)
- **Next** button: Goes to next page (disabled on last page)
- **Page Size Selector**: Choose 10, 25, 50, or 100 items per page

**Behavior:**
- Changing page re-executes search with same filters
- Loading indicator appears during page transition
- Selections are cleared on page change
- Expanded rows are collapsed on page change

**Tips:**
- Increase page size to see more results at once
- Export is not affected by pagination - all matching results are exportable

### 4.6 CSV Export Functionality

**Exporting All Results:**
1. Perform a search to get results
2. Click the **"Export CSV"** button (no selection needed)
3. All publishers from the search are included
4. **All monthly records** for each publisher are exported (not just visible ones)
5. CSV file downloads with descriptive filename

**Exporting Selected Publishers:**
1. Perform a search
2. Select specific publishers using checkboxes
3. Click **"Export CSV"** button
4. Button badge shows selected count (e.g., "2")
5. Only selected publishers and their monthly records are exported

**Export File Details:**
- **Filename Format**: `publisher-rank-history_YYYY-MM-to-YYYY-MM.csv`
- **Example**: `publisher-rank-history_2024-01-to-2024-03.csv`
- **Header Comments**: CSV includes metadata comments at top:
  ```csv
  # Publisher Rank History Export
  # Date Range: 2024-01 to 2024-03
  # Campaign IDs: ABC123
  #
  Month,Site ID,Campaign ID,Current Rank,Previous Rank,Updated By,Updated On,Change Type
  ```

**CSV Columns:**
| Column | Description |
|--------|-------------|
| Month | YYYY-MM format |
| Site ID | Numeric site identifier |
| Campaign ID | Campaign identifier string |
| Current Rank | Current rank value (0-999) |
| Previous Rank | Previous rank (for change tracking) |
| Updated By | Email of user who updated rank |
| Updated On | Timestamp in YYYY-MM-DD HH:MM:SS format |
| Change Type | 'increase', 'decrease', or 'no_change' |

**Export States:**
- **Disabled** (grey): No search performed or no results found
- **Enabled** (blue): Results available, shows total or selected count
- **Tooltip on Disabled**: "Please perform a search first" or "No results to export"

### 4.7 Reset Functionality

**When to Reset:**
- Clear all filters and start a new search
- Remove validation errors
- Clear previous search results

**Reset Action:**
1. Click the **"Reset"** button in the filter panel
2. All form fields reset to defaults:
   - Date range: Last 30 days
   - Campaign: Cleared
   - Publisher IDs: Cleared
   - Site IDs: Cleared
   - Rank: Cleared
   - Country: Reset to default country
3. Validation errors are cleared
4. Search results are cleared (empty state shown)
5. Export button is disabled

---

## 5. Validation Rules & Logic

### 5.1 Required Field Validation

#### Campaign Selection

| Field | Validation Rule | Error Message |
|-------|-----------------|---------------|
| `campaignId` | Must not be null/empty | "Campaign selection is required" |

**Validation Logic:**
```typescript
if (!campaignId) {
  // Search button is disabled
  // Info message displays: "Campaign selection required"
}
```

**Validation Timing:** Real-time (button disable on mount and on change)

#### Country Code

| Field | Validation Rule | Error Message |
|-------|-----------------|---------------|
| `countryCode` | Must not be null/empty | "Country code is required" |

**Note:** Country is required but typically auto-selected from environment config.

#### Date Range

| Field | Validation Rule | Error Message |
|-------|-----------------|---------------|
| `startMonth` | Must be valid YYYY-MM format | "Date range is required" |
| `endMonth` | Must be valid YYYY-MM format | "Date range is required" |

**Validation Timing:** Real-time (pre-filled with defaults, validated on submit)

### 5.2 Optional Field Validation

#### Publisher IDs

| Field | Validation Rules | Error Messages |
|-------|------------------|----------------|
| **Publisher IDs** | • Must be comma-separated positive integers<br>• Each ID must be 1-9999999<br>• Maximum 100 IDs | "Publisher IDs must be comma-separated positive integers."<br>"Publisher IDs must be between 1 and 9999999."<br>"Maximum of 100 Publisher IDs allowed." |

**Validation Logic:**
```typescript
const validateCommaSeparatedIds = (value: string, maxCount: number, fieldName: string) => {
  if (!value) return ''; // Empty is valid

  const ids = value.split(',').map(id => id.trim());

  // Check count
  if (ids.length > maxCount) {
    return `Maximum of ${maxCount} ${fieldName} allowed.`;
  }

  // Check format and range
  for (const id of ids) {
    if (!/^\d+$/.test(id)) {
      return `${fieldName} must be comma-separated positive integers.`;
    }

    const idValue = parseInt(id, 10);
    if (idValue < 1 || idValue > 9999999) {
      return `${fieldName} must be between 1 and 9999999.`;
    }
  }

  return '';
};
```

**Validation Timing:** Real-time on input change

**Valid Examples:**
```
✅ "123"
✅ "100, 200, 300"
✅ "1, 2, 3, 4, 5"
✅ "" (empty)
```

**Invalid Examples:**
```
❌ "abc" → Error: "must be comma-separated positive integers"
❌ "123,abc" → Error: "must be comma-separated positive integers"
❌ "10000000" → Error: "must be between 1 and 9999999"
❌ "0" → Error: "must be between 1 and 9999999"
❌ "-5" → Error: "must be comma-separated positive integers"
❌ (101 IDs) → Error: "Maximum of 100 Publisher IDs allowed"
```

#### Site IDs

| Field | Validation Rules | Error Messages |
|-------|------------------|----------------|
| **Site IDs** | • Must be comma-separated positive integers<br>• Each ID must be 1-9999999<br>• Maximum 100 IDs | "Site IDs must be comma-separated positive integers."<br>"Site IDs must be between 1 and 9999999."<br>"Maximum of 100 Site IDs allowed." |

**Validation Logic:** Same as Publisher IDs (uses `validateCommaSeparatedIds` function)

**Validation Timing:** Real-time on input change

**Valid Examples:**
```
✅ "1001"
✅ "2001, 2002"
✅ "100, 200, 300, 400"
✅ "" (empty)
```

**Invalid Examples:**
```
❌ "xyz" → Error: "must be comma-separated positive integers"
❌ "100,200,abc" → Error: "must be comma-separated positive integers"
❌ "0" → Error: "must be between 1 and 9999999"
❌ (101 IDs) → Error: "Maximum of 100 Site IDs allowed"
```

#### Rank Values

| Field | Validation Rules | Error Messages |
|-------|------------------|----------------|
| **Rank** | • Must be comma-separated integers<br>• Each rank must be 0-999<br>• Maximum 10 rank values | "Rank values must be comma-separated integers."<br>"Each rank value must be between 0 and 999."<br>"Maximum of 10 rank values allowed." |

**Validation Logic:**
```typescript
const validateRank = (value: string) => {
  if (!value) return ''; // Empty is valid

  const ranks = value.split(',').map(r => r.trim());

  // Check count
  if (ranks.length > 10) {
    return 'Maximum of 10 rank values allowed.';
  }

  // Check format and range
  for (const r of ranks) {
    if (!/^\d+$/.test(r)) {
      return 'Rank values must be comma-separated integers.';
    }

    const rankValue = parseInt(r, 10);
    if (rankValue < 0 || rankValue > 999) {
      return 'Each rank value must be between 0 and 999.';
    }
  }

  return '';
};
```

**Validation Timing:** Real-time on input change

**Valid Examples:**
```
✅ "0"
✅ "100"
✅ "0, 50, 100, 500"
✅ "1, 2, 3, 4, 5, 6, 7, 8, 9, 10"
✅ "" (empty)
```

**Invalid Examples:**
```
❌ "abc" → Error: "must be comma-separated integers"
❌ "50,abc" → Error: "must be comma-separated integers"
❌ "1000" → Error: "must be between 0 and 999"
❌ "-10" → Error: "must be comma-separated integers" (no negatives)
❌ (11 values) → Error: "Maximum of 10 rank values allowed"
```

### 5.3 Validation Timing

| Validation Type | When Triggered | Blocking |
|----------------|----------------|----------|
| **Required Field Validation** | On form submit attempt | Yes - disables search button |
| **Publisher IDs Validation** | On input change (real-time) | Yes - disables search button if error |
| **Site IDs Validation** | On input change (real-time) | Yes - disables search button if error |
| **Rank Validation** | On input change (real-time) | Yes - disables search button if error |
| **Campaign Dropdown** | On selection change | Yes - button disabled if empty |

**Validation Flow:**
```
User Input
    ↓
Real-time Validation (onChange)
    ↓
    ├─ Valid? → Clear error, enable search (if all valid)
    └─ Invalid? → Show error, disable search
         ↓
User Fixes Input
    ↓
Validation Re-runs
    ↓
Error Cleared
```

### 5.4 Form Submit Validation

**Search Button Enabled When:**
- Campaign is selected (required)
- No validation errors in any field
- Campaigns are loaded (not in loading state)
- Search is not currently in progress

**Search Button Disabled When:**
```typescript
const isSearchDisabled =
  !campaignId ||                           // No campaign selected
  Object.values(errors).some(Boolean) ||   // Any validation error exists
  campaignsLoading ||                      // Campaigns still loading
  searchLoading;                           // Search in progress
```

---

## 6. Troubleshooting Guide

### 6.1 Common Errors

#### Error: "Campaign selection is required"

**Root Cause:**
- User attempted to search without selecting a campaign
- Campaign dropdown is empty or cleared

**Resolution Steps:**

1. **Select a Campaign:**
   ```
   ✓ Type in the campaign search field
   ✓ Select a campaign from the dropdown
   ✓ Verify campaign appears in the input field
   ```

2. **If No Campaigns Appear:**
   ```
   ✓ Check internet connection
   ✓ Verify country is selected
   ✓ Try switching countries (campaigns are country-specific)
   ✓ Check browser console for API errors
   ✓ Contact support if campaigns API is failing
   ```

**Prevention:**
- Campaign field is marked with red asterisk (*) indicating it's required
- Info message displays when campaign is not selected
- Search button is disabled until campaign is selected

---

#### Error: "Publisher IDs must be comma-separated positive integers"

**Root Cause:**
- Invalid characters in Publisher IDs input
- Non-numeric values or special characters
- Negative numbers entered

**Resolution Steps:**

1. **Check Input Format:**
   ```
   ✅ Valid:   "123, 456, 789"
   ❌ Invalid: "abc, 123"
   ❌ Invalid: "123,abc,456"
   ❌ Invalid: "-5, 10"
   ```

2. **Correct Format:**
   - Use only numbers (0-9)
   - Separate multiple IDs with commas
   - Spaces after commas are optional
   - No special characters
   - No negative numbers

**Prevention:**
- Real-time validation shows error immediately
- Red border appears around invalid field
- Error message displays below input

---

#### Error: "Maximum of 100 Publisher IDs allowed"

**Root Cause:**
- User entered more than 100 comma-separated publisher IDs
- Backend limitation to prevent performance issues

**Resolution Steps:**

1. **Reduce Number of IDs:**
   ```
   ✓ Count comma-separated values
   ✓ Remove excess IDs beyond 100
   ✓ Consider breaking into multiple searches
   ```

2. **Alternative Approach:**
   ```
   ✓ Perform search without Publisher IDs filter (gets all)
   ✓ Use export functionality to get all data
   ✓ Filter/analyze in spreadsheet software
   ```

**Prevention:**
- Error displays as soon as 101st ID is entered
- Consider business need before entering large lists

---

#### Error: "Each rank value must be between 0 and 999"

**Root Cause:**
- Rank value outside valid range (0-999)
- Rank values in AccessTrade system are limited to this range

**Resolution Steps:**

1. **Check Rank Values:**
   ```
   ✅ Valid:   0, 50, 100, 500, 999
   ❌ Invalid: 1000, -10, 9999
   ```

2. **Correct Input:**
   - Minimum rank: 0
   - Maximum rank: 999
   - Use comma-separated values for multiple ranks
   - Maximum 10 rank values per search

**Prevention:**
- Validation displays error immediately
- Error message clearly states valid range

---

### 6.2 API Errors

#### Status 401: Unauthorized

**Symptoms:**
- Search returns "Authentication required" error
- User is redirected to sign-in page
- Error message: "Failed to search publisher ranks"

**Root Cause:**
- Session expired (cookies cleared or timed out)
- Invalid authentication tokens
- User signed out in another tab

**Resolution:**

1. **Sign In Again:**
   ```
   ✓ Navigate to /sign-in
   ✓ Enter credentials
   ✓ Return to Rank History Report
   ✓ Retry search
   ```

2. **Check Session:**
   ```javascript
   // Open browser console
   document.cookie.split(';').forEach(c => console.log(c.trim()));

   // Verify these cookies exist:
   // - accountId
   // - userUid
   // - secretKey
   ```

**Prevention:**
- Session timeout is controlled by backend
- Sign out properly when finished to clear session
- Don't share authentication links/cookies

---

#### Status 400: Bad Request

**Symptoms:**
- Search returns error immediately
- Error message: "Invalid request parameters"
- Validation passed on client but rejected by server

**Root Cause:**
- Request body doesn't match expected schema
- Invalid data types sent to API
- Backend validation stricter than frontend

**Resolution:**

1. **Check Request Payload:**
   ```javascript
   // Open browser Network tab
   // Find POST /v1/staff/publisher-ranks/search request
   // Check request body format
   ```

2. **Verify Data Types:**
   ```
   ✓ campaignId: string
   ✓ publisherIds: array of numbers (not strings)
   ✓ siteIds: array of numbers (not strings)
   ✓ ranks: array of numbers (not strings)
   ✓ page: number
   ✓ pageSize: number
   ```

3. **Report to Development Team:**
   ```
   Include:
   - Exact search criteria used
   - Browser console errors
   - Network request/response
   - Screenshots of form inputs
   ```

---

#### Status 500: Internal Server Error

**Symptoms:**
- Search fails after loading period
- Error message: "Internal server error"
- Error may be intermittent

**Root Cause:**
- Database query timeout
- Backend service issue
- Data corruption or unexpected data format

**Resolution:**

1. **Retry with Simpler Criteria:**
   ```
   ✓ Reduce date range (e.g., 1 month instead of 12)
   ✓ Remove optional filters
   ✓ Try different campaign
   ```

2. **Check Service Status:**
   ```
   ✓ Try other features (Click Flood Detection, etc.)
   ✓ Check if issue is widespread or specific to this feature
   ✓ Contact system administrator
   ```

3. **Report Issue:**
   ```
   Include:
   - Timestamp of error
   - Campaign ID used
   - Date range used
   - Any other filter criteria
   - Error message from console
   ```

---

### 6.3 UI/UX Issues

#### Issue: Export Button Disabled

**Symptoms:**
- Export button is greyed out
- Clicking does nothing
- Tooltip shows "Please perform a search first"

**Resolution:**

1. **Verify Search Performed:**
   ```
   ✓ Check if results table is populated
   ✓ Look for "X publishers found" message
   ✓ If empty state shown, search hasn't been performed
   ```

2. **Verify Results Exist:**
   ```
   ✓ If search returned 0 results, export is disabled
   ✓ Try adjusting filters to get results
   ✓ Export only enabled when results exist
   ```

3. **Check Loading State:**
   ```
   ✓ If search is in progress, export is disabled
   ✓ Wait for search to complete
   ✓ Loading spinner visible during search
   ```

---

#### Issue: Pagination Not Working

**Symptoms:**
- Clicking Next/Previous does nothing
- Page remains on same results
- No loading indicator

**Diagnostics:**

1. **Check Browser Console:**
   ```javascript
   // Look for errors like:
   // ❌ "No lastSearchFiltersRef found - cannot change page"
   ```

2. **Verify Total Results:**
   ```
   ✓ Pagination only appears if totalRecords > pageSize
   ✓ If showing 5 results with page size 10, no pagination needed
   ```

**Resolution:**

1. **Refresh Search:**
   ```
   ✓ Click Reset button
   ✓ Re-enter search criteria
   ✓ Click Search button
   ✓ Try pagination again
   ```

2. **Clear Browser Cache:**
   ```
   ✓ Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
   ✓ Clear browser cache and cookies
   ✓ Re-authenticate and retry
   ```

---

#### Issue: Monthly Records Not Expanding

**Symptoms:**
- Clicking expand icon (chevron) does nothing
- Row doesn't expand to show monthly records
- No loading indicator

**Resolution:**

1. **Check Console for Errors:**
   ```javascript
   // Look for JavaScript errors
   // Network errors when fetching monthly data
   ```

2. **Verify Data Exists:**
   ```
   ✓ Not all publishers have monthly records
   ✓ Check if dateRange matches when data was recorded
   ✓ Try different publisher
   ```

3. **Re-perform Search:**
   ```
   ✓ Collapse any expanded rows
   ✓ Click Reset button
   ✓ Re-enter criteria and search
   ✓ Try expanding again
   ```

---

### 6.4 Performance Issues

#### Issue: Slow Search Response

**Symptoms:**
- Search takes longer than 10 seconds
- Loading spinner visible for extended period
- Browser may show "page unresponsive" warning

**Diagnostics:**

1. **Check Search Criteria:**
   ```javascript
   // Large date ranges = slower queries
   // Many filter values = slower queries
   // Complex database joins = slower response
   ```

2. **Monitor Network Tab:**
   ```
   ✓ Check request duration in browser Network tab
   ✓ Look for request timeouts
   ✓ Verify response is actually arriving
   ```

**Resolution:**

1. **Optimize Search Criteria:**
   ```
   ✓ Reduce date range (e.g., 3 months instead of 12)
   ✓ Specify publisher IDs or site IDs to narrow results
   ✓ Use rank filter to reduce result set
   ```

2. **Report to Performance Team:**
   ```
   Include:
   - Date range used
   - Number of filters applied
   - Result count
   - Time to complete search
   - Browser and system specs
   ```

---

#### Issue: Large Export Takes Long Time

**Symptoms:**
- Export button clicked but file doesn't download
- Browser freezes or becomes unresponsive
- "Download failed" or timeout error

**Root Cause:**
- Exporting thousands of monthly records
- CSV generation is client-side (JavaScript processing)
- Browser memory limitations

**Resolution:**

1. **Export in Smaller Batches:**
   ```
   ✓ Use Publisher IDs filter to export subset
   ✓ Select specific publishers (checkbox selection)
   ✓ Reduce date range
   ✓ Perform multiple exports instead of one large export
   ```

2. **Increase Browser Resources:**
   ```
   ✓ Close other tabs/applications
   ✓ Clear browser cache
   ✓ Use Chrome/Edge (better performance than Firefox/Safari for large CSVs)
   ```

3. **Alternative Approaches:**
   ```
   ✓ Request backend team to add server-side export endpoint
   ✓ Use pagination and export page-by-page
   ✓ Request database team for direct data export
   ```

---

### 6.5 Browser Compatibility

#### Supported Browsers

| Browser | Minimum Version | Recommended | Notes |
|---------|----------------|-------------|-------|
| **Chrome** | 90+ | Latest | Best performance, full feature support |
| **Firefox** | 88+ | Latest | Fully supported |
| **Safari** | 14+ | Latest | Full support, occasional date picker rendering issues |
| **Edge** | 90+ | Latest | Based on Chromium, same performance as Chrome |

#### Known Issues

1. **Safari < 14:**
   - Month range picker may not display correctly
   - Workaround: Upgrade to Safari 14+ or use Chrome

2. **Firefox Private Mode:**
   - CSV download may be blocked by strict privacy settings
   - Status: Supported - adjust Firefox privacy settings if needed

3. **Internet Explorer:**
   - Not supported - feature uses modern JavaScript features
   - Status: Not supported - use Edge or Chrome

---

### 6.6 Debug Mode

Enable detailed logging for troubleshooting:

```javascript
// Open browser console and run:
localStorage.setItem('DEBUG_RANK_HISTORY', 'true');

// Reload page
location.reload();

// Check logs
// Look for log messages prefixed with "✅" or "❌"

// Disable debug mode
localStorage.removeItem('DEBUG_RANK_HISTORY');
```

---

### 6.7 Getting Help

#### Internal Support Escalation Path

1. **Level 1: Self-Service**
   - Check this documentation
   - Review error messages
   - Try common solutions above
   - Check browser console for errors

2. **Level 2: Internal Support Team**
   - Contact: support@accesstrade.com
   - Slack: #istools-support
   - Include:
     - Steps to reproduce issue
     - Error messages (screenshot)
     - Browser/OS information
     - Search criteria used

3. **Level 3: Development Team**
   - Email: dev-team@accesstrade.com
   - Slack: #istools-development
   - Include:
     - All Level 2 information
     - Browser console logs (screenshot or text)
     - Network tab HAR file export
     - Expected vs. actual behavior

4. **Level 4: Emergency Contact**
   - For production issues affecting business operations
   - Contact: CTO or Technical Lead
   - Escalation criteria: Complete feature unavailability, data integrity issues

---

## 7. Additional Recommendations

### 7.1 Testing Coverage

#### E2E Test Suite

**Test File:** `e2e/tests/rank-history.spec.ts`

**Test Categories:**
- **Search Functionality**: 17 tests
  - Page load and component rendering
  - Form validation (required fields, format, limits)
  - Search execution with various filter combinations
  - Results display and counter
  - Loading states
  - Empty state handling
  - Form value persistence

- **Table Interactions**: 24 tests
  - Table headers and data display
  - Row expansion/collapse (single and multiple)
  - Publisher selection (single, multiple, select all)
  - Pagination (navigation, page size changes)
  - Selection persistence across interactions
  - State management (selections cleared on new search)

- **CSV Export**: 11 tests
  - Export button states (disabled/enabled)
  - Export all vs. selected publishers
  - CSV file generation and download
  - Filename format validation
  - Selection count display
  - Export functionality with expanded rows

**Total Tests:** 52 tests

**Test Execution:**
```bash
# Run all rank history tests
npm run test:e2e -- e2e/tests/rank-history.spec.ts

# Run specific test category
npm run test:e2e -- -g "Search Functionality"
npm run test:e2e -- -g "Table Interactions"
npm run test:e2e -- -g "CSV Export"

# Run in UI mode for debugging
npm run test:e2e:ui
```

#### Unit Test Coverage

**Coverage Targets:**
- Components: 70%+ line coverage
- Hooks: 80%+ line coverage
- Utilities: 80%+ line coverage

**Test Files:**
- `src/components/rank-history-report/__tests__/*.test.tsx`
- `src/hooks/__tests__/useRankHistoryData.test.ts`
- `src/hooks/__tests__/usePublisherRankSearch.test.ts`
- `src/utils/__tests__/csvExport.test.ts`
- `src/utils/__tests__/publisherRankAdapter.test.ts`

```bash
# Run unit tests for rank history feature
npm test -- src/components/rank-history-report
npm test -- src/hooks/useRankHistoryData
npm test -- src/utils/csvExport

# Run with coverage
npm test -- --coverage src/components/rank-history-report
```

---

### 7.2 Performance Optimization Tips

#### Client-Side Optimization

1. **Pagination Tuning:**
   ```typescript
   // Default page size: 10
   // Recommended for performance: 10-25
   // Max page size: 100 (may cause performance issues)

   // Optimize for:
   // - Fewer results = smaller page size (faster rendering)
   // - Many results = larger page size (fewer API calls)
   ```

2. **Search Criteria Optimization:**
   ```typescript
   // Faster queries:
   ✓ Narrow date ranges (1-3 months)
   ✓ Specify publisher IDs or site IDs
   ✓ Use rank filters to reduce result set

   // Slower queries:
   ✗ Wide date ranges (12+ months)
   ✗ No filters (return all data)
   ✗ Large result sets (thousands of records)
   ```

3. **Export Optimization:**
   ```typescript
   // For large exports:
   ✓ Export in batches using publisher ID filters
   ✓ Select specific publishers instead of exporting all
   ✓ Use pagination to break up exports

   // CSV generation performance:
   // - <1000 records: instant
   // - 1000-5000 records: 1-3 seconds
   // - 5000-10000 records: 3-10 seconds
   // - 10000+ records: may cause browser issues
   ```

#### Server-Side Optimization

1. **Database Indexing:**
   ```sql
   -- Recommended indexes for publisher_ranks table:
   CREATE INDEX idx_publisher_ranks_campaign_month
     ON publisher_ranks(campaign_id, month);

   CREATE INDEX idx_publisher_ranks_publisher_month
     ON publisher_ranks(publisher_id, month);

   CREATE INDEX idx_publisher_ranks_site_month
     ON publisher_ranks(site_id, month);
   ```

2. **Query Optimization:**
   ```
   ✓ Use pagination (page, pageSize) to limit result sets
   ✓ Apply filters at database level (not in application)
   ✓ Consider database query caching for common searches
   ```

---

### 7.3 Security Considerations

#### Authentication & Authorization

1. **Access Control:**
   - Feature is restricted to authenticated internal staff only
   - Middleware checks session cookies: `accountId`, `userUid`, `secretKey`
   - No role-based access control (RBAC) - all authenticated staff have access
   - Recommendation: Implement RBAC for sensitive data access

2. **API Security:**
   - All requests include authentication headers from cookies
   - API validates tokens on server side
   - Country-based data isolation enforced at API level
   - Cross-country data access not permitted

3. **Data Privacy:**
   - Publisher rank data considered internal operational data
   - No personal user information (PII) is included in rank records
   - `updatedBy` field contains staff email addresses (internal only)
   - CSV exports should be handled securely (not shared externally)

4. **Recommended Security Enhancements:**
   ```typescript
   // Future: Add permission checks
   enum RankHistoryPermission {
     VIEW = 'rank-history:view',       // View search results
     EXPORT = 'rank-history:export',   // Export CSV data
     ADMIN = 'rank-history:admin'      // Access all countries
   }
   ```

---

### 7.4 Monitoring and Alerting

#### Recommended Monitoring Setup

1. **API Monitoring:**
   ```javascript
   // Track API performance metrics
   const metrics = {
     endpoint: '/v1/staff/publisher-ranks/search',
     metrics: [
       'response_time_p50',  // Median response time
       'response_time_p95',  // 95th percentile
       'response_time_p99',  // 99th percentile
       'error_rate',         // Percentage of failed requests
       'request_count'       // Total requests per time period
     ]
   };
   ```

2. **Alert Configuration:**
   ```
   Set up alerts for:
   - Response time > 5 seconds (warning)
   - Response time > 10 seconds (critical)
   - Error rate > 5% (warning)
   - Error rate > 10% (critical)
   - No requests in 24 hours (info - feature not being used)
   ```

3. **Client-Side Monitoring:**
   ```javascript
   // Track user interactions
   const clientMetrics = {
     feature: 'rank-history-report',
     events: [
       'search_performed',        // Count of searches
       'export_clicked',          // Count of exports
       'pagination_used',         // Pagination usage
       'filters_applied',         // Which filters are most used
       'search_duration',         // Time from search to results
       'export_duration'          // Time to generate CSV
     ]
   };
   ```

---

### 7.5 Maintenance Procedures

#### Regular Maintenance Tasks

**Weekly:**
- [ ] Review error logs for rank history API endpoint
- [ ] Check search performance metrics (response times)
- [ ] Monitor export success rate

**Monthly:**
- [ ] Analyze most-used search criteria (optimize indexing)
- [ ] Review feature usage analytics
- [ ] Check for JavaScript errors in browser logs

**Quarterly:**
- [ ] Review and update this documentation
- [ ] Run full E2E test suite
- [ ] Performance testing with production-like data volumes
- [ ] Security audit (authentication, data access)

---

### 7.6 Future Enhancement Roadmap

#### Short-term (1-3 months)

1. **Saved Searches:**
   - Allow users to save frequently-used search criteria
   - Quick access to saved searches from dropdown
   - Persist saved searches in user preferences

2. **Advanced Export Options:**
   - Export to Excel format (XLSX)
   - Include charts/graphs in export
   - Schedule automatic exports (email delivery)

3. **Search History:**
   - Track user's recent searches
   - Quick re-run of previous searches
   - Search history dropdown in filter panel

#### Medium-term (3-6 months)

1. **Bulk Rank Update:**
   - Allow staff to update multiple ranks directly from this interface
   - Inline editing in monthly records table
   - Bulk import from CSV

2. **Rank Trend Visualization:**
   - Line charts showing rank changes over time
   - Comparison of multiple publishers
   - Trend indicators (improving, declining, stable)

3. **Advanced Filtering:**
   - Filter by change type (increase/decrease/no change)
   - Filter by specific date ranges (not just months)
   - Combine multiple campaigns in one search

#### Long-term (6+ months)

1. **Real-time Rank Updates:**
   - WebSocket integration for live rank updates
   - Notifications when tracked publishers' ranks change
   - Auto-refresh search results

2. **Predictive Analytics:**
   - ML-based rank predictions
   - Alert on unusual rank changes
   - Identify at-risk publishers (declining trends)

3. **Integration with Other Features:**
   - Deep-link from Click Flood Detection to Rank History
   - Combined reports with campaign performance data
   - Publisher 360° view (all metrics in one dashboard)

---

## 8. Appendix

### 8.1 Glossary

| Term | Definition |
|------|------------|
| **Publisher** | An affiliate partner who promotes campaigns and earns commissions |
| **Publisher Rank** | A numeric value (0-999) assigned to a publisher within a specific campaign, indicating their performance level or priority |
| **Site** | A website or property owned by a publisher, used to promote campaigns |
| **Campaign** | An advertising campaign created by an advertiser, which publishers can join to earn commissions |
| **Change Type** | Indicator of how rank changed: 'increase' (rank went up), 'decrease' (rank went down), 'no_change' (rank stayed same) |
| **Monthly Record** | A single data point showing a publisher's rank for a specific month, site, and campaign |
| **Expansion** | UI state where a publisher row is expanded to show detailed monthly records |
| **Selection** | UI state where one or more publisher rows are checked for bulk export |
| **Pagination** | Dividing search results into multiple pages to improve performance and usability |
| **CSV Export** | Process of converting search results to Comma-Separated Values file format for download |

### 8.2 Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Yes | Base URL for backend API | `https://api.accesstrade.vn` |
| `NEXT_PUBLIC_ISTOOLS_URL` | Yes | ISTools backend base URL | `https://istools-api.accesstrade.vn` |
| `NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE` | No | Default country for searches | `ID`, `VN`, or `TH` |
| `NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED` | No | Enable/disable country selector | `true` or `false` |
| `COUNTRY_CODE` | Yes (server) | Server-side country code | `ID`, `VN`, or `TH` |

### 8.3 File Structure Reference

```
src/
├── app/istools/rank-history-report/
│   └── page.tsx                           # Root page component (Next.js route)
│
├── components/rank-history-report/
│   ├── RankHistoryFilterPanel.tsx         # Search form with filters
│   ├── RankHistoryDataTable.tsx           # Results table wrapper
│   ├── SearchResultsContainer.tsx         # Results container with export
│   ├── PublisherOverviewTable.tsx         # Main publisher table
│   └── __tests__/                         # Component unit tests
│       ├── RankHistoryFilterPanel.test.tsx
│       ├── RankHistoryDataTable.test.tsx
│       ├── SearchResultsContainer.test.tsx
│       └── PublisherOverviewTable.test.tsx
│
├── components/ui/
│   ├── MonthlyRecordsTable.tsx            # Monthly records expansion table
│   ├── Pagination.tsx                     # Pagination controls
│   ├── CampaignAsyncSelect.tsx            # Campaign dropdown
│   ├── CountrySelect.tsx                  # Country dropdown
│   └── tailwind/MonthRangePicker.tsx      # Month range picker
│
├── hooks/
│   ├── usePublisherRankSearch.ts          # Core search hook
│   ├── useRankHistoryData.ts              # Data transformation hook
│   ├── useApi.ts                          # API service hook
│   └── __tests__/
│       ├── usePublisherRankSearch.test.ts
│       └── useRankHistoryData.test.ts
│
├── types/
│   ├── publisher-rank.ts                  # API types
│   └── publisher.ts                       # UI model types
│
├── utils/
│   ├── csvExport.ts                       # CSV export utilities
│   ├── publisherRankAdapter.ts            # API to UI model transformations
│   └── __tests__/
│       ├── csvExport.test.ts
│       └── publisherRankAdapter.test.ts
│
└── constants/
    └── api.ts                             # API endpoint constants

e2e/
├── tests/
│   └── rank-history.spec.ts               # E2E test suite (52 tests)
├── pages/
│   ├── rank-history.page.ts               # Page Object Model
│   └── rank-history-filter.page.ts        # Filter panel POM
└── fixtures/
    └── campaign-data.fixture.ts           # Test data fixtures
```

### 8.4 API Response Schemas

#### PublisherRankSearchResponse Schema

```typescript
{
  "type": "object",
  "required": ["publishers", "pagination", "success"],
  "properties": {
    "publishers": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "id",
          "publisherId",
          "siteId",
          "campaignId",
          "rank",
          "month",
          "countryCode",
          "hasChange",
          "changeType",
          "createdAt",
          "updatedAt"
        ],
        "properties": {
          "id": { "type": "number" },
          "publisherId": { "type": "number" },
          "siteId": { "type": "number" },
          "campaignId": { "type": "string" },
          "rank": { "type": "number", "minimum": 0, "maximum": 999 },
          "previousRank": { "type": ["number", "null"] },
          "month": { "type": "string", "pattern": "^\\d{4}-\\d{2}$" },
          "countryCode": { "type": "string", "enum": ["ID", "VN", "TH"] },
          "hasChange": { "type": "boolean" },
          "changeType": { "type": "string", "enum": ["increase", "decrease", "no_change"] },
          "updatedBy": { "type": ["string", "null"] },
          "updatedOn": { "type": ["string", "null"] },
          "createdAt": { "type": "string", "format": "date-time" },
          "updatedAt": { "type": "string", "format": "date-time" }
        }
      }
    },
    "pagination": {
      "type": "object",
      "required": ["currentPage", "pageSize", "totalRecords", "totalPages"],
      "properties": {
        "currentPage": { "type": "number", "minimum": 1 },
        "pageSize": { "type": "number", "minimum": 1, "maximum": 100 },
        "totalRecords": { "type": "number", "minimum": 0 },
        "totalPages": { "type": "number", "minimum": 0 }
      }
    },
    "success": { "type": "boolean" },
    "message": { "type": "string" }
  }
}
```

### 8.5 Code Examples

#### Example: Performing a Programmatic Search

**Scenario:** Trigger a search programmatically (e.g., from another component or external link)

```typescript
import { usePublisherRankSearchWithPagination } from '@/hooks/useRankHistoryData';
import type { PublisherRankFilters } from '@/types/publisher-rank';

const MyComponent = () => {
  const { search, data, loading, error } = usePublisherRankSearchWithPagination();

  const performSearch = async () => {
    const filters: PublisherRankFilters = {
      campaignId: 'ABC123',
      countryCode: 'ID',
      startMonth: '2024-01',
      endMonth: '2024-03',
      publisherIds: '100,200,300',  // Optional
      siteIds: '',                   // Optional
      ranks: '',                     // Optional
      page: 1,
      pageSize: 10
    };

    try {
      await search(filters);
      // Data is available in the 'data' state
      console.log('Search results:', data);
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  return (
    <button onClick={performSearch}>
      {loading ? 'Searching...' : 'Search Publisher Ranks'}
    </button>
  );
};
```

#### Example: Custom Export with Additional Processing

**Scenario:** Export data with custom processing before download

```typescript
import { exportToCSV, type ExportData } from '@/utils/csvExport';
import type { Publisher, MonthlyRecord } from '@/types/publisher';

const customExport = async (
  publishers: Publisher[],
  monthlyRecords: Record<string, MonthlyRecord[]>
) => {
  // Filter: Only export publishers with rank changes
  const publishersWithChanges = publishers.filter(p => p.recentChanges > 0);

  // Custom processing: Sort by most changes
  publishersWithChanges.sort((a, b) => b.recentChanges - a.recentChanges);

  const exportData: ExportData = {
    publishers: publishersWithChanges,
    monthlyRecords,
    filters: {
      dateRange: { startDate: '2024-01', endDate: '2024-03' }
    }
  };

  await exportToCSV(exportData, {
    format: 'csv',
    includeFilters: true,
    filename: 'publishers-with-changes'
  });
};
```

### 8.6 Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2025-10-13 | Initial documentation created | Development Team |

### 8.7 Contributing to Documentation

To update this documentation:

1. **Minor Updates** (typos, clarifications):
   - Edit directly in `/documents/RANK_HISTORY_REPORT_TECHNICAL_DOCUMENTATION.md`
   - Submit pull request with clear description
   - Reviewer: Technical Lead

2. **Major Updates** (new features, API changes):
   - Create feature branch: `docs/rank-history-update-{description}`
   - Update relevant sections
   - Update version number in metadata (increment minor or major version)
   - Add entry to Version History (section 8.6)
   - Get approval from tech lead
   - Merge to main branch

3. **Documentation Standards:**
   - Use Markdown formatting (CommonMark spec)
   - Include code examples for all features
   - Provide both success and failure scenarios
   - Keep language clear and concise
   - Update Table of Contents if adding new sections
   - Run spell check before submitting

### 8.8 Related Documentation

1. **Click Flood Detection Feature:**
   - Document: `documents/CLICK_FLOOD_DETECTION_TECHNICAL_DOCUMENTATION.md`
   - Integration point: Both features share campaign data
   - Common patterns: Filter panels, data tables, CSV export

2. **Authentication System:**
   - Document: `CLAUDE.md` (section: Authentication System)
   - Integration point: AuthContext, middleware, session management

3. **API Service Architecture:**
   - Document: `CLAUDE.md` (section: API Service Architecture)
   - Integration point: ApiService usage, error handling

4. **E2E Testing Guide:**
   - Document: `e2e/README.md` (if exists)
   - Related: Writing new E2E tests for this feature

### 8.9 License & Copyright

```
Copyright © 2025 AccessTrade. All rights reserved.

This documentation is proprietary and confidential.
Unauthorized copying, distribution, or use is prohibited.
```

---

**Document End**

*Last updated: 2025-10-13*
*Next review date: 2026-01-13 (3 months from creation)*
