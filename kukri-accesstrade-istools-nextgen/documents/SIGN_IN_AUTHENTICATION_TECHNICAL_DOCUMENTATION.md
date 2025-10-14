# Sign-In & Authentication - Technical Documentation

## Document Metadata

| Property | Value                                                      |
|----------|------------------------------------------------------------|
| **Document Title** | Sign-In & Authentication Feature - Technical Documentation |
| **Creation Date** | 2025-10-13                                                 |
| **Last Updated** | 2025-10-13                                                 |
| **Document Version** | 1.0.0                                                      |
| **Author** | Tan Nguyen                                                 |
| **Contact** | tannguyen@interspace.vn                                    |
| **Review Status** | Active                                                     |
| **Target Audience** | Developers, System Administrators, Internal Staff          |
| **Application** | AccessTrade ISTools NextGen                                |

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

**Sign-In & Authentication** is the core security and access control system for AccessTrade ISTools NextGen that enables internal staff members to securely authenticate and access the application. The feature provides two authentication methods:

1. **Regular Sign-In**: Traditional credential-based authentication where users enter their User ID and password through a web form
2. **Super Sign-In**: Single Sign-On (SSO) mechanism using encrypted tokens passed via URL parameters, enabling seamless authentication from external systems

The authentication system uses a multi-layered architecture combining client-side state management (React Context), browser storage (localStorage), HTTP cookies, and server-side middleware to provide secure, persistent sessions across page reloads and navigation. All protected routes require authentication, and unauthenticated users are automatically redirected to the sign-in page with a return URL parameter to resume their intended workflow after successful authentication.

### 1.2 Primary Objectives

The Sign-In & Authentication feature aims to:

1. **Provide Secure Access Control**: Protect internal staff tools and sensitive data from unauthorized access through robust credential validation and session management.

2. **Support Multiple Authentication Methods**: Enable both traditional form-based sign-in and modern token-based super sign-in to accommodate different use cases and integration requirements.

3. **Maintain Session Persistence**: Keep users authenticated across page reloads, browser tabs, and navigation throughout the application using synchronized localStorage and cookie storage.

4. **Enable Seamless User Experience**: Automatically redirect users to their intended destination after authentication via return URL tracking, minimizing friction in the authentication workflow.

5. **Ensure Cross-System Compatibility**: Support super sign-in integration with external systems using AES-256 encrypted tokens for secure cross-application authentication.

### 1.3 Business Goals

- **Enhance Security Posture**: Protect sensitive internal tools and publisher/campaign data from unauthorized access while maintaining compliance with security best practices.

- **Improve Staff Productivity**: Enable quick and frictionless authentication with persistent sessions, reducing time spent on repeated sign-ins during work sessions.

- **Support Multi-Application Ecosystem**: Facilitate integration with other AccessTrade systems through super sign-in, creating a unified authentication experience across the platform.

- **Enable Audit and Compliance**: Track authentication events and maintain clear session management for security audits and compliance requirements.

- **Reduce Support Burden**: Provide clear error messages and graceful error handling to minimize authentication-related support tickets.

### 1.4 Target Audience

| Audience | Use Case |
|----------|----------|
| **Internal Staff Members** | Primary users who sign in daily to access ISTools features like Click Flood Detection and Rank History Report |
| **Campaign Managers** | Staff who need authenticated access to manage campaigns and monitor publisher performance |
| **Operations Team** | Internal users requiring secure access to operational tools and reporting features |
| **System Administrators** | Technical staff who monitor authentication logs, manage access, and troubleshoot authentication issues |
| **External System Integrators** | Developers implementing super sign-in from other AccessTrade applications or partner systems |

### 1.5 Integration Points

The Sign-In & Authentication feature integrates with:

- **Next.js Middleware**: Server-side route protection that checks authentication cookies and redirects unauthenticated requests to sign-in page (src/middleware.ts:15-53)
- **AuthContext Provider**: React context providing authentication state and methods to all components throughout the application (src/contexts/AuthContext.tsx:120-299)
- **Backend Authentication API**: RESTful API endpoint for credential validation and session token generation (GET /staff/auth/{id})
- **JWT Service**: Client-side JWT token generation for API request authentication headers (src/services/JwtService.ts)
- **Browser Storage**: Synchronized use of localStorage and cookies for persistent authentication state across tabs and sessions
- **All Protected Routes**: Every feature in /istools/* requires authentication and integrates with this system

---

## 2. Technical Implementation

### 2.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                       Presentation Layer                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Sign-In Page (/sign-in)                                            │
│       │                                                               │
│       ├─────> SignInForm                                            │
│       │         - User ID input                                      │
│       │         - Password input (with show/hide toggle)            │
│       │         - Form validation                                    │
│       │         - Error display                                      │
│       │         - Submit button with loading state                  │
│       │                                                               │
│       └─────> RequireGuest (AuthGuard)                              │
│                 - Redirects if already authenticated                 │
│                 - Prevents authenticated users from seeing login     │
│                                                                       │
│  Super Sign-In Page (/sign-in/super-sign-in)                       │
│       │                                                               │
│       ├─────> SuperSignInPageContent                                │
│       │         - Extracts token from URL (query or hash)           │
│       │         - Decrypts token using AES-256                      │
│       │         - Processes authentication                           │
│       │         - Redirects to return URL                           │
│       │         - Error display with close button                   │
│       │                                                               │
│       └─────> LoadingSpinner                                        │
│                 - Shows during token processing                      │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                      State Management Layer                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  AuthContext (React Context)                                        │
│       ├─────> State (via useReducer)                                │
│       │         - isAuthenticated: boolean                           │
│       │         - user: User | null                                  │
│       │         - accountId: string | null                           │
│       │         - userUid: string | null                             │
│       │         - secretKey: string | null                           │
│       │         - loading: boolean                                   │
│       │         - error: string | null                               │
│       │                                                               │
│       ├─────> Methods                                                │
│       │         - signIn(credentials): Promise<void>                 │
│       │         - signOut(): void                                    │
│       │         - authenticate(id, authorization): Promise<void>     │
│       │         - superSignIn(token): Promise<void>                  │
│       │         - isSignedIn(): boolean                              │
│       │         - generateAuthHeaders(): Promise<Headers>            │
│       │         - refreshAuth(): Promise<void>                       │
│       │                                                               │
│       └─────> Reducer Actions                                        │
│                 - AUTH_START                                          │
│                 - AUTH_SUCCESS                                        │
│                 - AUTH_ERROR                                          │
│                 - AUTH_LOGOUT                                         │
│                 - CLEAR_ERROR                                         │
│                 - SET_LOADING                                         │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                         Service Layer                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  AuthService                                                         │
│       ├─────> signIn(credentials)                                    │
│       │         1. Hash password with MD5                            │
│       │         2. Create authorization hash (SHA-256)               │
│       │         3. Call authenticate()                               │
│       │                                                               │
│       ├─────> authenticate(id, authorization)                        │
│       │         1. Call backend API with credentials                 │
│       │         2. Receive accountId, userUid, secretKey            │
│       │         3. Save to localStorage                              │
│       │         4. Return AuthResponse                               │
│       │                                                               │
│       ├─────> superSignIn(encryptedToken)                           │
│       │         1. URL decode token                                  │
│       │         2. Decrypt with AES-256 (CryptoService)             │
│       │         3. Parse email and authorization hash                │
│       │         4. Clear existing auth (signOut)                     │
│       │         5. Call authenticate()                               │
│       │         6. Save auth data                                    │
│       │                                                               │
│       ├─────> signOut()                                             │
│       │         - Clear all localStorage keys                        │
│       │         - Remove auth tokens                                 │
│       │                                                               │
│       └─────> isSignedIn()                                          │
│                 - Check localStorage for required keys               │
│                                                                       │
│  CryptoService                                                       │
│       └─────> decryptAES256(encryptedToken)                         │
│                 - Uses CryptoJS library                              │
│                 - AES-256 with ZeroPadding                           │
│                 - Validates key/IV lengths                           │
│                                                                       │
│  StringService                                                       │
│       ├─────> hashMd5(value): Promise<string>                       │
│       ├─────> hashSha256(value): Promise<string>                    │
│       └─────> generateUuid(): string                                │
│                                                                       │
│  JwtService                                                          │
│       └─────> generateRequestHeaders(correlationId)                 │
│                 - Creates JWT token for API requests                 │
│                 - Signs with HMAC-SHA256                             │
│                 - Includes timestamp and correlation ID              │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                     Storage Synchronization                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  localStorage (Client-Side)                                         │
│       ├─ accountId                                                   │
│       ├─ userUid                                                     │
│       ├─ secretKey                                                   │
│       ├─ email                                                       │
│       └─ timestampApi                                                │
│         │                                                             │
│         ↓ (Synced via AuthContext reducer)                          │
│  Cookies (HTTP)                                                      │
│       ├─ accountId (7 days expiry)                                  │
│       ├─ userUid (7 days expiry)                                    │
│       └─ secretKey (7 days expiry)                                  │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                         Middleware Layer                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Next.js Middleware (middleware.ts)                                 │
│       │                                                               │
│       ├─────> Route Matching                                        │
│       │         - Checks if route is protected (/istools, /dashboard)│
│       │         - Skips static files and API routes                  │
│       │                                                               │
│       ├─────> Authentication Check                                   │
│       │         - Reads cookies: accountId, userUid, secretKey      │
│       │         - Returns isAuthenticated boolean                    │
│       │                                                               │
│       ├─────> Redirect Logic                                        │
│       │         - Root (/) → /istools                                │
│       │         - Protected + Not Auth → /sign-in?returnUrl={path}  │
│       │         - /sign-in + Authenticated → {returnUrl} or /istools │
│       │                                                               │
│       └─────> Response                                               │
│                 - NextResponse.next() (allow)                        │
│                 - NextResponse.redirect() (redirect)                 │
│                                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                            API Layer                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  GET  /staff/auth/{id}                                              │
│       Headers: Authorization (SHA-256 hash)                         │
│       Returns: { accountId, userUid, secretKey, email? }           │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 Authentication Flow

#### Regular Sign-In Flow

```
1. User navigates to /sign-in
    ↓
2. Middleware checks authentication
    - If authenticated → redirect to returnUrl or /istools
    - If not authenticated → allow access to sign-in page
    ↓
3. User enters credentials
    - User ID (email or username)
    - Password (hidden with toggle visibility)
    ↓
4. Client-side validation
    - Both fields required
    - Submit button disabled if either field empty
    ↓
5. Form submission (SignInForm.handleSubmit)
    ↓
6. AuthContext.signIn(credentials)
    ↓
7. AuthService.signIn(credentials)
    ↓
8. Password hashing
    - MD5 hash of password
    - SHA-256 hash of "id:hashedPassword"
    ↓
9. AuthService.authenticate(id, authorization)
    ↓
10. API Request: GET /staff/auth/{id}
    - Header: Authorization = {authHash}
    ↓
11. Backend validates credentials
    - Checks user exists
    - Validates authorization hash
    - Returns accountId, userUid, secretKey
    ↓
12. AuthService.saveAuthInfo()
    - Save to localStorage (6 keys)
    ↓
13. AuthContext reducer: AUTH_SUCCESS
    - Update React state
    - Set cookies via setCookie() (3 cookies)
    - Sync localStorage → cookies
    ↓
14. Router navigation
    - Read returnUrl from query params
    - router.push(returnUrl || '/istools')
    ↓
15. User lands on intended page
    - Middleware checks cookies
    - Authentication verified
    - Access granted
```

#### Super Sign-In Flow

```
1. External system generates encrypted token
    - Format: AES-256(email:authorizationHash)
    - Uses shared AES key and IV
    ↓
2. External system redirects to super sign-in URL
    - Query: /sign-in/super-sign-in?token={encrypted}&returnUrl={path}
    - OR Hash: /sign-in/super-sign-in#?token={encrypted}&returnUrl={path}
    ↓
3. SuperSignInPage loads
    - Shows loading spinner
    - "Processing authentication..."
    ↓
4. useEffect triggers processSuperSignIn()
    ↓
5. Extract token from URL
    - Try query params first: searchParams.get('token')
    - Fallback to hash: window.location.hash
    ↓
6. Extract returnUrl
    - Try query: searchParams.get('returnUrl') || searchParams.get('redirectUri')
    - Fallback to hash params
    - Default: '/istools'
    ↓
7. Validate token exists
    - If missing → throw error "token is missing"
    ↓
8. AuthContext.superSignIn(token)
    ↓
9. AuthService.superSignIn(encryptedToken)
    ↓
10. URL decode token
     decodeURIComponent(encryptedToken)
    ↓
11. CryptoService.decryptAES256()
    - Parse key/IV from environment variables
    - Validate key length (32 bytes) and IV length (16 bytes)
    - CryptoJS.AES.decrypt() with ZeroPadding
    - Returns decrypted string: "email:authorizationHash"
    ↓
12. Parse decrypted token
    - Split by ':'
    - email = parts[0]
    - authorization = parts[1]
    - Extract first 64 characters (authHash)
    ↓
13. Clear existing authentication
    - AuthService.signOut()
    - Prevents session conflicts
    ↓
14. Authenticate with decrypted credentials
    - AuthService.authenticate(email, authHash, false)
    ↓
15. API Request: GET /staff/auth/{email}
    - Header: Authorization = {authHash}
    ↓
16. Backend validates
    - Returns accountId, userUid, secretKey
    ↓
17. Save authentication data
    - AuthService.saveAuthInfo()
    - localStorage + cookies
    ↓
18. Clear hash from URL
    - window.location.hash = ''
    - Removes token from browser history
    ↓
19. Redirect to returnUrl
    - router.push(returnUrl)
    ↓
20. User lands on intended page
    - Authenticated session established
```

#### Sign-Out Flow

```
1. User clicks "Sign Out" button in sidebar
    ↓
2. AuthContext.signOut()
    ↓
3. Import AuthService dynamically
    - import('@/services/AuthService')
    ↓
4. AuthService.signOut()
    - Remove localStorage.accountId
    - Remove localStorage.userUid
    - Remove localStorage.secretKey
    - Remove localStorage.email
    - Remove localStorage.timestampApi
    - Remove localStorage.theMomentOfGettingApiTimestamp
    ↓
5. Dispatch reducer: AUTH_LOGOUT
    ↓
6. Clear cookies via deleteCookie()
    - Delete accountId cookie
    - Delete userUid cookie
    - Delete secretKey cookie
    ↓
7. Reset AuthContext state
    - isAuthenticated = false
    - user = null
    - accountId = null
    - userUid = null
    - secretKey = null
    - loading = false
    - error = null
    ↓
8. Automatic navigation (via middleware)
    - Next page load detects no auth
    - Middleware redirects to /sign-in
    ↓
9. User lands on sign-in page
    - Clean slate, ready for re-authentication
```

### 2.3 Data Flow

#### Authentication State Synchronization

```
┌─────────────────────────────────────────────────────────────────┐
│                    Initial Page Load                             │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  AuthContext.useEffect() → checkExistingAuth()                  │
│    1. Check if window.localStorage is available                 │
│    2. Read: accountId, userUid, secretKey, email                │
│    3. If all present → dispatch AUTH_SUCCESS                    │
│    4. If any missing → dispatch SET_LOADING(false)              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  authReducer: AUTH_SUCCESS action                               │
│    1. Update React state (isAuthenticated = true)               │
│    2. Call setCookie() for each auth value                      │
│       - document.cookie = "accountId={value};expires=...;path=/│
│       - document.cookie = "userUid={value};expires=...;path=/"  │
│       - document.cookie = "secretKey={value};expires=...;path=/"│
│    3. Sync: localStorage → Cookies (client-side only)           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  Next.js Middleware (server-side on every request)              │
│    1. Read cookies from request                                  │
│    2. checkAuthentication(request)                              │
│       - accountId = request.cookies.get('accountId')            │
│       - userUid = request.cookies.get('userUid')                │
│       - secretKey = request.cookies.get('secretKey')            │
│    3. Return { isAuthenticated: !!(all three exist) }           │
│    4. Protect routes based on isAuthenticated                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  API Request Headers Generation                                  │
│    1. Component calls generateAuthHeaders()                      │
│    2. JwtService.generateRequestHeaders()                        │
│       - Read accountId, userUid, secretKey from localStorage    │
│       - Generate JWT token with timestamp                        │
│       - Sign with HMAC-SHA256 using secretKey                   │
│    3. Return headers:                                            │
│       - Authorization: Bearer {jwt}                              │
│       - X-Accesstrade-User-Type: staff                          │
│       - X-Correlation-Id: {uuid}                                │
└─────────────────────────────────────────────────────────────────┘
```

### 2.4 Component Architecture

#### Main Components

| Component | Responsibility | Location |
|-----------|---------------|----------|
| **SignInPage** | Root sign-in page with Suspense boundary | `src/app/sign-in/page.tsx` |
| **SignInPageContent** | Main sign-in page content with form | `src/app/sign-in/page.tsx:10-59` |
| **SignInForm** | Form with User ID, password inputs, validation, submission | `src/components/auth/SignInForm.tsx` |
| **SuperSignInPage** | Root super sign-in page with Suspense boundary | `src/app/sign-in/super-sign-in/page.tsx` |
| **SuperSignInPageContent** | Token processing, error handling, redirects | `src/app/sign-in/super-sign-in/page.tsx:9-104` |
| **AuthGuard** | Conditional rendering based on auth status | `src/components/auth/AuthGuard.tsx` |
| **RequireGuest** | Wrapper that only shows content to unauthenticated users | `src/components/auth/AuthGuard.tsx:47-53` |
| **RequireAuth** | Wrapper that only shows content to authenticated users | `src/components/auth/AuthGuard.tsx:39-45` |
| **AuthSync** | Component that syncs localStorage to cookies on mount | `src/components/auth/AuthSync.tsx` |

#### Context Providers

| Provider | Purpose | Location |
|----------|---------|----------|
| **AuthProvider** | React Context provider for authentication state and methods | `src/contexts/AuthContext.tsx:120-299` |
| **AuthContext** | React Context object accessed via useAuth() hook | `src/contexts/AuthContext.tsx:114` |

#### Custom Hooks

| Hook | Purpose | Location |
|------|---------|----------|
| **useAuth** | Access authentication context (state + methods) | `src/contexts/AuthContext.tsx:301-307` |

#### Service Layer

**AuthService** (`src/services/AuthService.ts`)

```typescript
class AuthService {
  // Sign in with credentials (hashes password, calls authenticate)
  async signIn(credentials: AuthCredentials): Promise<AuthResponse>

  // Authenticate with id and authorization hash
  async authenticate(id: string, authorization: string, saveInfo?: boolean): Promise<AuthResponse>

  // Super sign-in with encrypted token (decrypts, authenticates)
  async superSignIn(encryptedToken: string): Promise<AuthResponse>

  // Sign out user (clear localStorage)
  signOut(): void

  // Check if user is currently signed in
  isSignedIn(): boolean

  // Get current authentication data from localStorage
  getAuthData(): AuthResponse | null

  // Private: Save auth info to localStorage
  private saveAuthInfo(authResponse: AuthResponse): void

  // Private: Handle authentication errors
  private handleError(error: unknown): AuthError
}
```

**CryptoService** (`src/services/CryptoService.ts`)

```typescript
class CryptoService {
  // Decrypt AES-256 encrypted super sign-in token
  async decryptAES256(encryptedToken: string): Promise<string>
}
```

**StringService** (`src/services/StringService.ts`)

```typescript
class StringService {
  // Hash password with MD5
  async hashMd5(value: string): Promise<string>

  // Hash credentials with SHA-256
  async hashSha256(value: string): Promise<string>

  // Generate UUID for correlation IDs
  generateUuid(): string
}
```

### 2.5 Type System

**Core Types** (`src/types/auth.ts`)

```typescript
// User credentials for sign-in form
interface AuthCredentials {
  id: string;              // User ID (email or username)
  password: string;        // Plain text password (hashed before sending)
}

// Authentication response from backend API
interface AuthResponse {
  accountId: string;       // Account identifier
  userUid: string;         // User unique identifier
  secretKey: string;       // Secret key for JWT signing
  email?: string;          // User email (optional)
}

// Authentication state managed by AuthContext
interface AuthState {
  isAuthenticated: boolean;      // Whether user is signed in
  user: User | null;             // User object with details
  accountId: string | null;      // Account ID from auth response
  userUid: string | null;        // User UID from auth response
  secretKey: string | null;      // Secret key for API requests
  loading: boolean;              // Loading state during auth operations
  error: string | null;          // Error message if auth fails
}

// User information
interface User {
  accountId: string;             // Account identifier
  userUid: string;               // User unique identifier
  email?: string;                // User email address
  name?: string;                 // User display name (optional)
  permissions?: string[];        // User permissions (optional)
  countryCode?: string;          // User's country (optional)
}

// Super sign-in token structure (after decryption)
interface SuperSignInToken {
  email: string;                 // User email
  authorization: string;         // Authorization hash
  redirectUri?: string;          // Optional redirect URL
}

// Authentication error
interface AuthError {
  message: string;               // Error message
  code?: string;                 // Error code (e.g., 'AUTH_ERROR')
  correlationId?: string;        // Request correlation ID
}

// API request headers generated for authenticated requests
interface ApiRequestHeaders {
  'Authorization': string;                // Bearer JWT token
  'Content-Type': string;                 // application/json
  'X-Accesstrade-User-Type': string;     // staff
  'X-Correlation-Id': string;            // UUID for request tracing
}

// AuthContext type (returned by useAuth hook)
interface AuthContextType {
  authState: AuthState;
  signIn: (credentials: AuthCredentials) => Promise<void>;
  signOut: () => void;
  authenticate: (id: string, authorization: string) => Promise<void>;
  superSignIn: (token: string, redirectUri?: string) => Promise<void>;
  isSignedIn: () => boolean;
  generateAuthHeaders: () => Promise<ApiRequestHeaders>;
  refreshAuth: () => Promise<void>;
}
```

### 2.6 State Management

The authentication feature uses React's **useReducer** hook for state management:

1. **AuthState** (managed by useReducer):
   - `isAuthenticated: boolean` - Whether user is currently signed in
   - `user: User | null` - Current user information
   - `accountId: string | null` - Account identifier for API requests
   - `userUid: string | null` - User unique identifier
   - `secretKey: string | null` - Secret key for JWT signing
   - `loading: boolean` - Loading state during authentication operations
   - `error: string | null` - Error message from failed authentication

2. **Reducer Actions**:
   - `AUTH_START` - Begin authentication process (set loading = true, clear error)
   - `AUTH_SUCCESS` - Authentication succeeded (set user data, cookies, loading = false)
   - `AUTH_ERROR` - Authentication failed (set error message, clear user data)
   - `AUTH_LOGOUT` - User signed out (clear all auth data, delete cookies)
   - `CLEAR_ERROR` - Clear error message
   - `SET_LOADING` - Set loading state manually

3. **Storage Synchronization**:
   - **localStorage** (primary storage): Persists auth data across sessions
   - **Cookies** (secondary storage): Synced from localStorage, read by middleware
   - **React State** (in-memory): Fast access for components via useAuth() hook

### 2.7 Key Features Implementation

#### Password Visibility Toggle

```typescript
// SignInForm.tsx
const [showPassword, setShowPassword] = useState(false);

// Toggle button in password input
<button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? <EyeOff /> : <Eye />}
</button>

// Password input type changes based on state
<Input
  type={showPassword ? 'text' : 'password'}
  value={credentials.password}
/>
```

**How it works:**
1. Password input initially has `type="password"` (masked)
2. User clicks eye icon button to toggle visibility
3. State updates to `showPassword = !showPassword`
4. Input type changes to `type="text"` (visible) or `type="password"` (masked)
5. Icon changes from Eye (closed) to EyeOff (open) to indicate current state

#### Return URL Handling

```typescript
// SignInForm.tsx
const getReturnUrl = (): string => {
  // Priority 1: returnUrl prop passed to component
  if (returnUrl) return returnUrl;

  // Priority 2: returnUrl from URL query params
  const urlFromParams = searchParams.get('returnUrl');
  if (urlFromParams) return urlFromParams;

  // Priority 3: Default to dashboard
  return AUTH_ROUTES.dashboard; // '/istools'
};

// After successful sign-in
const destination = getReturnUrl();
router.push(destination);
```

**How it works:**
1. User tries to access protected route without authentication
2. Middleware redirects to `/sign-in?returnUrl=/istools/click-flood-detection`
3. Sign-in form extracts `returnUrl` from query params
4. After successful authentication, user is redirected to original destination
5. If no returnUrl exists, defaults to `/istools` dashboard

#### Cookie and localStorage Synchronization

```typescript
// AuthContext.tsx reducer - AUTH_SUCCESS action
case 'AUTH_SUCCESS':
  // 1. Set cookies (for middleware to read)
  if (typeof window !== 'undefined') {
    setCookie('accountId', action.payload.accountId);
    setCookie('userUid', action.payload.userUid);
    setCookie('secretKey', action.payload.secretKey);
  }

  // 2. Update React state (for components to read)
  return {
    ...state,
    isAuthenticated: true,
    accountId: action.payload.accountId,
    userUid: action.payload.userUid,
    secretKey: action.payload.secretKey,
    user: action.payload.user,
    loading: false,
    error: null,
  };
```

```typescript
// AuthService.ts - saveAuthInfo
private saveAuthInfo(authResponse: AuthResponse): void {
  // Save to localStorage (primary storage)
  localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, authResponse.accountId);
  localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, authResponse.userUid);
  localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, authResponse.secretKey);
  if (authResponse.email) {
    localStorage.setItem(LOCAL_STORAGE_KEYS.email, authResponse.email);
  }
}
```

**How it works:**
1. AuthService saves auth data to **localStorage** first
2. AuthContext reducer (AUTH_SUCCESS) syncs localStorage → **cookies**
3. Middleware reads **cookies** for server-side route protection
4. Components read **AuthContext state** for client-side auth checks
5. Page reload: checkExistingAuth() reads localStorage → updates state → syncs cookies

#### AES-256 Token Decryption (Super Sign-In)

```typescript
// CryptoService.ts
async decryptAES256(encryptedToken: string): Promise<string> {
  const keyString = SUPER_SIGN_IN_CONFIG.aes256Key;  // 32 bytes
  const ivString = SUPER_SIGN_IN_CONFIG.aes256IV;    // 16 bytes

  // Validate key and IV lengths
  if (keyString.length !== 32) {
    throw new Error(`Invalid AES256 key length: ${keyString.length} bytes, expected 32 bytes`);
  }

  if (ivString.length !== 16) {
    throw new Error(`Invalid IV length: ${ivString.length} bytes, expected 16 bytes`);
  }

  // Parse to CryptoJS format
  const keyUtf8 = CryptoJS.enc.Utf8.parse(keyString);
  const ivUtf8 = CryptoJS.enc.Utf8.parse(ivString);

  // Decrypt with AES-256-CBC and ZeroPadding (matches Angular implementation)
  const decrypted = CryptoJS.AES.decrypt(encryptedToken, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.ZeroPadding
  });

  // Convert to UTF-8 string
  const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);

  if (!decryptedString) {
    throw new Error('Decryption resulted in empty string - invalid token or key/IV mismatch');
  }

  return decryptedString;
}
```

**How it works:**
1. External system encrypts token: `AES-256("email:authHash")` using shared key/IV
2. Token passed via URL: `?token=U2FsdGVkX1...` (URL-encoded base64)
3. SuperSignInPage extracts and URL-decodes token
4. CryptoService decrypts with matching key/IV (from environment variables)
5. Decrypted format: `"user@example.com:a1b2c3d4..."`
6. Parse email and authHash, then authenticate normally

---

## 3. API Endpoints

### 3.1 Authenticate Staff User

**Endpoint:** `GET /staff/auth/{id}`

**Description:** Authenticates a staff user by validating their credentials (User ID and authorization hash) and returns session authentication tokens.

**Authentication:** Required (Authorization header with SHA-256 hash of "id:md5(password)")

**Request:**
```http
GET /staff/auth/user@example.com HTTP/1.1
Host: {NEXT_PUBLIC_API_URL}
Authorization: a1b2c3d4e5f6...7890abcdef (SHA-256 hash)
Content-Type: application/json
```

**Path Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `id` | string | **Yes** | User ID (email or username) | `user@example.com` or `staff123` |

**Request Headers:**

| Header | Type | Required | Description |
|--------|------|----------|-------------|
| `Authorization` | string | **Yes** | SHA-256 hash of "id:md5(password)" format |
| `Content-Type` | string | **Yes** | Must be `application/json` |

**Authorization Header Generation:**

```typescript
// Step 1: Hash password with MD5
const hashedPassword = md5(plainPassword);  // e.g., "5f4dcc3b5aa765d61d8327deb882cf99"

// Step 2: Create authorization string
const authString = `${userId}:${hashedPassword}`;  // e.g., "user@example.com:5f4dcc3b..."

// Step 3: Hash with SHA-256
const authorizationHeader = sha256(authString);  // e.g., "a1b2c3d4e5f6..."
```

**Response (Success - 200 OK):**
```json
{
  "accountId": "ACC123456",
  "userUid": "UID789012",
  "secretKey": "sk_live_a1b2c3d4e5f6g7h8i9j0",
  "email": "user@example.com"
}
```

**Response Field Descriptions:**

| Field | Type | Description |
|-------|------|-------------|
| `accountId` | string | Unique account identifier used for API requests |
| `userUid` | string | Unique user identifier for tracking and auditing |
| `secretKey` | string | Secret key used for signing JWT tokens in subsequent API requests |
| `email` | string | User's email address (optional, may be inferred from id parameter) |

**Error Responses:**

| Status Code | Description | Response Body |
|-------------|-------------|---------------|
| 400 | Bad Request - Invalid request format | `{"error": "Invalid request format"}` |
| 401 | Unauthorized - Invalid credentials or authorization hash | `{"error": "Authentication failed"}` |
| 403 | Forbidden - User not authorized as staff | `{"error": "Insufficient permissions"}` |
| 404 | Not Found - User ID does not exist | `{"error": "User not found"}` |
| 500 | Server Error - Internal authentication service error | `{"error": "Internal server error"}` |

**Client-Side Implementation:**

```typescript
// AuthService.ts
async signIn(credentials: AuthCredentials): Promise<AuthResponse> {
  // 1. Hash password
  const hashedPassword = await this.stringService.hashMd5(credentials.password);

  // 2. Create authorization hash
  const authorization = await this.stringService.hashSha256(
    credentials.id + ':' + hashedPassword
  );

  // 3. Call authenticate
  return await this.authenticate(credentials.id, authorization);
}

async authenticate(id: string, authorization: string): Promise<AuthResponse> {
  const response = await fetch(`${currentEnv.apiUrl}/staff/auth/${id}`, {
    method: 'GET',
    headers: {
      'Authorization': authorization,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Authentication failed');
  }

  const authData: AuthResponse = await response.json();
  this.saveAuthInfo(authData);
  return authData;
}
```

**Notes:**
- Password is **never** sent in plain text - always hashed with MD5 first
- Authorization header is a **SHA-256 hash** of "id:md5Password" format
- Response tokens are saved to **localStorage** and synced to **cookies**
- `secretKey` is used to sign JWT tokens for subsequent API requests
- Session persists for **7 days** (cookie expiry) unless user signs out

---

## 4. Usage Guidelines

### 4.1 Accessing the Sign-In Page

1. **Navigate to Sign-In:**
   - Direct URL: `https://{domain}/sign-in`
   - Automatic redirect: Try accessing any protected route (e.g., `/istools`) without authentication
   - Return URL is automatically added: `/sign-in?returnUrl=/istools/click-flood-detection`

2. **Page Elements:**
   - AccessTrade logo at top
   - "Welcome to Istools" heading
   - User ID input field (text)
   - Password input field (password with show/hide toggle)
   - "Sign In" button (disabled until both fields filled)
   - Copyright footer

### 4.2 Regular Sign-In Process

#### Step-by-Step Guide

**Step 1: Enter User ID**
- Click the "User ID" input field
- Enter your staff email address or username
- Example: `user@accesstrade.com` or `staff123`
- Field is **required** - sign-in button remains disabled if empty

**Step 2: Enter Password**
- Click the "Password" input field
- Enter your password (characters are masked by default)
- Optional: Click the eye icon (👁️) to show/hide password
  - Eye icon (closed): Password is visible
  - Eye-off icon (crossed out): Password is hidden
- Field is **required** - sign-in button remains disabled if empty

**Step 3: Submit Form**
- Click the blue **"Sign In"** button
- Button shows "Signing In..." during authentication
- Button is disabled during submission to prevent double-submission

**Step 4: Authentication Processing**
- Password is hashed locally (never sent in plain text)
- Authorization hash is generated
- API request sent to backend
- Response validated and stored

**Step 5: Successful Sign-In**
- You are automatically redirected to:
  - **Return URL** (if you tried to access a protected route)
  - **Dashboard** (`/istools`) (if you navigated directly to sign-in)
- Authentication persists across browser tabs and page reloads
- Session lasts **7 days** unless you sign out

**Success Indicators:**
- Page redirects to dashboard or intended destination
- Sidebar displays navigation menu with "Sign Out" button
- URL no longer contains `/sign-in`
- Browser cookies contain `accountId`, `userUid`, `secretKey`

### 4.3 Super Sign-In Process

#### When to Use Super Sign-In

Super sign-in is used when:
- Authenticating from another AccessTrade application
- Single Sign-On (SSO) integration from partner systems
- Automated testing or integration scripts
- Deep-linking with authentication from external sources

#### Super Sign-In URL Formats

**Query Parameter Format (Recommended):**
```
https://{domain}/sign-in/super-sign-in?token={encryptedToken}&returnUrl={destination}
```

**Hash Fragment Format (Alternative):**
```
https://{domain}/sign-in/super-sign-in#?token={encryptedToken}&returnUrl={destination}
```

#### Step-by-Step Guide

**Step 1: Obtain Encrypted Token**
- External system generates AES-256 encrypted token
- Token format (before encryption): `email:authorizationHash`
- Example: `"user@example.com:a1b2c3d4e5f6..."`
- Encryption: AES-256-CBC with shared key and IV
- Result: URL-encoded base64 string

**Step 2: Construct Super Sign-In URL**
- Base URL: `/sign-in/super-sign-in`
- Add `token` parameter: `?token={encryptedToken}`
- Optional: Add `returnUrl` parameter: `&returnUrl=/istools/click-flood-detection`
- Alternative: Use `redirectUri` instead of `returnUrl`
- URL-encode all parameter values

**Step 3: Navigate to URL**
- User clicks link or is redirected from external system
- Browser navigates to super sign-in URL
- Page shows loading spinner: "Processing authentication..."

**Step 4: Token Processing**
- Token is extracted from URL (query or hash)
- Token is URL-decoded
- Token is decrypted using AES-256 with shared key/IV
- Email and authorization hash are parsed from decrypted string

**Step 5: Authentication**
- Existing authentication session is cleared (if any)
- Standard authentication process runs with decrypted credentials
- API validates authorization hash
- Session tokens are saved to localStorage and cookies

**Step 6: Clean Up and Redirect**
- Hash is cleared from URL (if token was in hash)
- User is redirected to `returnUrl` or default dashboard
- Authenticated session is established

**Success Indicators:**
- Page redirects to intended destination
- URL no longer contains `#` hash or visible token
- User has access to protected routes
- "Sign Out" button appears in sidebar

### 4.4 Sign-Out Process

#### Step-by-Step Guide

**Step 1: Locate Sign-Out Button**
- **Desktop**: Sign-out button is in the sidebar (visible on left side)
- **Mobile**: Tap hamburger menu icon (☰) to open sidebar, then locate sign-out button
- Button text: "Sign Out"
- Button location: Bottom of sidebar navigation menu

**Step 2: Click Sign-Out Button**
- Click or tap the "Sign Out" button
- No confirmation dialog is shown (immediate action)

**Step 3: Session Cleanup**
- All localStorage keys are removed:
  - `accountId`
  - `userUid`
  - `secretKey`
  - `email`
  - `timestampApi`
  - `theMomentOfGettingApiTimestamp`
- All authentication cookies are deleted:
  - `accountId`
  - `userUid`
  - `secretKey`
- React authentication state is reset

**Step 4: Automatic Redirect**
- You are automatically redirected to `/sign-in`
- Any attempt to access protected routes will redirect to sign-in page
- returnUrl parameter is preserved if you try to access specific routes

**Success Indicators:**
- Page redirects to sign-in page
- Sign-in form is displayed
- Sidebar is no longer visible
- Browser console shows no authentication cookies
- localStorage is cleared of auth data

#### Sign-Out from Different Pages

You can sign out from any page in the application:
- Dashboard (`/istools`)
- Click Flood Detection (`/istools/click-flood-detection`)
- Rank History Report (`/istools/rank-history-report`)

The sign-out button is always available in the sidebar regardless of which page you're on.

### 4.5 Handling Authentication Errors

#### Invalid Credentials

**Symptoms:**
- Error message appears below form: "Authentication failed" or similar
- Sign-in button becomes enabled again (no longer shows "Signing In...")
- Form fields remain populated (you don't need to re-type)
- No redirect occurs

**Resolution:**
1. **Double-check User ID:**
   - Verify spelling and formatting
   - Check for extra spaces
   - Confirm it's your staff account email/username

2. **Double-check Password:**
   - Use password visibility toggle (eye icon) to verify what you're typing
   - Check for Caps Lock being on
   - Ensure correct password for this specific account

3. **Try Again:**
   - Correct credentials
   - Click "Sign In" button again

4. **Contact Support:**
   - If credentials are definitely correct but still failing
   - Possible account lock or system issue
   - Email: support@accesstrade.com

#### Network Errors

**Symptoms:**
- Error message: "Network error occurred" or timeout message
- Request takes very long time (>10 seconds)
- Browser shows network error in console

**Resolution:**
1. **Check Internet Connection:**
   - Verify you're connected to internet
   - Try accessing other websites
   - Check Wi-Fi or network settings

2. **Retry:**
   - Wait a few seconds
   - Click "Sign In" button again

3. **Clear Cache and Retry:**
   - Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
   - Try signing in again

4. **Report Issue:**
   - If network is fine but sign-in still fails
   - Contact IT support
   - Provide timestamp of error

#### Session Expired

**Symptoms:**
- You were signed in but got redirected to sign-in page
- Error message may appear: "Session expired" or "Unauthorized"
- Happens after 7 days of inactivity or after signing out elsewhere

**Resolution:**
1. **Sign In Again:**
   - Enter credentials normally
   - If you were trying to access a specific page, use the returnUrl
   - Your work is not lost (application state is separate from auth state)

2. **Prevention:**
   - Sessions last 7 days by default
   - Activity extends session automatically
   - Consider bookmarking specific pages to return directly after re-authentication

### 4.6 Troubleshooting

#### Problem: Sign-In Button Stays Disabled

**Causes:**
- One or both fields are empty
- Form validation is blocking submission

**Resolution:**
```
✓ Check that User ID field has text
✓ Check that Password field has text
✓ Verify no validation errors are displayed
✓ Try clicking in each field and typing at least one character
```

#### Problem: "Already Authenticated" Redirect Loop

**Symptoms:**
- You try to access `/sign-in` but get immediately redirected to `/istools`
- You want to switch accounts but can't access sign-in page

**Resolution:**
```
1. Sign out first:
   ✓ Navigate to /istools (or any authenticated page)
   ✓ Click "Sign Out" button in sidebar
   ✓ You'll be redirected to sign-in page

2. Alternative (clear manually):
   ✓ Open browser DevTools (F12)
   ✓ Go to Application tab → Cookies
   ✓ Delete: accountId, userUid, secretKey
   ✓ Go to Application tab → Local Storage
   ✓ Delete: accountId, userUid, secretKey
   ✓ Refresh page
```

#### Problem: Super Sign-In Shows Error

**Common Errors:**
- "Super sign-in token is missing from both query parameters and URL hash"
- "Failed to decrypt super sign-in token"
- "Super sign-in authentication failed"

**Resolution:**
```
1. Token Missing:
   ✓ Check URL contains ?token= or #?token=
   ✓ Verify token wasn't truncated during copy/paste
   ✓ Contact source system that generated the link

2. Decryption Failed:
   ✓ Token may be corrupted or expired
   ✓ Check with system administrator if AES key/IV changed
   ✓ Verify environment variables are set correctly
   ✓ Try regenerating the token from source system

3. Authentication Failed:
   ✓ Token may be valid but user credentials are invalid
   ✓ User account may be disabled
   ✓ Contact support with timestamp of error
```

---

## 5. Validation Rules & Logic

### 5.1 Client-Side Form Validation

#### User ID Field

| Rule | Validation Logic | Error Handling |
|------|------------------|----------------|
| **Required** | Field cannot be empty | Sign-in button stays disabled |
| **Format** | Any string accepted (email, username, ID) | No format validation |
| **Min Length** | At least 1 character | Button disabled if empty |

**Validation Code:**
```typescript
// SignInForm.tsx
disabled={isSubmitting || !credentials.id || !credentials.password}
```

#### Password Field

| Rule | Validation Logic | Error Handling |
|------|------------------|----------------|
| **Required** | Field cannot be empty | Sign-in button stays disabled |
| **Format** | Any string accepted | No format validation |
| **Min Length** | At least 1 character | Button disabled if empty |
| **Security** | Masked by default (`type="password"`) | Toggle available |

**Validation Code:**
```typescript
// SignInForm.tsx
<Input
  type={showPassword ? 'text' : 'password'}
  required
  value={credentials.password}
  disabled={isSubmitting}
/>
```

#### Submit Button State

| Condition | Button State | Button Text |
|-----------|--------------|-------------|
| Either field empty | `disabled={true}` | "Sign In" |
| Both fields filled, not submitting | `disabled={false}` | "Sign In" |
| Submitting | `disabled={true}` | "Signing In..." |

**Validation Logic:**
```typescript
const isButtonDisabled =
  isSubmitting ||           // Prevent double-submit
  !credentials.id ||        // User ID required
  !credentials.password;    // Password required

<Button
  type="submit"
  disabled={isButtonDisabled}
  loading={isSubmitting}
>
  {isSubmitting ? 'Signing In...' : 'Sign In'}
</Button>
```

### 5.2 API-Side Validation

#### Authorization Header

| Validation | Rule | Error Response |
|------------|------|----------------|
| **Format** | Must be 64-character SHA-256 hex string | 400 Bad Request |
| **Content** | Must be SHA-256 of "id:md5(password)" | 401 Unauthorized |
| **User Exists** | User ID must exist in database | 404 Not Found |
| **Credentials Match** | Authorization hash must match stored hash | 401 Unauthorized |
| **User Active** | User account must not be disabled | 403 Forbidden |

### 5.3 Super Sign-In Token Validation

#### Token Extraction

| Validation | Rule | Error Handling |
|------------|------|----------------|
| **Token Exists** | Token must be in query params or hash | Error: "token is missing from both query parameters and URL hash" |
| **Token Format** | Must be URL-encoded base64 string | Decryption error |

**Validation Code:**
```typescript
// SuperSignInPage
let token: string | null = null;

// Try query params
token = searchParams.get('token');

// Fallback to hash
if (!token && typeof window !== 'undefined') {
  const hash = window.location.hash;
  if (hash) {
    const hashParams = new URLSearchParams(hash.split('?')[1] || '');
    token = hashParams.get('token');
  }
}

// Validate exists
if (!token) {
  throw new Error('Super sign-in token is missing from both query parameters and URL hash');
}
```

#### Token Decryption

| Validation | Rule | Error Handling |
|------------|------|----------------|
| **Key Length** | AES key must be exactly 32 bytes | Error: "Invalid AES256 key length: {x} bytes, expected 32 bytes" |
| **IV Length** | IV must be exactly 16 bytes | Error: "Invalid IV length: {x} bytes, expected 16 bytes" |
| **Decryption Success** | CryptoJS must successfully decrypt | Error: "Decryption resulted in empty string - invalid token or key/IV mismatch" |
| **Format** | Decrypted string must contain ':' separator | Error: "Super sign-in authentication failed" |

**Validation Code:**
```typescript
// CryptoService.ts
if (keyString.length !== 32) {
  throw new Error(`Invalid AES256 key length: ${keyString.length} bytes, expected 32 bytes`);
}

if (ivString.length !== 16) {
  throw new Error(`Invalid IV length: ${ivString.length} bytes, expected 16 bytes`);
}

const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);

if (!decryptedString) {
  throw new Error('Decryption resulted in empty string - invalid token or key/IV mismatch');
}
```

#### Decrypted Token Format

| Validation | Rule | Error Handling |
|------------|------|----------------|
| **Separator** | Must contain ':' character | Error: "Super sign-in authentication failed" |
| **Email** | First part must be non-empty | Error: "Super sign-in authentication failed" |
| **Authorization** | Second part must be non-empty | Error: "Super sign-in authentication failed" |
| **Hash Length** | Authorization must be at least 64 characters | Error: "Super sign-in authentication failed" |

**Validation Code:**
```typescript
// AuthService.ts - superSignIn
const [email, authorization] = decryptedToken.split(':');

if (!email || !authorization) {
  throw new Error(AUTH_ERRORS.SUPER_SIGN_IN_FAILED);
}

const authHash = authorization.substring(0, 64);  // First 64 characters
```

### 5.4 Middleware Authentication Check

| Validation | Rule | Redirect Behavior |
|------------|------|-------------------|
| **Cookies Exist** | All three cookies must exist (accountId, userUid, secretKey) | If missing → redirect to /sign-in |
| **Cookie Values** | Cookies must have non-empty values | If empty → redirect to /sign-in |
| **Protected Route** | Route matches /istools/* or /dashboard/* | Check authentication |
| **Sign-In Page** | If authenticated and accessing /sign-in | Redirect to returnUrl or /istools |

**Validation Code:**
```typescript
// middleware.ts
function checkAuthentication(request: NextRequest): AuthStatus {
  const accountId = request.cookies.get('accountId')?.value;
  const userUid = request.cookies.get('userUid')?.value;
  const secretKey = request.cookies.get('secretKey')?.value;

  return {
    isAuthenticated: !!(accountId && userUid && secretKey),
  };
}

if (isProtectedRoute) {
  const authStatus = checkAuthentication(request);

  if (!authStatus.isAuthenticated) {
    const signInUrl = new URL('/sign-in', request.url);
    signInUrl.searchParams.set('returnUrl', pathname + search);
    return NextResponse.redirect(signInUrl);
  }
}
```

### 5.5 Validation Timing

| Validation Type | When Triggered | Blocking |
|----------------|----------------|----------|
| **Form Field Required** | On input change | Yes - disables submit button |
| **Authorization Hash** | On form submit (backend) | Yes - returns 401 if invalid |
| **Token Exists (Super Sign-In)** | On page load | Yes - shows error page if missing |
| **Token Decryption (Super Sign-In)** | On page load | Yes - shows error page if fails |
| **Middleware Cookie Check** | On every route navigation | Yes - redirects if unauthenticated |
| **Session Persistence Check** | On page load (AuthContext.useEffect) | No - loads from localStorage silently |

---

## 6. Troubleshooting Guide

### 6.1 Common Errors

#### Error: "Authentication failed"

**Root Cause:**
- Incorrect User ID (email/username)
- Incorrect password
- User account disabled or not found
- Backend API is down or unreachable

**Resolution Steps:**

1. **Verify Credentials:**
   ```
   ✓ Check User ID spelling (no extra spaces)
   ✓ Verify password (use eye icon to show password)
   ✓ Check Caps Lock is not on
   ✓ Confirm you're using staff account credentials
   ```

2. **Test Network Connection:**
   ```bash
   # Open browser DevTools (F12) → Network tab
   # Attempt sign-in
   # Look for request to /staff/auth/{id}
   # Check status code:
   #   - 401: Invalid credentials
   #   - 404: User not found
   #   - 500: Server error
   ```

3. **Try Alternative Credentials:**
   ```
   ✓ Try with email format if using username
   ✓ Try with username if using email
   ✓ Verify with colleague if credentials work for them
   ```

4. **Contact Support:**
   ```
   If credentials are definitely correct:
   - Email: support@accesstrade.com
   - Include: User ID, timestamp of error
   - Do NOT include password in support request
   ```

**Prevention:**
- Use password manager to avoid typos
- Test credentials in another AccessTrade system first
- Verify account is active before attempting sign-in

---

#### Error: "Super sign-in token is missing from both query parameters and URL hash"

**Root Cause:**
- Token parameter is not in URL
- URL was truncated or corrupted during copy/paste
- External system failed to generate token

**Resolution Steps:**

1. **Check URL Format:**
   ```
   ✅ Valid:   /sign-in/super-sign-in?token=U2FsdGVkX1...
   ✅ Valid:   /sign-in/super-sign-in#?token=U2FsdGVkX1...
   ❌ Invalid: /sign-in/super-sign-in (no token)
   ❌ Invalid: /sign-in/super-sign-in?tok=... (wrong param name)
   ```

2. **Verify Token Exists:**
   ```javascript
   // Open browser console (F12)
   const params = new URLSearchParams(window.location.search);
   console.log('Token:', params.get('token'));  // Should not be null

   // Or check hash
   const hash = window.location.hash;
   console.log('Hash:', hash);  // Should contain ?token=
   ```

3. **Request New Token:**
   ```
   ✓ Contact system administrator of external application
   ✓ Request fresh super sign-in link
   ✓ Verify link works immediately (tokens may have expiry)
   ```

**Prevention:**
- Always copy entire URL including query parameters
- Use URL shorteners that preserve all parameters
- Test super sign-in links before sharing with users

---

#### Error: "Failed to decrypt super sign-in token"

**Root Cause:**
- Token was encrypted with different AES key/IV
- Token is corrupted or truncated
- Environment variables are not configured correctly
- Token was generated for different environment (staging vs production)

**Resolution Steps:**

1. **Check Environment Configuration:**
   ```bash
   # Verify environment variables are set
   echo $NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY  # Should be 32 characters
   echo $NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV   # Should be 16 characters
   ```

2. **Validate Token Format:**
   ```javascript
   // Open browser console
   const token = new URLSearchParams(window.location.search).get('token');
   console.log('Token length:', token?.length);  // Should be reasonable length
   console.log('Token format:', token);           // Should be base64-like
   ```

3. **Verify Key/IV Match:**
   ```
   ✓ Contact system administrator
   ✓ Verify AES key and IV match between systems
   ✓ Check if key/IV changed recently
   ✓ Ensure both systems use same encryption library
   ```

4. **Test with New Token:**
   ```
   ✓ Request new token from source system
   ✓ Verify it's encrypted with correct key/IV
   ✓ Test immediately (don't wait for expiry)
   ```

**Prevention:**
- Document AES key and IV in secure location
- Use same key/IV across all environments
- Version control encryption configuration
- Test super sign-in after any environment changes

---

### 6.2 API Errors

#### Status 401: Unauthorized

**Symptoms:**
- Sign-in fails with "Authentication failed" message
- Network tab shows 401 response from /staff/auth/{id}
- Form fields remain populated

**Root Cause:**
- Invalid authorization hash (credentials don't match)
- Password hashing algorithm mismatch
- User account credentials changed recently

**Resolution:**

1. **Verify Authorization Header:**
   ```javascript
   // Open browser DevTools → Network tab
   // Find request to /staff/auth/{id}
   // Check Request Headers → Authorization
   // Should be 64-character hex string (SHA-256 hash)
   ```

2. **Test Hash Generation:**
   ```javascript
   // In browser console, test hashing functions
   // (Only do this with dummy credentials for testing)
   const testHash = await crypto.subtle.digest('SHA-256',
     new TextEncoder().encode('testdata'));
   console.log(Array.from(new Uint8Array(testHash))
     .map(b => b.toString(16).padStart(2, '0')).join(''));
   // Should produce 64-character hex string
   ```

3. **Contact System Administrator:**
   ```
   Provide:
   - User ID being used
   - Timestamp of failed attempt
   - Authorization header from Network tab
   - Browser console errors
   ```

---

#### Status 404: Not Found

**Symptoms:**
- Error message: "User not found" or "Authentication failed"
- Network tab shows 404 response

**Root Cause:**
- User ID does not exist in system
- Typo in User ID
- User account was deleted

**Resolution:**

1. **Verify User ID:**
   ```
   ✓ Check spelling of email/username
   ✓ Remove any extra spaces
   ✓ Verify case (some systems are case-sensitive)
   ```

2. **Check Account Existence:**
   ```
   ✓ Ask colleague to verify account exists
   ✓ Try logging in to other AccessTrade systems
   ✓ Contact HR/Admin to verify account status
   ```

3. **Request Account Creation:**
   ```
   If account should exist but doesn't:
   - Contact: admin@accesstrade.com
   - Request new staff account setup
   - Provide: Full name, email, department
   ```

---

### 6.3 UI/UX Issues

#### Issue: Sign-In Button Stays Disabled

**Symptoms:**
- Form fields are filled but button won't activate
- Button appears greyed out
- Clicking does nothing

**Resolution:**

1. **Verify Both Fields:**
   ```
   ✓ User ID field has text (not just whitespace)
   ✓ Password field has text (not just whitespace)
   ✓ Click in each field and press any key
   ```

2. **Check Browser Console:**
   ```javascript
   // Open DevTools (F12) → Console
   // Look for JavaScript errors
   // Common errors:
   // - React state update errors
   // - Form validation errors
   ```

3. **Hard Refresh:**
   ```
   Windows/Linux: Ctrl + Shift + R
   Mac: Cmd + Shift + R

   Then try filling form again
   ```

---

#### Issue: Password Not Showing When Eye Icon Clicked

**Symptoms:**
- Click eye icon but password remains hidden
- Icon changes but input type doesn't change

**Resolution:**

1. **Check Browser Password Managers:**
   ```
   ✓ Disable browser autofill/password manager temporarily
   ✓ Click eye icon again
   ✓ Password should become visible
   ```

2. **Browser Console Check:**
   ```javascript
   // Open console, inspect password input
   const passwordInput = document.querySelector('input[type="password"]');
   console.log('Type:', passwordInput?.type);  // Should toggle between "password" and "text"
   ```

3. **Reload Page:**
   ```
   ✓ Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
   ✓ Fill form again
   ✓ Test eye icon toggle
   ```

---

#### Issue: Stuck on "Signing In..." Loading State

**Symptoms:**
- Button shows "Signing In..." indefinitely
- No error message appears
- Page doesn't redirect

**Diagnostics:**

1. **Check Network Request:**
   ```javascript
   // Open DevTools → Network tab
   // Look for /staff/auth/{id} request
   // Check status:
   // - Pending = Request hanging (timeout)
   // - Failed = Network error
   // - 5xx = Server error
   ```

2. **Check Console for Errors:**
   ```javascript
   // Console should show error if request failed
   // Look for:
   // - CORS errors
   // - Network errors
   // - JavaScript exceptions
   ```

**Resolution:**

1. **Wait and Retry:**
   ```
   ✓ Wait 10-15 seconds
   ✓ If still loading, refresh page (Ctrl+R)
   ✓ Try signing in again
   ```

2. **Check Network:**
   ```
   ✓ Verify internet connection
   ✓ Try accessing other websites
   ✓ Check VPN is connected (if required)
   ```

3. **Report Issue:**
   ```
   If network is fine but issue persists:
   - Email: support@accesstrade.com
   - Include: Timestamp, user ID, browser console screenshot
   ```

---

### 6.4 Session and Cookie Issues

#### Issue: Signed Out Unexpectedly

**Symptoms:**
- You were signed in but suddenly redirected to sign-in page
- Error message: "Session expired" or "Unauthorized"
- Happens in middle of work session

**Root Cause:**
- Cookies expired (7-day limit reached)
- Cookies were manually cleared
- Signed out in another tab
- Browser privacy settings cleared cookies

**Resolution:**

1. **Sign In Again:**
   ```
   ✓ Enter credentials
   ✓ If you were on specific page, returnUrl will redirect you back
   ✓ Your work should be preserved (separate from auth state)
   ```

2. **Check Cookie Expiry:**
   ```javascript
   // Open DevTools → Application → Cookies
   // Check expiry dates of:
   // - accountId
   // - userUid
   // - secretKey
   // All should be 7 days from last sign-in
   ```

3. **Prevent Future Occurrences:**
   ```
   ✓ Don't use browser's "Clear History" during work
   ✓ Bookmark specific pages to return after sign-in
   ✓ Avoid signing out in one tab while working in another
   ```

---

#### Issue: Authentication Not Persisting Across Tabs

**Symptoms:**
- Sign in to Tab A
- Open Tab B with same domain
- Tab B doesn't recognize authentication

**Root Cause:**
- Cookies not being shared between tabs (browser privacy settings)
- Different cookie domains
- localStorage not syncing

**Diagnostics:**

1. **Check Cookies in Both Tabs:**
   ```javascript
   // In each tab, open console
   document.cookie.split(';').forEach(c => console.log(c.trim()));
   // Should show accountId, userUid, secretKey in both tabs
   ```

2. **Check localStorage:**
   ```javascript
   // In each tab
   console.log({
     accountId: localStorage.getItem('accountId'),
     userUid: localStorage.getItem('userUid'),
     secretKey: localStorage.getItem('secretKey')
   });
   // Should match in both tabs
   ```

**Resolution:**

1. **Refresh Tab B:**
   ```
   ✓ Press F5 or Ctrl+R in Tab B
   ✓ Auth should load from localStorage
   ✓ Cookies should sync
   ```

2. **Check Browser Privacy Settings:**
   ```
   Chrome: Settings → Privacy and security → Cookies and other site data
   ✓ Ensure "Allow all cookies" or whitelist your domain

   Firefox: Settings → Privacy & Security → Cookies and Site Data
   ✓ Ensure not set to "Delete cookies and site data when Firefox is closed"
   ```

3. **Use Same Domain:**
   ```
   ✓ Ensure both tabs use same protocol (http/https)
   ✓ Ensure same subdomain (www vs non-www)
   ✓ Ensure same port (if using custom port)
   ```

---

### 6.5 Super Sign-In Specific Issues

#### Issue: Hash Not Cleared from URL After Super Sign-In

**Symptoms:**
- Successfully authenticated via super sign-in
- URL still contains `#?token=...` hash
- Token visible in browser address bar

**Root Cause:**
- window.location.hash clearing failed
- Browser prevented hash manipulation
- JavaScript error during cleanup

**Resolution:**

1. **Manual URL Clean:**
   ```
   ✓ Manually edit URL to remove hash
   ✓ Or navigate to clean URL: /istools
   ✓ Authentication persists regardless of hash
   ```

2. **Check Console:**
   ```javascript
   // Look for errors during hash cleanup
   // Should see: window.location.hash = ''
   ```

3. **Report Bug:**
   ```
   Non-critical but should be fixed:
   - Email: dev-team@accesstrade.com
   - Include: Browser type, version, OS
   ```

**Security Note:** While not ideal, leaving hash in URL after authentication doesn't expose security risk since:
- Token is single-use
- Session is already established with new tokens
- Hash will be cleared on next navigation

---

#### Issue: Return URL Not Working in Super Sign-In

**Symptoms:**
- Specified `returnUrl` parameter in super sign-in URL
- After authentication, redirected to default `/istools` instead
- Intended destination not reached

**Resolution:**

1. **Check Parameter Name:**
   ```
   ✅ Correct: ?returnUrl=/istools/click-flood-detection
   ✅ Also OK: ?redirectUri=/istools/click-flood-detection
   ❌ Wrong:   ?redirect=/istools/click-flood-detection
   ❌ Wrong:   ?return=/istools/click-flood-detection
   ```

2. **Check Parameter Position:**
   ```
   ✅ Correct: ?token=ABC123&returnUrl=/page
   ✅ Also OK: ?returnUrl=/page&token=ABC123
   ❌ Wrong:   #?token=ABC123 (returnUrl in query when token in hash)
   ```

3. **URL Encode Return URL:**
   ```javascript
   // If returnUrl contains special characters
   const returnUrl = '/istools/rank-history-report?campaign=123';
   const encoded = encodeURIComponent(returnUrl);
   // Use: ?token=...&returnUrl={encoded}
   ```

4. **Check Hash vs Query:**
   ```
   If token is in hash, returnUrl should also be in hash:
   ✅ Correct: #?token=ABC&returnUrl=/page
   ❌ Wrong:   ?returnUrl=/page#?token=ABC
   ```

---

### 6.6 Browser Compatibility

#### Supported Browsers

| Browser | Minimum Version | Recommended | Known Issues |
|---------|----------------|-------------|--------------|
| **Chrome** | 90+ | Latest | None |
| **Firefox** | 88+ | Latest | None |
| **Safari** | 14+ | Latest | Password autofill may conflict with show/hide toggle |
| **Edge** | 90+ | Latest | None |

#### Safari-Specific Issues

**Issue:** Password autofill interferes with visibility toggle

**Symptoms:**
- Click eye icon but password remains hidden
- Safari's autofill icon overlaps eye icon

**Resolution:**
```
✓ Disable Safari autofill for this form
✓ Safari → Preferences → AutoFill → Uncheck "User names and passwords"
✓ Or use Chrome/Firefox for better experience
```

---

### 6.7 Getting Help

#### Internal Support Escalation Path

1. **Level 1: Self-Service (This Documentation)**
   - Read this troubleshooting guide
   - Check browser console for errors
   - Try common solutions above
   - Verify credentials with colleague

2. **Level 2: IT Help Desk**
   - Email: support@accesstrade.com
   - Slack: #istools-support
   - Include:
     - User ID attempting to sign in
     - Exact error message (screenshot)
     - Browser type and version
     - Timestamp of error

3. **Level 3: Development Team**
   - Email: dev-team@accesstrade.com
   - Slack: #istools-development
   - Include:
     - All Level 2 information
     - Browser console log (screenshot or copy text)
     - Network tab HAR file export
     - Steps to reproduce issue

4. **Level 4: Emergency (System-Wide Outage)**
   - For: Complete inability to sign in affecting multiple users
   - Contact: CTO or Technical Lead
   - Escalation criteria:
     - Authentication API is down
     - Data breach suspected
     - Security vulnerability discovered

---

## 7. Additional Recommendations

### 7.1 Security Best Practices

#### Password Security

1. **Password Requirements:**
   ```
   Recommended (enforced at account creation):
   ✓ Minimum 8 characters
   ✓ At least one uppercase letter
   ✓ At least one lowercase letter
   ✓ At least one number
   ✓ At least one special character
   ```

2. **Password Storage:**
   ```
   Client-side:
   ✗ NEVER store plain password in localStorage
   ✗ NEVER store plain password in cookies
   ✗ NEVER log password to console
   ✓ Hash immediately before sending to API

   Server-side:
   ✓ Store only salted hash (bcrypt/scrypt)
   ✓ Never log passwords
   ✓ Never transmit passwords over HTTP (only HTTPS)
   ```

3. **Session Token Security:**
   ```
   ✓ secretKey is stored securely in localStorage
   ✓ Cookies use SameSite=Lax to prevent CSRF
   ✓ JWT tokens expire after reasonable time
   ✓ Session cleanup on sign-out
   ```

#### Super Sign-In Security

1. **Token Generation:**
   ```typescript
   // External system should:
   ✓ Generate fresh token for each request
   ✓ Use strong random IV (not reused)
   ✓ Include timestamp in encrypted payload
   ✓ Validate token expiry (1-hour max recommended)
   ```

2. **Token Transmission:**
   ```
   ✓ Always use HTTPS (never HTTP)
   ✓ Use POST body instead of GET query params (when possible)
   ✓ Avoid logging tokens in application logs
   ✓ Clear token from URL after use
   ```

3. **Key Management:**
   ```
   ✓ Store AES key in environment variables (not in code)
   ✓ Use different keys per environment (dev/staging/prod)
   ✓ Rotate keys periodically (every 90 days recommended)
   ✓ Revoke old keys after rotation
   ```

---

### 7.2 Testing Coverage

#### E2E Test Suite

**Test File:** `e2e/tests/authentication.spec.ts`

**Test Categories:**

1. **Sign-In: Page Elements and UI** (5 tests)
   - Display all required page elements
   - Sign-in button disabled when fields empty
   - Enable button when both fields filled
   - Toggle password visibility

2. **Sign-In: Valid Credentials** (2 tests)
   - Successfully sign in with valid credentials
   - Sync authentication to cookies and localStorage

3. **Sign-In: Return URL Handling** (3 tests)
   - Preserve returnUrl parameter
   - Redirect to returnUrl after sign-in
   - Redirect to /istools without returnUrl

4. **Sign-In: Error Handling** (4 tests)
   - Show error with invalid credentials
   - Keep button disabled when email empty
   - Keep button disabled when password empty
   - Not set cookies/localStorage on failure

5. **Sign-In: Already Authenticated** (2 tests)
   - Redirect to /istools when already signed in
   - Redirect to returnUrl when already signed in

6. **Sign-In: Session Persistence** (2 tests)
   - Persist authentication on page reload
   - Persist authentication on navigation

7. **Super Sign-In: Query Parameter** (4 tests)
   - Successfully sign in with valid token
   - Redirect to custom returnUrl
   - Handle redirectUri parameter (alias)
   - Sync authentication to cookies/localStorage

8. **Super Sign-In: Hash Parameter** (3 tests)
   - Successfully sign in with token in hash
   - Redirect to custom returnUrl from hash
   - Clear hash from URL after processing

9. **Super Sign-In: Error Handling** (6 tests)
   - Show error when token missing
   - Not set auth state when token missing
   - Show error with invalid token
   - Not set auth state with invalid token
   - Show error with malformed token
   - Display error UI with close button

10. **Super Sign-In: Session Behavior** (1 test)
    - Clear existing auth when super sign-in starts

11. **Sign-Out: From Authenticated State** (3 tests)
    - Successfully sign out from dashboard
    - Clear cookies on sign-out
    - Clear localStorage on sign-out

12. **Sign-Out: From Different Pages** (2 tests)
    - Sign out from CFD page
    - Sign out from Rank History page

13. **Sign-Out: Post Sign-Out Behavior** (3 tests)
    - Cannot access protected routes after sign-out
    - Can sign in again after sign-out
    - Redirect to protected page when re-signing in with returnUrl

14. **Sign-Out: Button Visibility** (3 tests)
    - Show button in sidebar on desktop
    - Show button in mobile sidebar
    - Not show button on sign-in page

15. **Sign-Out: Error Handling** (2 tests)
    - Handle sign-out gracefully when already signed out
    - Handle sign-out with corrupted localStorage

16. **Sign-Out: Session Cleanup** (1 test)
    - Clear all authentication data on sign-out

17. **Route Protection: Authentication Required** (6 tests)
    - Redirect to sign-in for protected routes
    - Access CFD page when authenticated
    - Persist authentication on page reload
    - Navigate from sidebar menu
    - Handle expired authentication gracefully
    - Maintain returnUrl after sign-in

**Total Tests:** 55 tests

**Test Execution:**
```bash
# Run all authentication tests
npm run test:e2e -- e2e/tests/authentication.spec.ts

# Run specific test group
npm run test:e2e -- -g "Sign-In: Valid Credentials"
npm run test:e2e -- -g "Super Sign-In"
npm run test:e2e -- -g "Sign-Out"
npm run test:e2e -- -g "Route Protection"

# Run in UI mode for debugging
npm run test:e2e:ui
```

#### Unit Test Coverage

**Test Files:**
- `src/components/auth/__tests__/SignInForm.test.tsx`
- `src/components/auth/__tests__/AuthGuard.test.tsx`
- `src/components/auth/__tests__/AuthSync.test.tsx`
- `src/services/__tests__/AuthService.test.ts`
- `src/services/__tests__/CryptoService.test.ts`

```bash
# Run unit tests for authentication
npm test -- src/components/auth
npm test -- src/services/AuthService
npm test -- src/services/CryptoService

# Run with coverage
npm test -- --coverage src/components/auth
```

---

### 7.3 Performance Considerations

#### Client-Side Performance

1. **Password Hashing:**
   ```typescript
   // MD5 and SHA-256 hashing happens on client
   // Typical time: <100ms on modern browsers
   // Impact on UX: Minimal (happens during "Signing In..." state)
   ```

2. **AES Decryption (Super Sign-In):**
   ```typescript
   // CryptoJS decryption on client
   // Typical time: <50ms
   // Impact: Shows loading spinner during processing
   ```

3. **Cookie Synchronization:**
   ```typescript
   // Sync happens on every auth state change
   // Typical time: <10ms
   // Impact: None (runs in background)
   ```

#### Network Performance

1. **Authentication API Call:**
   ```
   Typical response time: 200-500ms
   Factors affecting speed:
   - Network latency
   - API server load
   - Database query performance

   Optimization:
   ✓ Use CDN for static assets
   ✓ Enable HTTP/2
   ✓ Implement API caching (with appropriate TTL)
   ```

2. **Middleware Cookie Check:**
   ```
   Happens on every server-side route navigation
   Typical time: <5ms (reads cookies from request header)
   No API call needed (cookies are already in request)
   ```

---

### 7.4 Monitoring and Alerting

#### Recommended Metrics

1. **Authentication Success Rate:**
   ```javascript
   // Track successful vs failed sign-ins
   const metrics = {
     totalSignInAttempts: 1000,
     successfulSignIns: 980,
     failedSignIns: 20,
     successRate: 98%  // Alert if drops below 95%
   };
   ```

2. **Average Authentication Time:**
   ```javascript
   // Track time from submit to redirect
   const metrics = {
     p50: 450ms,  // Median
     p95: 800ms,  // 95th percentile
     p99: 1200ms  // 99th percentile
     // Alert if p95 exceeds 1000ms
   };
   ```

3. **Session Persistence Rate:**
   ```javascript
   // Track how often users stay logged in vs get signed out
   const metrics = {
     averageSessionDuration: '4.2 days',
     earlySignOuts: 5,  // Users signed out before 7 days
     expiredSessions: 10  // Sessions that hit 7-day limit
   };
   ```

4. **Super Sign-In Metrics:**
   ```javascript
   const metrics = {
     totalSuperSignInAttempts: 100,
     successfulSuperSignIns: 95,
     decryptionFailures: 3,
     tokenMissing: 2,
     successRate: 95%  // Alert if drops below 90%
   };
   ```

#### Alert Configuration

```yaml
alerts:
  - name: Authentication Failure Rate High
    condition: failed_sign_ins / total_sign_ins > 0.10
    severity: warning
    notification: ops-team@accesstrade.com

  - name: Authentication API Down
    condition: authentication_api_response_code == 500 OR timeout
    severity: critical
    notification: dev-team@accesstrade.com, cto@accesstrade.com

  - name: Super Sign-In Decryption Failures
    condition: decryption_failures > 10 in last 1 hour
    severity: warning
    notification: dev-team@accesstrade.com
    note: May indicate AES key mismatch

  - name: Average Auth Time High
    condition: p95_auth_time > 1000ms
    severity: warning
    notification: dev-team@accesstrade.com
```

---

### 7.5 Maintenance Procedures

#### Regular Maintenance Tasks

**Daily:**
- [ ] Review authentication error logs
- [ ] Check authentication API response times
- [ ] Monitor failed sign-in attempts (potential security issue)

**Weekly:**
- [ ] Review session persistence metrics
- [ ] Check super sign-in success rates
- [ ] Audit authentication-related support tickets

**Monthly:**
- [ ] Review and update this documentation
- [ ] Run full E2E authentication test suite
- [ ] Security audit of authentication logs
- [ ] Performance testing with production-like load

**Quarterly:**
- [ ] Rotate AES key and IV for super sign-in
- [ ] Review and update password policies
- [ ] Security penetration testing
- [ ] Update dependencies (CryptoJS, etc.)

#### AES Key Rotation Procedure

```bash
# 1. Generate new AES key and IV
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"  # New key
node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"  # New IV

# 2. Update environment variables in staging
export NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY="new_key_here"
export NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV="new_iv_here"

# 3. Test super sign-in in staging
npm run test:e2e -- -g "Super Sign-In"

# 4. Coordinate with external systems
# - Notify partner systems of key rotation
# - Provide new key/IV securely
# - Set rotation date

# 5. Deploy to production
# - Update production environment variables
# - Deploy new build
# - Monitor super sign-in success rate

# 6. Revoke old keys
# - Remove old key/IV from all systems
# - Document rotation in changelog
```

---

## 8. Appendix

### 8.1 Glossary

| Term | Definition |
|------|------------|
| **Authentication** | The process of verifying a user's identity through credentials (User ID and password) |
| **Authorization Hash** | SHA-256 hash of "id:md5(password)" used as API authentication header |
| **Session** | A period of authenticated access to the application, persisting until sign-out or expiry (7 days) |
| **Super Sign-In** | Single Sign-On (SSO) mechanism using encrypted tokens for cross-system authentication |
| **AES-256** | Advanced Encryption Standard with 256-bit key, used for encrypting super sign-in tokens |
| **JWT (JSON Web Token)** | Token format used for signing API requests with HMAC-SHA256 |
| **localStorage** | Browser storage mechanism for persisting authentication data across sessions |
| **Cookies** | HTTP cookies synced from localStorage, used by middleware for server-side authentication checks |
| **Middleware** | Next.js server-side code that runs before route handlers to check authentication and protect routes |
| **Return URL** | The original destination URL a user tried to access before being redirected to sign-in |
| **Secret Key** | Token received from authentication API used for signing JWT tokens in subsequent requests |
| **Correlation ID** | Unique identifier (UUID) included in API request headers for request tracing and debugging |
| **MD5 Hash** | Cryptographic hash function used for initial password hashing (legacy compatibility) |
| **SHA-256 Hash** | Cryptographic hash function used for authorization header generation |
| **HMAC-SHA256** | Hash-based Message Authentication Code using SHA-256, used for JWT signature |
| **ZeroPadding** | AES padding mode matching Angular implementation for super sign-in decryption |

### 8.2 Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | **Yes** | Base URL for backend authentication API | `https://api.accesstrade.vn` |
| `NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY` | **Yes*** | AES-256 encryption key for super sign-in (32 bytes) | `abcdef1234567890abcdef1234567890` |
| `NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV` | **Yes*** | AES-256 initialization vector for super sign-in (16 bytes) | `1234567890abcdef` |

*Required only if super sign-in feature is used

### 8.3 localStorage Keys

| Key | Type | Description | Example Value |
|-----|------|-------------|---------------|
| `accountId` | string | Account identifier from auth API | `"ACC123456"` |
| `userUid` | string | User unique identifier | `"UID789012"` |
| `secretKey` | string | Secret key for JWT signing | `"sk_live_abc123..."` |
| `email` | string | User email address | `"user@example.com"` |
| `timestampApi` | string | API server timestamp (for JWT) | `"1634567890123"` |
| `theMomentOfGettingApiTimestamp` | string | Client timestamp when API timestamp fetched | `"1634567890456"` |

### 8.4 Cookies

| Cookie Name | Value | Expiry | SameSite | Description |
|-------------|-------|--------|----------|-------------|
| `accountId` | string | 7 days | Lax | Account identifier, synced from localStorage |
| `userUid` | string | 7 days | Lax | User UID, synced from localStorage |
| `secretKey` | string | 7 days | Lax | Secret key, synced from localStorage |

**Cookie Security:**
- `SameSite=Lax`: Prevents CSRF attacks while allowing links from external sites
- `Path=/`: Cookies available to all routes
- `Secure`: Not set (allows HTTP in development, should be HTTPS in production)

### 8.5 File Structure Reference

```
src/
├── app/
│   ├── sign-in/
│   │   ├── page.tsx                       # Regular sign-in page
│   │   └── super-sign-in/
│   │       └── page.tsx                   # Super sign-in page
│   └── istools/                           # Protected routes
│
├── components/auth/
│   ├── SignInForm.tsx                     # Sign-in form component
│   ├── AuthGuard.tsx                      # Authentication guard (RequireAuth, RequireGuest)
│   ├── AuthSync.tsx                       # localStorage → cookie sync component
│   ├── ProtectedRoute.tsx                 # Protected route wrapper
│   └── __tests__/
│       ├── SignInForm.test.tsx
│       ├── AuthGuard.test.tsx
│       ├── AuthSync.test.tsx
│       └── ProtectedRoute.test.tsx
│
├── contexts/
│   └── AuthContext.tsx                    # React Context for auth state/methods
│
├── services/
│   ├── AuthService.ts                     # Authentication service (signIn, signOut, etc.)
│   ├── CryptoService.ts                   # AES-256 decryption for super sign-in
│   ├── StringService.ts                   # Hash functions (MD5, SHA-256)
│   ├── JwtService.ts                      # JWT token generation
│   └── __tests__/
│       ├── AuthService.test.ts
│       └── CryptoService.test.ts
│
├── types/
│   └── auth.ts                            # TypeScript types for authentication
│
├── constants/
│   └── auth.ts                            # Auth constants (routes, errors, config)
│
├── hooks/
│   └── useAuth.ts                         # Custom hook to access AuthContext
│
├── middleware.ts                          # Next.js middleware for route protection
│
└── lib/
    └── environment.ts                     # Environment configuration

e2e/
├── tests/
│   └── authentication.spec.ts             # E2E test suite (55 tests)
├── pages/
│   ├── sign-in.page.ts                    # Page Object Model for sign-in
│   └── super-sign-in.page.ts              # Page Object Model for super sign-in
└── helpers/
    └── auth.helper.ts                     # Authentication test helpers
```

### 8.6 API Request Flow

```
Client-Side Authentication Flow
================================

1. User submits sign-in form
   ↓
2. SignInForm.handleSubmit()
   ↓
3. AuthContext.signIn(credentials)
   ↓
4. AuthService.signIn(credentials)
   ├─> StringService.hashMd5(password)
   └─> StringService.hashSha256(id + ':' + md5Password)
   ↓
5. AuthService.authenticate(id, authHash)
   ↓
6. fetch(${apiUrl}/staff/auth/${id}, {
     headers: { Authorization: authHash }
   })
   ↓
7. Backend validates
   ↓
8. Response: { accountId, userUid, secretKey, email }
   ↓
9. AuthService.saveAuthInfo()
   ├─> localStorage.setItem('accountId', ...)
   ├─> localStorage.setItem('userUid', ...)
   └─> localStorage.setItem('secretKey', ...)
   ↓
10. AuthContext dispatch(AUTH_SUCCESS)
    ├─> Update React state
    └─> setCookie() for each value
    ↓
11. router.push(returnUrl || '/istools')
    ↓
12. Middleware checks cookies
    ├─> If authenticated → allow access
    └─> If not → redirect to /sign-in
```

### 8.7 Super Sign-In Token Format

**Before Encryption:**
```
Format: email:authorizationHash
Example: user@example.com:a1b2c3d4e5f6...7890abcdef
```

**After Encryption (AES-256-CBC with ZeroPadding):**
```
Format: Base64-encoded ciphertext
Example: U2FsdGVkX1+jQ2...kMzQ=
```

**URL Format:**
```
Query: /sign-in/super-sign-in?token=U2FsdGVkX1%2BjQ2...kMzQ%3D&returnUrl=%2Fistools%2Fcfd
Hash:  /sign-in/super-sign-in#?token=U2FsdGVkX1+jQ2...kMzQ=&returnUrl=/istools/cfd
```

### 8.8 Code Examples

#### Example: Programmatic Sign-In

```typescript
import { useAuth } from '@/hooks/useAuth';

const MyComponent = () => {
  const { signIn, authState } = useAuth();

  const handleAutoSignIn = async () => {
    try {
      await signIn({
        id: 'user@example.com',
        password: 'mypassword'
      });

      console.log('Signed in successfully');
      // User is automatically redirected by SignInForm
    } catch (error) {
      console.error('Sign-in failed:', error);
      // Error is also available in authState.error
    }
  };

  return (
    <div>
      {authState.loading && <p>Signing in...</p>}
      {authState.error && <p>Error: {authState.error}</p>}
      <button onClick={handleAutoSignIn}>Auto Sign In</button>
    </div>
  );
};
```

#### Example: Check Authentication Status

```typescript
import { useAuth } from '@/hooks/useAuth';

const MyComponent = () => {
  const { isSignedIn, authState } = useAuth();

  // Method 1: Using function
  if (isSignedIn()) {
    return <div>Welcome, {authState.user?.email}!</div>;
  }

  // Method 2: Using state directly
  if (authState.isAuthenticated) {
    return <div>You are signed in</div>;
  }

  return <div>Please sign in</div>;
};
```

#### Example: Generate Auth Headers for API Requests

```typescript
import { useAuth } from '@/hooks/useAuth';

const MyComponent = () => {
  const { generateAuthHeaders } = useAuth();

  const fetchProtectedData = async () => {
    // Generate auth headers (includes JWT token)
    const headers = await generateAuthHeaders();

    const response = await fetch('/api/protected-endpoint', {
      method: 'GET',
      headers: {
        ...headers,
        // Additional headers if needed
      }
    });

    const data = await response.json();
    return data;
  };

  return (
    <button onClick={fetchProtectedData}>
      Fetch Protected Data
    </button>
  );
};
```

#### Example: Protected Component

```typescript
import { RequireAuth } from '@/components/auth/AuthGuard';

const ProtectedComponent = () => {
  return (
    <RequireAuth fallback={<div>Please sign in to view this content</div>}>
      <div>
        <h1>Protected Content</h1>
        <p>Only authenticated users can see this</p>
      </div>
    </RequireAuth>
  );
};
```

### 8.9 Version History

| Version | Date | Changes | Author     |
|---------|------|---------|------------|
| 1.0.0 | 2025-10-13 | Initial documentation created | Tan Nguyen |

### 8.10 Related Documentation

1. **Next.js Middleware:**
   - Official docs: https://nextjs.org/docs/app/building-your-application/routing/middleware
   - Project implementation: `src/middleware.ts`

2. **Click Flood Detection Feature:**
   - Document: `documents/CLICK_FLOOD_DETECTION_TECHNICAL_DOCUMENTATION.md`
   - Integration: Requires authentication via this system

3. **Rank History Report Feature:**
   - Document: `documents/RANK_HISTORY_REPORT_TECHNICAL_DOCUMENTATION.md`
   - Integration: Requires authentication via this system

4. **JWT Service:**
   - Implementation: `src/services/JwtService.ts`
   - Used for: Generating auth headers for API requests

5. **Environment Configuration:**
   - Document: `CLAUDE.md` (section: Multi-Country Environment System)
   - Integration: API URLs, country-specific settings

### 8.11 Contributing to Documentation

To update this documentation:

1. **Minor Updates** (typos, clarifications):
   - Edit directly in `/documents/SIGN_IN_AUTHENTICATION_TECHNICAL_DOCUMENTATION.md`
   - Submit pull request with clear description
   - Reviewer: Technical Lead

2. **Major Updates** (new features, security changes):
   - Create feature branch: `docs/auth-update-{description}`
   - Update relevant sections
   - Update version number in metadata (increment minor or major version)
   - Add entry to Version History (section 8.9)
   - Get approval from security team and tech lead
   - Merge to main branch

3. **Security-Related Changes:**
   - **Always** have security team review
   - Document any security implications
   - Update security best practices section
   - Notify all stakeholders before deployment

### 8.12 License & Copyright

```
Copyright © 2025 AccessTrade. All rights reserved.

This documentation is proprietary and confidential.
Unauthorized copying, distribution, or use is prohibited.
```

---

**Document End**

*Last updated: 2025-10-13*
*Next review date: 2026-01-13 (3 months from creation)*
*Security review required: Every 90 days (next: 2026-01-11)*
