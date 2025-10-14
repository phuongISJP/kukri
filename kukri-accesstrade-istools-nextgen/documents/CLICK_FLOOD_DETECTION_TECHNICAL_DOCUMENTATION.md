# Click Flood Detection - Technical Documentation

## Document Metadata

| Property | Value |
|----------|-------|
| **Document Title** | Click Flood Detection (CFD) Feature - Technical Documentation |
| **Creation Date** | October 12, 2025 |
| **Last Updated** | October 12, 2025 |
| **Document Version** | 1.0.0 |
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
4. **Provide Granular Control**: Configure rules at global, campaign, or site-specific levels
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
| **Internal Staff** | Configure and manage fraud detection rules |
| **Security Analysts** | Monitor fraud patterns and adjust thresholds |
| **Campaign Managers** | Set campaign-specific detection parameters |
| **System Administrators** | Maintain and troubleshoot the CFD system |
| **Developers** | Extend functionality and integrate with other systems |

### 1.5 Integration Points

The CFD feature integrates with:

- **Authentication System**: Uses `AuthContext` for user authentication and authorization
- **Campaign Management**: Pulls campaign data via `CampaignAsyncSelect` component
- **Publisher System**: Links to publisher/site identifiers for site-level rules
- **Email Notification Service**: Sends alerts when thresholds are exceeded
- **Audit Logging**: Tracks all rule changes and status updates
- **API Gateway**: Communicates with backend services through custom `ApiService`

---

## 2. Technical Implementation

### 2.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Client Layer (React)                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌────────────────────┐     ┌──────────────────┐                   │
│  │ ClickFloodDetection│ --> │  CFDFilterPanel  │                   │
│  │      Client        │     └──────────────────┘                   │
│  └────────────────────┘                                              │
│           │                                                          │
│           ├─────> CFDRuleFormModal (Create/Edit Rules)              │
│           │                                                          │
│           ├─────> ClickFloodDetectionDataTable (Display/Actions)    │
│           │                                                          │
│           └─────> BulkActionsPanel (Bulk Enable/Disable)            │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                          Hook Layer                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  useCFDData ──> CFDService ──> ApiService ──> Backend API           │
│  useCFDRuleForm ──> Form Validation & State Management              │
│  useCFDRulesApi ──> Create/Update API Calls                         │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                        Service Layer                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  CFDService:                                                         │
│  ├─ fetchRules()                                                     │
│  ├─ createRule()                                                     │
│  ├─ updateRule()                                                     │
│  ├─ toggleRuleStatus()                                               │
│  └─ bulkToggleStatus()                                               │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                         API Layer                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  GET    /api/click-flood-detection/rules                            │
│  POST   /api/click-flood-detection/rules                            │
│  PUT    /api/click-flood-detection/rules/:id                        │
│  PATCH  /api/click-flood-detection/rules/:id/status                 │
│  PATCH  /api/click-flood-detection/rules/bulk/status                │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 Rule Hierarchy & Inheritance

The CFD system uses a three-tier hierarchical rule structure:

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

1. **Global Rules**: No inheritance; defines baseline thresholds for all campaigns
2. **Campaign Rules**:
   - Inherit from Global if threshold not explicitly set
   - Override Global thresholds when specified
3. **Campaign-Site Rules**:
   - First priority: Inherit from matching Campaign rule (same campaign_id)
   - Second priority: Inherit from Global if no matching Campaign rule
   - Override inherited values when specified

### 2.3 Data Flow

```
User Action (Create/Edit Rule)
    ↓
CFDRuleFormModal Component
    ↓
Form Validation (useCFDRuleForm)
    ↓
Submit Handler (handleSubmitRule)
    ↓
API Call (CFDService.createRule / updateRule)
    ↓
Backend API Processing
    ↓
Response Received
    ↓
Optimistic UI Update (useCFDData)
    ↓
Data Refresh
    ↓
Table Re-render with Updated Data
```

### 2.4 Component Architecture

#### Main Components

| Component | Responsibility | Location |
|-----------|---------------|----------|
| **ClickFloodDetectionClient** | Main orchestrator component | `src/components/click-flood-detection/ClickFloodDetectionClient.tsx` |
| **CFDRuleFormModal** | Multi-step wizard for create/edit | `src/components/click-flood-detection/CFDRuleFormModal.tsx` |
| **CFDFilterPanel** | Search and filter UI | `src/components/click-flood-detection/CFDFilterPanel.tsx` |
| **ClickFloodDetectionDataTable** | Data table with sorting/pagination | `src/components/click-flood-detection/ClickFloodDetectionDataTable.tsx` |
| **CFDDataTable** | Enhanced table with inheritance display | `src/components/click-flood-detection/CFDDataTable.tsx` |
| **BulkActionsPanel** | Bulk enable/disable actions | `src/components/click-flood-detection/BulkActionsPanel.tsx` |
| **StatusToggle** | Individual rule status toggle | `src/components/click-flood-detection/StatusToggle.tsx` |
| **InheritanceIndicator** | Visual inheritance display | `src/components/click-flood-detection/InheritanceIndicator.tsx` |
| **ThresholdDisplay** | Formatted threshold display | `src/components/click-flood-detection/ThresholdDisplay.tsx` |

#### Custom Hooks

| Hook | Purpose | Location |
|------|---------|----------|
| **useCFDData** | Manages CFD rules data with inheritance | `src/hooks/useCFDData.ts` |
| **useCFDRuleForm** | Form state and validation | `src/hooks/useCFDRuleForm.ts` |
| **useCFDRulesApi** | API calls for CRUD operations | `src/hooks/useCFDRulesApi.ts` |
| **useCFDRuleSearch** | Search and filter logic | `src/hooks/useCFDRuleSearch.ts` |

#### Service Layer

**CFDService** (`src/services/CFDService.ts`)

```typescript
class CFDService {
  // Fetch all rules
  async fetchRules(): Promise<CFDRule[]>

  // Create new rule
  async createRule(data: Partial<CFDRule>): Promise<CFDRule>

  // Update existing rule
  async updateRule(id: number, data: Partial<CFDRule>): Promise<CFDRule>

  // Toggle single rule status
  async toggleRuleStatus(id: number, status: boolean): Promise<{id: number, status: boolean}>

  // Bulk toggle status (uses individual calls)
  async bulkToggleStatus(ruleIds: number[], status: boolean): Promise<{updated: number}>
}
```

### 2.5 Type System

**Core Types** (`src/types/cfd.ts`)

```typescript
// Base rule interface
interface CFDRule {
  id: number;
  config_level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaign_id: number | null;
  site_id: number[] | null;
  threshold_minute: number | null;
  enable_detect_minute: boolean;
  threshold_hour: number | null;
  enable_detect_hour: boolean;
  threshold_day: number | null;
  enable_detect_day: boolean;
  status: boolean;
  email_recipients: string[];
  created_at: string;
  created_by: string;
  name?: string;
  lastModified?: string;
  children?: number[];
}

// Rule with computed inheritance data
interface CFDRuleWithInheritance extends CFDRule {
  inheritedThresholds: {
    minute: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    hour: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    day: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  };
  inheritanceChain: number[];
  hasConflicts: boolean;
  isOrphaned: boolean;
}
```

### 2.6 State Management

The CFD feature uses React hooks and local state management:

1. **Data State** (`useCFDData`):
   - Manages the list of CFD rules with inheritance calculation
   - Handles optimistic updates for better UX
   - Provides refresh, update, and bulk action methods

2. **Form State** (`useCFDRuleForm`):
   - Multi-step wizard state (4 steps: Type, Thresholds, Notifications, Review)
   - Real-time validation with error tracking
   - Draft autosave to localStorage every 2 seconds
   - Inheritance info computation for pre-filling defaults

3. **UI State**:
   - Modal open/close state
   - Selected rules for bulk actions
   - Sort and filter state
   - Loading and error states

### 2.7 Key Features Implementation

#### Draft Autosave

```typescript
// Automatically saves form data to localStorage every 2 seconds
useEffect(() => {
  if (mode !== 'create' || typeof window === 'undefined') return;

  const timer = setTimeout(() => {
    try {
      localStorage.setItem('cfd-rule-form-draft', JSON.stringify(formData));
    } catch (error) {
      console.error('Failed to autosave draft:', error);
    }
  }, 2000);

  return () => clearTimeout(timer);
}, [formData, mode]);
```

#### Optimistic UI Updates

```typescript
// Update UI immediately before API confirmation
const updateRule = async (ruleId: number, updates: Partial<CFDRule>) => {
  const previousData = dataRef.current;

  try {
    // Optimistic update
    setData(prevData =>
      prevData.map(rule =>
        rule.id === ruleId
          ? { ...rule, ...updates, lastModified: new Date().toISOString() }
          : rule
      )
    );

    // API call happens in background
    await cfdService.updateRule(ruleId, updates);
  } catch (err) {
    // Rollback on error
    setData(previousData);
    throw err;
  }
};
```

#### Inheritance Calculation

```typescript
// Calculate effective thresholds with inheritance
const calculateInheritedThresholds = (
  rule: CFDRule,
  parentRule?: CFDRuleWithInheritance,
  grandParentRule?: CFDRuleWithInheritance
): InheritedThresholds => {
  // For each threshold type (minute, hour, day)
  ['minute', 'hour', 'day'].forEach(thresholdType => {
    let effectiveValue = rule[`threshold_${thresholdType}`];
    let effectiveEnabled = rule[`enable_detect_${thresholdType}`];
    let source = getRuleType(rule.config_level);
    let inherited = false;

    // Inherit from parent if null
    if (effectiveValue === null && parentRule) {
      const parentThreshold = parentRule.inheritedThresholds[thresholdType];
      effectiveValue = parentThreshold.value;
      effectiveEnabled = parentThreshold.enabled;
      source = parentThreshold.source;
      inherited = true;
    }

    // Inherit from grandparent if still null
    if (effectiveValue === null && grandParentRule) {
      const grandParentThreshold = grandParentRule.inheritedThresholds[thresholdType];
      effectiveValue = grandParentThreshold.value;
      effectiveEnabled = grandParentThreshold.enabled;
      source = grandParentThreshold.source;
      inherited = true;
    }

    return { value: effectiveValue, source, inherited, enabled: effectiveEnabled };
  });
};
```

---

## 3. API Endpoints

### 3.1 Fetch All CFD Rules

**Endpoint:** `GET /api/click-flood-detection/rules`

**Description:** Retrieves all CFD rules across all configuration levels.

**Authentication:** Required (Bearer token)

**Request:**
```http
GET /api/click-flood-detection/rules HTTP/1.1
Host: gurkha-staging.accesstrade.co.id
Authorization: Bearer {token}
```

**Response (Success - 200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "config_level": "GLOBAL",
      "campaign_id": null,
      "site_id": null,
      "threshold_minute": 100,
      "enable_detect_minute": true,
      "threshold_hour": 500,
      "enable_detect_hour": true,
      "threshold_day": 2000,
      "enable_detect_day": true,
      "status": true,
      "email_recipients": ["admin@example.com", "fraud@example.com"],
      "created_at": "2025-10-12T10:00:00Z",
      "created_by": "admin@accesstrade.com"
    },
    {
      "id": 2,
      "config_level": "CAMPAIGN",
      "campaign_id": 12345,
      "site_id": null,
      "threshold_minute": 50,
      "enable_detect_minute": true,
      "threshold_hour": null,
      "enable_detect_hour": false,
      "threshold_day": 1500,
      "enable_detect_day": true,
      "status": true,
      "email_recipients": ["campaign-manager@example.com"],
      "created_at": "2025-10-12T11:00:00Z",
      "created_by": "manager@accesstrade.com"
    }
  ]
}
```

**Error Responses:**

| Status Code | Description | Response Body |
|-------------|-------------|---------------|
| 401 | Unauthorized | `{"error": "Authentication required"}` |
| 403 | Forbidden | `{"error": "Insufficient permissions"}` |
| 500 | Server Error | `{"error": "Internal server error", "message": "..."}` |

---

### 3.2 Create New CFD Rule

**Endpoint:** `POST /api/click-flood-detection/rules`

**Description:** Creates a new click flood detection rule.

**Authentication:** Required (Bearer token)

**Request:**
```http
POST /api/click-flood-detection/rules HTTP/1.1
Host: gurkha-staging.accesstrade.co.id
Authorization: Bearer {token}
Content-Type: application/json

{
  "config_level": "CAMPAIGN",
  "campaign_id": 12345,
  "site_id": null,
  "threshold_minute": 50,
  "enable_detect_minute": true,
  "threshold_hour": 300,
  "enable_detect_hour": true,
  "threshold_day": 1500,
  "enable_detect_day": true,
  "email_recipients": ["manager@example.com", "security@example.com"],
  "status": true
}
```

**Response (Success - 201 Created):**
```json
{
  "data": {
    "id": 3,
    "config_level": "CAMPAIGN",
    "campaign_id": 12345,
    "site_id": null,
    "threshold_minute": 50,
    "enable_detect_minute": true,
    "threshold_hour": 300,
    "enable_detect_hour": true,
    "threshold_day": 1500,
    "enable_detect_day": true,
    "status": true,
    "email_recipients": ["manager@example.com", "security@example.com"],
    "created_at": "2025-10-12T12:00:00Z",
    "created_by": "manager@accesstrade.com"
  },
  "message": "Rule created successfully"
}
```

**Validation Errors (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": {
    "campaign_id": "Campaign ID is required for CAMPAIGN level rules",
    "threshold_minute": "Minute threshold must be less than or equal to hour threshold",
    "email_recipients": "At least one email recipient is required"
  }
}
```

---

### 3.3 Update CFD Rule

**Endpoint:** `PUT /api/click-flood-detection/rules/:id`

**Description:** Updates an existing CFD rule. Only provided fields are updated.

**Authentication:** Required (Bearer token)

**Request:**
```http
PUT /api/click-flood-detection/rules/3 HTTP/1.1
Host: gurkha-staging.accesstrade.co.id
Authorization: Bearer {token}
Content-Type: application/json

{
  "threshold_minute": 75,
  "threshold_hour": 400,
  "email_recipients": ["updated-manager@example.com"]
}
```

**Response (Success - 200 OK):**
```json
{
  "data": {
    "id": 3,
    "config_level": "CAMPAIGN",
    "campaign_id": 12345,
    "site_id": null,
    "threshold_minute": 75,
    "enable_detect_minute": true,
    "threshold_hour": 400,
    "enable_detect_hour": true,
    "threshold_day": 1500,
    "enable_detect_day": true,
    "status": true,
    "email_recipients": ["updated-manager@example.com"],
    "created_at": "2025-10-12T12:00:00Z",
    "created_by": "manager@accesstrade.com"
  },
  "message": "Rule updated successfully"
}
```

**Error Responses:**

| Status Code | Description |
|-------------|-------------|
| 400 | Validation error (see validation section) |
| 404 | Rule not found |
| 409 | Conflict (e.g., duplicate rule at same level) |

---

### 3.4 Toggle Single Rule Status

**Endpoint:** `PATCH /api/click-flood-detection/rules/:id/status`

**Description:** Enables or disables a single rule without modifying other properties.

**Authentication:** Required (Bearer token)

**Request:**
```http
PATCH /api/click-flood-detection/rules/3/status HTTP/1.1
Host: gurkha-staging.accesstrade.co.id
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": false
}
```

**Response (Success - 200 OK):**
```json
{
  "data": {
    "id": 3,
    "status": false
  },
  "message": "Rule status updated successfully"
}
```

---

### 3.5 Bulk Toggle Status

**Endpoint:** `PATCH /api/click-flood-detection/rules/bulk/status`

**Description:** Enables or disables multiple rules in a single operation. Currently implemented as sequential individual calls.

**Authentication:** Required (Bearer token)

**Request:**
```http
PATCH /api/click-flood-detection/rules/bulk/status HTTP/1.1
Host: gurkha-staging.accesstrade.co.id
Authorization: Bearer {token}
Content-Type: application/json

{
  "ruleIds": [1, 2, 3, 5, 8],
  "status": true
}
```

**Response (Success - 200 OK):**
```json
{
  "data": {
    "updated": 5
  },
  "message": "Successfully updated 5 rules"
}
```

**Partial Success (207 Multi-Status):**
```json
{
  "data": {
    "updated": 3,
    "failed": 2
  },
  "message": "3 rules updated successfully, 2 failed",
  "errors": [
    { "ruleId": 2, "error": "Rule not found" },
    { "ruleId": 8, "error": "Insufficient permissions" }
  ]
}
```

**Implementation Note:**
The current implementation uses sequential individual API calls via `Promise.allSettled()` to ensure partial success handling. A dedicated bulk endpoint may be implemented in future for better performance.

---

## 4. Usage Guidelines

### 4.1 Accessing the CFD Feature

1. **Navigate to the Feature:**
   - Log in to AccessTrade ISTools
   - Click **"Click Flood Detection"** in the sidebar navigation
   - URL: `https://{domain}/istools/click-flood-detection`

2. **Required Permissions:**
   - User must be authenticated with valid credentials
   - Authorization cookies (`accountId`, `userUid`, `secretKey`) must be present
   - Internal staff access level required

### 4.2 Creating a New Rule

#### Step-by-Step Guide

**Step 1: Open Creation Modal**
- Click the **"Add Configuration"** button in the top-right corner
- The multi-step wizard modal will open

**Step 2: Select Configuration Type**

Choose one of three rule levels:

1. **Global**: System-wide default thresholds
   - Applies to all campaigns and sites
   - Only one Global rule should exist
   - Serves as fallback for Campaign and Site rules

2. **Campaign**: Campaign-specific thresholds
   - Requires campaign selection
   - Overrides Global rule for the selected campaign
   - Inherits from Global for unspecified thresholds

3. **Campaign Site**: Site-specific thresholds
   - Requires both campaign and site ID(s)
   - Most specific rule type
   - Inherits from Campaign rule, then Global

**Example: Creating a Global Rule**

```typescript
// Configuration:
Config Level: GLOBAL
Campaign: N/A
Site ID: N/A
```

**Example: Creating a Campaign Rule**

```typescript
// Configuration:
Config Level: CAMPAIGN
Campaign: Select from dropdown (e.g., "Summer Sale Campaign - 12345")
Site ID: N/A
```

**Example: Creating a Campaign-Site Rule**

```typescript
// Configuration:
Config Level: CAMPAIGN_SITE
Campaign: Select from dropdown (e.g., "Summer Sale Campaign - 12345")
Site IDs: 101, 102, 103 (comma-separated)
```

**Step 3: Configure Thresholds**

Set detection thresholds for three time windows:

| Threshold | Range | Recommended Starting Values | Notes |
|-----------|-------|---------------------------|-------|
| **Minute** | 1 - 1,000,000 | 100-200 clicks/min | Most sensitive; catches immediate flooding |
| **Hour** | 1 - 10,000,000 | 500-1,000 clicks/hr | Balances sensitivity and false positives |
| **Day** | 1 - 50,000,000 | 2,000-5,000 clicks/day | Catches sustained attack patterns |

**Threshold Guidelines:**

- **Enable/Disable Toggles**: Each threshold can be independently enabled or disabled
- **Hierarchical Constraint**: Minute ≤ Hour ≤ Day (validated automatically)
- **Inheritance**: Leave blank to inherit from parent rule
- **Whole Numbers Only**: Decimal values not allowed

**Example Configuration:**

```
Minute Threshold: 100     [✓] Enable
Hour Threshold: 500       [✓] Enable
Day Threshold: 2000       [✓] Enable
```

**Step 4: Configure Notifications**

Set up email notifications for threshold violations:

```
Email Recipients: security@example.com, fraud-team@example.com, manager@example.com

[✓] Enable Email Notifications
```

**Email Validation:**
- At least one email required
- Multiple emails separated by commas
- Valid email format required (checked via regex)
- Up to 50 recipients recommended

**Step 5: Review and Submit**

Review all configuration details:

```
Configuration Summary

Configuration Level: Campaign
Campaign ID: 12345
Thresholds:
  • Minute: 100
  • Hour: 500
  • Day: 2000
Email Recipients: security@example.com, manager@example.com
Status: Enabled
```

- Click **"Create Configuration"** to submit
- Click **"Previous"** to go back and modify
- Click **"Cancel"** to discard changes

**Success Indicators:**
- Modal closes automatically
- Success toast notification appears
- New rule appears in the table
- Rule status shows as "Enabled" (if configured)

### 4.3 Editing an Existing Rule

1. **Locate the Rule:**
   - Find the rule in the table
   - Use filters if needed (Status, Campaign, Site IDs)

2. **Open Edit Modal:**
   - Click the **Edit** icon (pencil) in the Actions column
   - The same multi-step wizard opens with pre-filled data

3. **Modify Settings:**
   - Change any configuration values
   - System tracks changes and shows discard confirmation if closing with unsaved changes

4. **Submit Changes:**
   - Click **"Update Configuration"** in the final step
   - Changes apply immediately with optimistic UI update

**Important Notes:**
- Config level, campaign ID, and site IDs cannot be changed after creation
- To change these, delete the old rule and create a new one
- **Note:** Delete functionality is not available; use status toggle instead

### 4.4 Enabling/Disabling Rules

#### Single Rule Toggle

1. Locate the rule in the table
2. Click the **Status Toggle** switch in the Status column
3. Confirm the action in the modal
4. Status updates immediately

#### Bulk Enable/Disable

1. **Select Multiple Rules:**
   - Click checkboxes in the leftmost column
   - Or click the header checkbox to select all visible rules

2. **Choose Action:**
   - **Bulk Actions** panel appears at the bottom when rules selected
   - Click **"Enable"** or **"Disable"** button

3. **Confirm:**
   - Confirmation modal shows number of rules affected
   - Click **"Confirm"** to proceed

4. **Progress:**
   - Progress indicator shows during operation
   - Success message displays count of updated rules

**Bulk Action Behavior:**
- Operations use `Promise.allSettled()` for partial success handling
- If some rules fail, successful ones still update
- Error message shows which rules failed and why

### 4.5 Searching and Filtering

**Filter Options:**

1. **Configuration Level Filter:**
   - All Levels (default)
   - Global Only
   - Campaign Only
   - Campaign-Site Only

2. **Campaign Filter:**
   - Search by campaign name or ID
   - Uses async select with API integration
   - Filters to show only rules for selected campaign

3. **Site ID Filter:**
   - Enter site IDs (comma-separated)
   - Shows rules containing any of the specified site IDs

4. **Status Filter:**
   - All (default)
   - Enabled Only
   - Disabled Only

**Search Workflow:**

```
1. Open Filter Panel (Click "Filters" button)
   ↓
2. Select filter criteria
   ↓
3. Click "Search"
   ↓
4. Results update in real-time
   ↓
5. Click "Clear" to reset filters
```

### 4.6 Draft Recovery

The form automatically saves drafts every 2 seconds when creating a new rule.

**Draft Scenarios:**

1. **Browser Crash/Closure:**
   - Reopen the create modal
   - System automatically detects saved draft
   - Blue notification banner appears: "Draft Restored"
   - Continue from where you left off

2. **Manual Discard:**
   - Click "Cancel" in the modal
   - Draft persists until you create a rule or manually clear

3. **Clear Draft:**
   - Submit the form (automatically clears)
   - Or manually clear localStorage: `localStorage.removeItem('cfd-rule-form-draft')`

**Draft Limitations:**
- Only available for Create mode (not Edit)
- Stored in browser localStorage (per browser/device)
- Cleared automatically on successful submission

### 4.7 Understanding Inheritance

**Visual Indicators:**

The table shows inheritance status with colored badges:

- **Green Badge**: Value defined at current rule level
- **Blue Badge with Arrow**: Value inherited from parent
- **Orange Badge**: Inherited value with conflicts

**Example Inheritance Flow:**

```
Global Rule:
  Minute: 100 (Green - defined)
  Hour: 500 (Green - defined)
  Day: 2000 (Green - defined)

Campaign Rule (Campaign 12345):
  Minute: 50 (Green - overridden)
  Hour: — (Blue - inherited from Global: 500)
  Day: 1500 (Green - overridden)

Site Rule (Campaign 12345, Site 101):
  Minute: — (Blue - inherited from Campaign: 50)
  Hour: — (Blue - inherited from Global via Campaign: 500)
  Day: — (Blue - inherited from Campaign: 1500)
```

**Inheritance Rules:**
1. A null threshold inherits from the immediate parent
2. An explicitly set threshold (even if same value) overrides inheritance
3. Inheritance chain: Site → Campaign → Global
4. Enable/disable status also inherits

### 4.8 Mobile Responsive Usage

The CFD interface is fully responsive down to 320px width:

**Mobile Optimizations:**

1. **Modal:**
   - Full-screen on mobile devices
   - Collapsible stepper labels
   - Touch-friendly button sizes

2. **Table:**
   - Horizontal scroll enabled
   - Sticky header for navigation
   - Compact row height

3. **Filters:**
   - Stacked vertically on mobile
   - Full-width inputs
   - Bottom sheet style panel

4. **Bulk Actions:**
   - Fixed to bottom on mobile
   - Overlays content when active
   - Swipe-up gesture support

---

## 5. Validation Rules & Logic

### 5.1 Configuration Level Validation

#### Step 0: Rule Type Validation

| Field | Rule Level | Validation Rule | Error Message |
|-------|-----------|-----------------|---------------|
| `config_level` | All | Required | "Configuration level is required" |
| `campaign_id` | CAMPAIGN | Required, must be numeric | "Campaign is required for campaign-level rules" |
| `campaign_id` | CAMPAIGN_SITE | Required, must be numeric | "Campaign and sites are required for campaign-site-level rules" |
| `site_id` | CAMPAIGN_SITE | Required, comma-separated integers | "Campaign and sites are required for campaign-site-level rules" |
| `site_id` | CAMPAIGN_SITE | Max 1,000 IDs | "Maximum of 1,000 Site IDs allowed" |
| `site_id` | CAMPAIGN_SITE | All IDs must be positive integers | "Site IDs must be comma-separated positive integers" |

**Validation Logic:**

```typescript
// Step 0 Validation
if (!formData.config_level) {
  errors.config_level = 'Configuration level is required';
}

if (formData.config_level === 'CAMPAIGN' && !formData.campaign_id) {
  errors.campaign_id = 'Campaign is required for campaign-level rules';
}

if (formData.config_level === 'CAMPAIGN_SITE') {
  if (!formData.campaign_id || !formData.site_id || formData.site_id.trim().length === 0) {
    errors.site_id = 'Campaign and sites are required for campaign-site-level rules';
  } else {
    const siteIds = formData.site_id.split(',').map(id => id.trim()).filter(id => id.length > 0);
    if (siteIds.length > 1000) {
      errors.site_id = 'Maximum of 1,000 Site IDs allowed';
    }
    const invalidIds = siteIds.filter(id => !/^\d+$/.test(id) || parseInt(id, 10) <= 0);
    if (invalidIds.length > 0) {
      errors.site_id = 'Site IDs must be comma-separated positive integers';
    }
  }
}
```

### 5.2 Threshold Validation

#### Step 1: Threshold Validation

| Threshold Type | Validation Rules | Error Messages |
|---------------|------------------|----------------|
| **Minute** | • Required if enabled<br>• Must be > 0<br>• Must be integer<br>• Max: 1,000,000<br>• Must be ≤ hour (if hour enabled) | "Minute threshold must be a positive integer"<br>"Minute threshold must not exceed 1,000,000"<br>"Minute threshold must be a whole number" |
| **Hour** | • Required if enabled<br>• Must be > 0<br>• Must be integer<br>• Max: 10,000,000<br>• Must be ≥ minute (if minute enabled)<br>• Must be ≤ day (if day enabled) | "Hour threshold must be a positive integer"<br>"Hour threshold must not exceed 10,000,000"<br>"Hour threshold must be ≥ minute threshold" |
| **Day** | • Required if enabled<br>• Must be > 0<br>• Must be integer<br>• Max: 50,000,000<br>• Must be ≥ hour (if hour enabled)<br>• Must be ≥ minute (if minute enabled and hour disabled) | "Day threshold must be a positive integer"<br>"Day threshold must not exceed 50,000,000"<br>"Day threshold must be ≥ hour threshold" |

**Cross-Threshold Validation:**

```typescript
// At least one threshold must be enabled
if (!enable_detect_minute && !enable_detect_hour && !enable_detect_day) {
  errors.threshold_minute = 'At least one threshold must be enabled';
}

// Hierarchical validation: minute ≤ hour ≤ day
if (enable_detect_minute && enable_detect_hour) {
  if (threshold_minute > threshold_hour) {
    errors.threshold_hour = 'Hour threshold must be ≥ minute threshold';
  }
}

if (enable_detect_hour && enable_detect_day) {
  if (threshold_hour > threshold_day) {
    errors.threshold_day = 'Day threshold must be ≥ hour threshold';
  }
}

// Skip hour if not enabled
if (enable_detect_minute && enable_detect_day && !enable_detect_hour) {
  if (threshold_minute > threshold_day) {
    errors.threshold_day = 'Day threshold must be ≥ minute threshold';
  }
}
```

**Validation Example Scenarios:**

✅ **Valid:**
```
Minute: 100, Hour: 500, Day: 2000
Minute: 50, Hour: 50, Day: 50 (equal values allowed)
Minute: disabled, Hour: 300, Day: 1000
```

❌ **Invalid:**
```
Minute: 100, Hour: 50, Day: 200 → Error: "Hour threshold must be ≥ minute threshold"
Minute: 100, Hour: 500, Day: 300 → Error: "Day threshold must be ≥ hour threshold"
Minute: 1000001, Hour: disabled, Day: disabled → Error: "Minute threshold must not exceed 1,000,000"
Minute: disabled, Hour: disabled, Day: disabled → Error: "At least one threshold must be enabled"
```

### 5.3 Email Validation

#### Step 2: Email Notification Validation

| Field | Validation Rule | Error Message |
|-------|-----------------|---------------|
| `email_recipients` | At least 1 email required | "At least one email recipient is required" |
| `email_recipients` | Valid email format (RFC 5322 basic) | "Invalid email format: {invalid_emails}" |
| `email_recipients` | Comma-separated list | N/A (parsed automatically) |

**Email Regex:**
```typescript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

**Validation Logic:**

```typescript
const emailString = formData.email_recipients.trim();

if (!emailString) {
  errors.email_recipients = 'At least one email recipient is required';
} else {
  const emails = emailString
    .split(',')
    .map(e => e.trim())
    .filter(e => e.length > 0);

  if (emails.length === 0) {
    errors.email_recipients = 'At least one valid email recipient is required';
  } else {
    const invalidEmails = emails.filter(email => !emailRegex.test(email));

    if (invalidEmails.length > 0) {
      errors.email_recipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}${invalidEmails.length > 3 ? '...' : ''}`;
    }
  }
}
```

**Example Validation:**

✅ **Valid:**
```
security@example.com
security@example.com, fraud@example.com
user+filter@subdomain.example.co.uk
```

❌ **Invalid:**
```
(empty string) → "At least one email recipient is required"
security → "Invalid email format: security"
@example.com → "Invalid email format: @example.com"
security@example → "Invalid email format: security@example"
security@.com → "Invalid email format: security@.com"
```

### 5.4 Conflict Detection

The system automatically detects threshold conflicts:

**Conflict Types:**

1. **Hierarchical Conflicts** (minute > hour > day):
   ```
   Warning: "Minute threshold exceeds hour threshold"
   Warning: "Hour threshold exceeds day threshold"
   Warning: "Minute threshold exceeds day threshold"
   ```

2. **Orphaned Rules**:
   - Campaign rule exists but no Global rule
   - Site rule exists but no Campaign rule for that campaign_id
   ```
   Warning: "Missing parent rule in hierarchy"
   ```

3. **Missing Thresholds**:
   ```
   Warning: "No thresholds defined for this rule"
   ```

**Conflict Detection Logic:**

```typescript
const detectThresholdConflicts = (
  inheritedThresholds: InheritedThresholds
): boolean => {
  const minute = inheritedThresholds.minute.value;
  const hour = inheritedThresholds.hour.value;
  const day = inheritedThresholds.day.value;

  // Check minute vs hour
  if (minute !== null && hour !== null && minute > hour) {
    return true;
  }

  // Check hour vs day
  if (hour !== null && day !== null && hour > day) {
    return true;
  }

  // Check minute vs day
  if (minute !== null && day !== null && minute > day) {
    return true;
  }

  return false;
};
```

**UI Indicators:**
- Rules with conflicts show an orange warning badge
- Hover over the badge to see detailed conflict message
- Conflicts don't prevent rule creation but trigger warnings

### 5.5 Validation Timing

| Validation Type | When Triggered | Blocking |
|----------------|----------------|----------|
| **Real-time Field Validation** | On input change (debounced) | No |
| **Step Validation** | On "Next" button click | Yes |
| **Form Submission Validation** | On "Submit" button click | Yes |
| **API Validation** | On API response | No (error toast shown) |

**Validation Flow:**

```
User Input
    ↓
Field Change Event
    ↓
Debounced Validation (500ms)
    ↓
Update Error State
    ↓
Display Error Message (if any)
    ↓
User Clicks "Next"
    ↓
Step Validation (blocking)
    ↓
    ├─ Valid? → Move to next step
    └─ Invalid? → Show errors, stay on current step
```

---

## 6. Troubleshooting Guide

### 6.1 Common Errors

#### Error: "Campaign is required for campaign-level rules"

**Root Cause:**
- User selected CAMPAIGN or CAMPAIGN_SITE level without selecting a campaign
- Campaign API call failed or returned no results
- Network timeout during campaign search

**Resolution Steps:**

1. **Check Campaign Selection:**
   ```
   ✓ Ensure you've clicked the Campaign dropdown
   ✓ Search for a campaign by name or ID
   ✓ Select a campaign from the dropdown results
   ✓ Verify the campaign name appears in the field
   ```

2. **Check Network Connectivity:**
   ```bash
   # Open browser DevTools (F12)
   # Check Network tab for failed API calls
   # Look for: GET /api/campaigns?search=...
   ```

3. **Verify Campaign Data Exists:**
   - Confirm campaigns exist in the system for your country
   - Test with a known campaign ID
   - Contact admin if no campaigns are available

4. **Clear Cache and Retry:**
   ```javascript
   // In browser console:
   localStorage.clear();
   sessionStorage.clear();
   location.reload();
   ```

**Prevention:**
- Always select a campaign before proceeding to next step
- Wait for async select to load options before clicking Next
- Check for blue loading indicator in the campaign field

---

#### Error: "Site IDs must be comma-separated positive integers"

**Root Cause:**
- Invalid characters in site ID field
- Negative numbers or zero
- Non-numeric values

**Resolution Steps:**

1. **Check Format:**
   ```
   ✅ Valid:   1,2,3,456,789
   ❌ Invalid: 1, 2, 3 (spaces)
   ❌ Invalid: 1-2-3 (hyphens)
   ❌ Invalid: abc,123 (letters)
   ❌ Invalid: 0,1,2 (zero not allowed)
   ❌ Invalid: -1,2,3 (negative not allowed)
   ```

2. **Clean Input:**
   ```javascript
   // Remove spaces:
   const cleanIds = siteIds.replace(/\s+/g, '');

   // Validate each ID:
   const ids = cleanIds.split(',').map(id => parseInt(id.trim(), 10));
   const validIds = ids.filter(id => id > 0 && Number.isInteger(id));
   ```

3. **Verify Site IDs Exist:**
   - Confirm site IDs are valid in your system
   - Check with publisher management team
   - Test with known valid site IDs

**Prevention:**
- Copy-paste from a trusted source
- Use a text editor to remove spaces/newlines first
- Validate IDs before entering into the form

---

#### Error: "Minute threshold must be ≤ hour threshold"

**Root Cause:**
- User entered thresholds in descending order
- Copy-paste error from different rule

**Resolution Steps:**

1. **Check Threshold Hierarchy:**
   ```
   Rule: Minute ≤ Hour ≤ Day

   ✅ Valid:   Minute: 100, Hour: 500, Day: 2000
   ❌ Invalid: Minute: 500, Hour: 100, Day: 2000
   ```

2. **Adjust Values:**
   - Increase hour threshold to match or exceed minute
   - Or decrease minute threshold below hour
   - Ensure all three maintain proper hierarchy

3. **Consider Disabling:**
   - If you don't need minute threshold, uncheck "Enable"
   - This removes the minute ≤ hour constraint

**Prevention:**
- Always configure thresholds in ascending order
- Use the Review step to verify before submission
- Set realistic values based on typical traffic patterns

---

#### Error: "Invalid email format: ..."

**Root Cause:**
- Typo in email address
- Missing @ symbol or domain
- Invalid characters

**Resolution Steps:**

1. **Check Email Format:**
   ```
   ✅ Valid:   user@example.com
   ✅ Valid:   user+tag@subdomain.example.co.uk
   ❌ Invalid: user@example (no TLD)
   ❌ Invalid: @example.com (no username)
   ❌ Invalid: user@.com (no domain)
   ❌ Invalid: user (no @ or domain)
   ```

2. **Fix Common Typos:**
   ```
   @gmial.com → @gmail.com
   @yahooo.com → @yahoo.com
   user.@example.com → user@example.com
   ```

3. **Test Each Email:**
   - Enter one email at a time
   - Verify it's accepted before adding more
   - Remove invalid entries one by one

**Prevention:**
- Copy-paste from contact list
- Use auto-complete if available
- Send test email to verify address works

---

### 6.2 API Errors

#### Status 401: Unauthorized

**Symptoms:**
- All API calls fail immediately
- Redirected to login page
- "Authentication required" message

**Root Cause:**
- Session expired
- Auth cookies cleared
- Token invalid

**Resolution:**

1. **Re-authenticate:**
   ```
   1. Log out completely
   2. Close all browser tabs
   3. Clear cookies for the domain
   4. Log in again with valid credentials
   ```

2. **Check Cookie Storage:**
   ```javascript
   // In browser console:
   document.cookie.split(';').filter(c => c.includes('accountId'));
   // Should return accountId, userUid, secretKey
   ```

3. **Verify Environment:**
   ```
   ✓ Check API_URL matches your environment
   ✓ Confirm you're on the correct domain (ID/VN/TH)
   ✓ Verify auth service is running
   ```

---

#### Status 500: Internal Server Error

**Symptoms:**
- Intermittent failures
- "Failed to fetch CFD rules" message
- Server logs show errors

**Root Cause:**
- Backend service issue
- Database connection error
- Unhandled exception in API

**Resolution:**

1. **Immediate Actions:**
   ```
   1. Refresh the page
   2. Wait 30 seconds and retry
   3. Clear browser cache
   4. Try incognito/private mode
   ```

2. **Check Server Status:**
   ```bash
   # Check API health endpoint:
   curl https://gurkha-staging.accesstrade.co.id/health

   # Expected response:
   {"status": "ok", "timestamp": "..."}
   ```

3. **Report to DevOps:**
   ```
   Include in report:
   - Timestamp of error
   - Request ID (from response header)
   - Steps to reproduce
   - Browser console logs
   - Network tab screenshot
   ```

**Prevention:**
- Monitor API health regularly
- Set up alerts for 5xx errors
- Implement retry logic with exponential backoff

---

### 6.3 UI/UX Issues

#### Issue: Modal Won't Close

**Symptoms:**
- Clicking outside modal doesn't close it
- Close button (X) not responding
- Stuck on a specific step

**Resolution:**

1. **Check for Validation Errors:**
   ```
   ✓ Look for red error messages
   ✓ Ensure all required fields filled
   ✓ Fix validation errors before closing
   ```

2. **Force Close:**
   ```javascript
   // In browser console:
   localStorage.removeItem('cfd-rule-form-draft');
   location.reload();
   ```

3. **Check Browser Console:**
   ```
   Open DevTools (F12) → Console tab
   Look for JavaScript errors
   Screenshot and report to development team
   ```

---

#### Issue: Form Data Lost After Browser Crash

**Symptoms:**
- Created rule form
- Browser crashed or closed unexpectedly
- Form data not restored

**Resolution:**

1. **Check Draft Storage:**
   ```javascript
   // In browser console:
   const draft = localStorage.getItem('cfd-rule-form-draft');
   console.log(JSON.parse(draft));
   ```

2. **Manual Recovery:**
   - Copy the draft JSON from console
   - Open create modal
   - Paste values manually into form fields

3. **Why Draft Might Not Save:**
   - Edit mode (drafts only for Create)
   - Browser in private/incognito mode
   - LocalStorage disabled or full
   - Crash occurred within 2 seconds of last change

**Prevention:**
- Fill out form completely before switching tabs
- Save frequently by clicking Next between steps
- Use a stable browser version
- Keep important data in a separate document

---

#### Issue: Campaign Search Returns No Results

**Symptoms:**
- Typing in campaign search field
- Dropdown shows "No options"
- Known campaigns don't appear

**Resolution:**

1. **Check Search Criteria:**
   ```
   ✓ Try searching by campaign ID (numeric)
   ✓ Try searching by campaign name (partial match)
   ✓ Check spelling and case sensitivity
   ✓ Remove extra spaces
   ```

2. **Verify API Connection:**
   ```bash
   # Open DevTools → Network tab
   # Look for: GET /api/campaigns?search=...
   # Check response status and data
   ```

3. **Test with Known Campaign:**
   ```
   1. Get a valid campaign ID from a colleague
   2. Paste the exact ID into search field
   3. If still no results, report to admin
   ```

4. **Fallback Option:**
   - If campaigns exist but search fails, report bug
   - Use different browser or incognito mode
   - Clear browser cache and cookies

---

### 6.4 Performance Issues

#### Issue: Slow Load Times

**Symptoms:**
- Table takes >5 seconds to load
- Modal sluggish when opening
- Pagination delays

**Diagnostics:**

1. **Measure Load Time:**
   ```javascript
   // In browser console:
   performance.measure('pageLoad');
   console.log(performance.getEntriesByName('pageLoad'));
   ```

2. **Check Data Volume:**
   ```javascript
   // Count rules loaded:
   const ruleCount = document.querySelectorAll('[data-testid^="cfd-rule-row"]').length;
   console.log('Rules loaded:', ruleCount);
   ```

3. **Network Analysis:**
   ```
   DevTools → Network tab → Click "Disable cache"
   Reload page and check:
   - API response time
   - Total page load time
   - Number of requests
   ```

**Resolution:**

1. **Client-Side Optimization:**
   ```
   ✓ Close unused browser tabs
   ✓ Disable browser extensions
   ✓ Update browser to latest version
   ✓ Increase available RAM (close apps)
   ```

2. **Data Optimization:**
   ```
   ✓ Use filters to reduce displayed rules
   ✓ Paginate results (show 25/50 per page)
   ✓ Archive old/inactive rules
   ```

3. **Report Performance Issue:**
   ```
   Include:
   - Number of rules in system
   - Browser version and OS
   - Network speed test results
   - Performance timeline screenshot
   ```

---

### 6.5 Browser Compatibility

#### Supported Browsers

| Browser | Minimum Version | Recommended | Notes |
|---------|----------------|-------------|-------|
| **Chrome** | 90+ | Latest | Fully supported |
| **Firefox** | 88+ | Latest | Fully supported |
| **Safari** | 14+ | Latest | Fully supported |
| **Edge** | 90+ | Latest | Chromium-based |

#### Known Issues

1. **Safari < 14:**
   - localStorage may not work in private mode
   - Draft autosave disabled automatically

2. **IE 11:**
   - Not supported
   - Redirect to upgrade page

3. **Mobile Browsers:**
   - Fully supported on iOS Safari 14+
   - Fully supported on Chrome Android 90+

**Testing Your Browser:**

```javascript
// Run in browser console:
console.log('Browser:', navigator.userAgent);
console.log('LocalStorage:', typeof localStorage !== 'undefined');
console.log('Fetch API:', typeof fetch !== 'undefined');
```

---

### 6.6 Debug Mode

Enable detailed logging for troubleshooting:

```javascript
// In browser console:
localStorage.setItem('CFD_DEBUG', 'true');
location.reload();

// Check logs:
// All API calls will log request/response
// Form validation will log detailed error info
// State changes will be logged
```

**Disable Debug Mode:**

```javascript
localStorage.removeItem('CFD_DEBUG');
location.reload();
```

---

### 6.7 Getting Help

#### Internal Support Escalation Path

1. **Level 1: Self-Service**
   - Check this documentation
   - Review error messages
   - Try browser console debugging

2. **Level 2: Team Lead**
   - Contact your team lead with:
     - Error message
     - Steps to reproduce
     - Screenshots
     - Browser console logs

3. **Level 3: Development Team**
   - Email: dev-team@accesstrade.com
   - Slack: #istools-support
   - Include:
     - User ID
     - Timestamp
     - Request ID (from network logs)
     - Full reproduction steps

4. **Level 4: Emergency Hotline**
   - Phone: +XX-XXX-XXX-XXXX (business hours only)
   - For production-critical issues
   - System downtime or data loss

---

## 7. Additional Recommendations

### 7.1 Monitoring and Alerting

#### Recommended Monitoring Setup

1. **API Performance Monitoring:**

```javascript
// Track API response times
const trackApiCall = (endpoint, duration, status) => {
  console.log(`[CFD API] ${endpoint} - ${duration}ms - Status: ${status}`);

  // Send to monitoring service
  analytics.track('cfd_api_call', {
    endpoint,
    duration,
    status,
    timestamp: new Date().toISOString()
  });
};
```

2. **Error Rate Tracking:**

```javascript
// Track error frequency
const errorRateThreshold = 0.05; // 5% error rate
const trackError = (errorType, errorMessage) => {
  // Log to monitoring service
  logger.error('CFD Error', {
    type: errorType,
    message: errorMessage,
    user: currentUser.id,
    timestamp: Date.now()
  });

  // Alert if threshold exceeded
  if (errorRate > errorRateThreshold) {
    alert.send('CFD error rate exceeds threshold', {
      currentRate: errorRate,
      threshold: errorRateThreshold
    });
  }
};
```

3. **User Activity Monitoring:**

Track key metrics:
- Number of rules created per day
- Number of rules modified per day
- Average time to create a rule
- Most common validation errors
- Browser/device usage patterns

4. **Alert Configuration:**

Set up alerts for:
- API response time > 5 seconds
- Error rate > 5%
- Failed rule creation attempts
- Bulk action failures
- Authentication failures

---

### 7.2 Maintenance Procedures

#### Regular Maintenance Tasks

**Daily:**
- [ ] Check API health endpoint
- [ ] Review error logs for anomalies
- [ ] Monitor user activity patterns

**Weekly:**
- [ ] Audit active rules count
- [ ] Review and cleanup orphaned rules
- [ ] Check for threshold conflicts
- [ ] Update documentation if needed

**Monthly:**
- [ ] Performance audit
- [ ] Security review
- [ ] Database optimization
- [ ] User feedback review

**Quarterly:**
- [ ] Major version updates
- [ ] Penetration testing
- [ ] Disaster recovery drill
- [ ] Training material updates

#### Database Maintenance

```sql
-- Check for orphaned rules
SELECT * FROM cfd_rules
WHERE config_level = 'CAMPAIGN'
AND campaign_id NOT IN (SELECT id FROM campaigns);

-- Check for duplicate rules
SELECT config_level, campaign_id, site_id, COUNT(*)
FROM cfd_rules
GROUP BY config_level, campaign_id, site_id
HAVING COUNT(*) > 1;

-- Archive old inactive rules (optional)
UPDATE cfd_rules
SET archived = true
WHERE status = false
AND updated_at < NOW() - INTERVAL '6 months';
```

#### Log Rotation

```bash
# Rotate CFD-related logs monthly
/var/log/istools/cfd-api.log {
    monthly
    rotate 12
    compress
    delaycompress
    notifempty
    create 0644 www-data www-data
}
```

---

### 7.3 Future Enhancement Roadmap

#### Short-term (1-3 months)

1. **Bulk Rule Creation:**
   - Import rules from CSV/Excel
   - Template-based creation
   - Duplicate rule with modifications

2. **Enhanced Filtering:**
   - Date range filter (created/modified)
   - Created by user filter
   - Advanced search with AND/OR logic

3. **Audit Trail:**
   - Full history of rule changes
   - Who changed what and when
   - Rollback capability

4. **Performance Optimization:**
   - Server-side pagination
   - Virtual scrolling for large datasets
   - Lazy loading of inheritance data

#### Medium-term (3-6 months)

1. **Rule Templates:**
   - Save frequently used configurations as templates
   - Share templates across users
   - Template marketplace

2. **Advanced Analytics:**
   - Click flood detection statistics
   - False positive/negative rates
   - Rule effectiveness metrics
   - Publisher risk scoring

3. **Automated Rule Suggestions:**
   - ML-based threshold recommendations
   - Anomaly detection
   - Auto-adjust thresholds based on traffic patterns

4. **Integration Enhancements:**
   - Webhook notifications
   - Slack/Teams integration
   - External API access

#### Long-term (6+ months)

1. **Real-time Monitoring Dashboard:**
   - Live click flood detection status
   - Real-time alerts
   - Geographic visualization
   - Trend analysis

2. **Mobile App:**
   - Native iOS/Android apps
   - Push notifications
   - Quick rule toggle
   - Emergency response mode

3. **AI-Powered Fraud Detection:**
   - Machine learning models
   - Pattern recognition
   - Predictive alerts
   - Automated response actions

4. **Multi-tenant Support:**
   - Advertiser self-service portal
   - Publisher whitelisting
   - Custom rule configurations per client

---

### 7.4 Related Features

#### Dependencies

The CFD feature depends on:

1. **Authentication System:**
   - `AuthContext` for user state
   - `AuthService` for API authentication
   - Middleware for route protection

2. **Campaign Management:**
   - Campaign API endpoints
   - `CampaignAsyncSelect` component
   - Campaign data synchronization

3. **Publisher Management:**
   - Site/Publisher ID validation
   - Publisher API for verification

4. **Email Service:**
   - SMTP configuration
   - Email template system
   - Notification queue

#### Related Features

1. **Publisher Ranking System:**
   - Uses CFD status to adjust publisher scores
   - Penalizes publishers with frequent violations
   - Integration point: `src/hooks/useRankHistoryData.ts`

2. **Campaign Performance Reports:**
   - Shows CFD violations per campaign
   - Filters out fraudulent clicks from metrics
   - Integration point: Campaign analytics dashboard

3. **Publisher Blocklist:**
   - Automatically adds repeat offenders to blocklist
   - Manual override capability
   - Integration point: Publisher management module

---

### 7.5 Security Considerations

#### Authentication & Authorization

1. **Role-Based Access Control (RBAC):**

```typescript
// Recommended permission levels
enum CFDPermission {
  VIEW = 'cfd:view',           // View rules only
  CREATE = 'cfd:create',       // Create new rules
  EDIT = 'cfd:edit',           // Edit existing rules
  DELETE = 'cfd:delete',       // Delete rules (not implemented)
  TOGGLE = 'cfd:toggle',       // Enable/disable rules
  BULK = 'cfd:bulk',           // Bulk operations
  ADMIN = 'cfd:admin'          // Full access including audit logs
}
```

2. **API Security:**

- All endpoints require Bearer token authentication
- Rate limiting: 100 requests per minute per user
- Request validation using JSON schema
- SQL injection prevention (parameterized queries)
- XSS prevention (input sanitization)

3. **Data Encryption:**

```typescript
// Sensitive fields encrypted at rest
const encryptedFields = [
  'email_recipients',  // PII data
  'created_by',        // User tracking
];

// TLS 1.3 for data in transit
// AES-256 for data at rest
```

4. **Audit Logging:**

Log all critical operations:
- Rule creation/updates
- Status changes
- Bulk operations
- Failed authentication attempts
- Permission violations

---

### 7.6 Compliance Requirements

#### Data Privacy (GDPR/CCPA)

1. **Personal Data Handling:**
   - Email recipients stored with consent
   - User IDs anonymized in logs
   - Data retention: 12 months for active rules
   - Right to deletion supported

2. **Audit Trail:**
   - All changes logged with timestamp
   - User actions traceable
   - Immutable audit records
   - 7-year retention for compliance

3. **Data Access:**
   - Users can export their rule configurations
   - Admins can access full audit logs
   - API endpoints for data portability

#### Industry Standards

1. **Payment Card Industry (PCI DSS):**
   - No credit card data in CFD system
   - Secure communication channels
   - Access control and monitoring

2. **SOC 2 Compliance:**
   - Security controls documented
   - Regular security audits
   - Incident response procedures

---

### 7.7 Performance Optimization Tips

#### Client-Side Optimization

1. **Reduce Initial Load:**
   ```typescript
   // Lazy load components not immediately needed
   const CFDRuleFormModal = lazy(() => import('./CFDRuleFormModal'));
   const BulkActionsPanel = lazy(() => import('./BulkActionsPanel'));
   ```

2. **Memoization:**
   ```typescript
   // Memoize expensive calculations
   const processedRules = useMemo(() =>
     calculateInheritanceForAllRules(rules),
     [rules]
   );
   ```

3. **Virtualization:**
   ```typescript
   // For large tables (>100 rows), use virtual scrolling
   import { FixedSizeList } from 'react-window';
   ```

#### Server-Side Optimization

1. **Database Indexing:**
   ```sql
   CREATE INDEX idx_cfd_rules_config_level ON cfd_rules(config_level);
   CREATE INDEX idx_cfd_rules_campaign_id ON cfd_rules(campaign_id);
   CREATE INDEX idx_cfd_rules_status ON cfd_rules(status);
   CREATE INDEX idx_cfd_rules_created_at ON cfd_rules(created_at DESC);
   ```

2. **Caching Strategy:**
   ```typescript
   // Cache rules for 5 minutes
   const cacheConfig = {
     ttl: 300, // 5 minutes
     key: 'cfd-rules-all',
     invalidateOn: ['rule-created', 'rule-updated', 'rule-status-changed']
   };
   ```

3. **API Response Optimization:**
   ```typescript
   // Use pagination for large datasets
   GET /api/click-flood-detection/rules?page=1&limit=50

   // Support field selection
   GET /api/click-flood-detection/rules?fields=id,config_level,status
   ```

---

## 8. Appendix

### 8.1 Glossary

| Term | Definition |
|------|------------|
| **CFD** | Click Flood Detection - System for identifying fraudulent click activity |
| **Rule** | Configuration defining thresholds and notification settings for fraud detection |
| **Config Level** | Hierarchy level of a rule: GLOBAL, CAMPAIGN, or CAMPAIGN_SITE |
| **Threshold** | Maximum allowed click count within a time window before triggering alert |
| **Inheritance** | Mechanism by which child rules adopt parent rule values when not explicitly set |
| **Orphaned Rule** | Rule missing its parent in the hierarchy (e.g., Campaign rule without Global) |
| **Conflict** | Situation where thresholds violate hierarchical constraint (minute > hour > day) |
| **Optimistic Update** | UI update before API confirmation for better perceived performance |
| **Draft** | Automatically saved form data in localStorage for recovery after interruption |
| **Bulk Action** | Operation affecting multiple rules simultaneously (enable/disable) |

### 8.2 Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Yes | Main API endpoint URL | `https://gurkha-staging.accesstrade.co.id` |
| `NEXT_PUBLIC_ISTOOLS_URL` | Yes | ISTools backend URL | `http://st-istools-id.asean-accesstrade.net/istools-id` |
| `COUNTRY_CODE` | Yes | Server-side country code | `ID`, `VN`, `TH` |
| `NODE_ENV` | Yes | Node environment | `development`, `production` |
| `ENV_TYPE` | Yes | Deployment environment | `dev`, `staging`, `prod` |

### 8.3 File Structure Reference

```
src/
├── components/click-flood-detection/
│   ├── ClickFloodDetectionClient.tsx     # Main orchestrator
│   ├── CFDRuleFormModal.tsx              # Create/Edit modal
│   ├── CFDFilterPanel.tsx                # Search & filters
│   ├── ClickFloodDetectionDataTable.tsx  # Main data table
│   ├── CFDDataTable.tsx                  # Enhanced table with inheritance
│   ├── BulkActionsPanel.tsx              # Bulk enable/disable
│   ├── StatusToggle.tsx                  # Single rule toggle
│   ├── InheritanceIndicator.tsx          # Visual inheritance badge
│   ├── ThresholdDisplay.tsx              # Formatted threshold display
│   ├── ViewModeToggle.tsx                # List/Group view switch
│   ├── CFDSearchResultsContainer.tsx     # Search results wrapper
│   └── __tests__/                        # Component unit tests
│
├── hooks/
│   ├── useCFDData.ts                     # Data management hook
│   ├── useCFDRuleForm.ts                 # Form state & validation hook
│   ├── useCFDRulesApi.ts                 # API operations hook
│   └── useCFDRuleSearch.ts               # Search & filter hook
│
├── services/
│   └── CFDService.ts                     # API service layer
│
├── utils/
│   └── cfdInheritance.ts                 # Inheritance calculation utilities
│
├── types/
│   └── cfd.ts                            # TypeScript type definitions
│
└── app/istools/click-flood-detection/
    └── page.tsx                          # Next.js page component
```

### 8.4 API Response Schemas

#### CFDRule Schema

```typescript
{
  "type": "object",
  "required": [
    "id",
    "config_level",
    "threshold_minute",
    "enable_detect_minute",
    "threshold_hour",
    "enable_detect_hour",
    "threshold_day",
    "enable_detect_day",
    "status",
    "email_recipients",
    "created_at",
    "created_by"
  ],
  "properties": {
    "id": { "type": "number" },
    "config_level": { "enum": ["GLOBAL", "CAMPAIGN", "CAMPAIGN_SITE"] },
    "campaign_id": { "type": ["number", "null"] },
    "site_id": { "type": ["array", "null"], "items": { "type": "number" } },
    "threshold_minute": { "type": ["number", "null"], "minimum": 1, "maximum": 1000000 },
    "enable_detect_minute": { "type": "boolean" },
    "threshold_hour": { "type": ["number", "null"], "minimum": 1, "maximum": 10000000 },
    "enable_detect_hour": { "type": "boolean" },
    "threshold_day": { "type": ["number", "null"], "minimum": 1, "maximum": 50000000 },
    "enable_detect_day": { "type": "boolean" },
    "status": { "type": "boolean" },
    "email_recipients": { "type": "array", "items": { "type": "string", "format": "email" } },
    "created_at": { "type": "string", "format": "date-time" },
    "created_by": { "type": "string", "format": "email" }
  }
}
```

### 8.5 Contributing to Documentation

To update this documentation:

1. **Minor Updates** (typos, clarifications):
   - Edit directly in `/CLICK_FLOOD_DETECTION_TECHNICAL_DOCUMENTATION.md`
   - Submit pull request with clear description

2. **Major Updates** (new features, API changes):
   - Create feature branch
   - Update relevant sections
   - Update version number
   - Add entry to Version History
   - Get approval from tech lead

3. **Documentation Standards:**
   - Use Markdown formatting
   - Include code examples for all features
   - Provide both success and failure scenarios
   - Keep language clear and concise
   - Update Table of Contents

### 8.6 License & Copyright

```
Copyright © 2025 AccessTrade. All rights reserved.

This documentation is proprietary and confidential.
Unauthorized copying, distribution, or use is prohibited.
```

---

**Document End**

*Last updated: October 12, 2025*
*Next review date: January 12, 2026*
