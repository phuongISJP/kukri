# Redux Store Documentation

## Overview

This application uses **Redux Toolkit (RTK)** with **RTK Query** for state management and API calls. The implementation includes optimistic updates for immediate UI feedback with automatic rollback on errors.

## Architecture

### Store Structure

```
src/store/
├── index.ts                    # Store configuration
├── hooks.ts                    # Typed Redux hooks
├── api/
│   └── baseQuery.ts           # Custom base query wrapping ApiService
└── features/
    ├── cfd/
    │   └── cfdApi.ts          # CFD API slice
    ├── auth/
    │   ├── authSlice.ts       # Auth state slice
    │   └── authApi.ts         # Auth API slice
    └── rankHistory/
        └── rankHistoryApi.ts  # Rank History API slice
```

### Key Features

✅ **Optimistic Updates** - Immediate UI updates with automatic rollback on error
✅ **Hybrid API Layer** - Uses existing ApiService for interceptors, retry logic, and logging
✅ **Type-Safe** - Full TypeScript support throughout
✅ **Automatic Cache Invalidation** - Smart tag-based cache management
✅ **Centralized State** - Single source of truth for application state

## Usage Examples

### 1. CFD (Click Flood Detection) Operations

#### Fetching Configurations

```tsx
import { useGetConfigurationsQuery } from '@/store/features/cfd/cfdApi';

function CFDList() {
  const { data: configurations, isLoading, error, refetch } = useGetConfigurationsQuery();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      {configurations?.map(config => (
        <ConfigurationItem key={config.id} configuration={config} />
      ))}
      <button onClick={() => refetch()}>Refresh</button>
    </div>
  );
}
```

#### Creating a Configuration (with Optimistic Update)

```tsx
import { useCreateConfigurationMutation } from '@/store/features/cfd/cfdApi';
import { toast } from 'sonner';

function CreateConfigurationForm() {
  const [createConfiguration, { isLoading }] = useCreateConfigurationMutation();

  const handleSubmit = async (data: Partial<CFDConfiguration>) => {
    try {
      await createConfiguration(data).unwrap();
      toast.success('Configuration created successfully');
    } catch (error) {
      // Optimistic update automatically rolled back
      toast.error('Failed to create configuration');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
}
```

#### Updating a Configuration (with Optimistic Update)

```tsx
import { useUpdateConfigurationMutation } from '@/store/features/cfd/cfdApi';

function EditConfiguration({ configId }: { configId: number }) {
  const [updateConfiguration, { isLoading }] = useUpdateConfigurationMutation();

  const handleUpdate = async (data: Partial<CFDConfiguration>) => {
    try {
      await updateConfiguration({ id: configId, data }).unwrap();
      toast.success('Configuration updated');
    } catch (error) {
      toast.error('Failed to update configuration');
    }
  };

  return <ConfigurationForm onSubmit={handleUpdate} isLoading={isLoading} />;
}
```

#### Toggle Status (Single or Bulk)

```tsx
import {
  useToggleStatusMutation
} from '@/store/features/cfd/cfdApi';

function ConfigurationStatusToggle({ configId, currentStatus }: Props) {
  const [toggleStatus] = useToggleStatusMutation();

  const handleToggle = async () => {
    try {
      await toggleStatus({
        configurationIds: [configId],
        status: !currentStatus
      }).unwrap();
      // UI updates immediately (optimistic)
    } catch (error) {
      // UI automatically reverts on error
      toast.error('Failed to toggle status');
    }
  };

  return (
    <Switch checked={currentStatus} onCheckedChange={handleToggle} />
  );
}

function BulkActions({ selectedIds }: { selectedIds: number[] }) {
  const [toggleStatus, { isLoading }] = useToggleStatusMutation();

  const handleBulkEnable = async () => {
    try {
      await toggleStatus({
        configurationIds: selectedIds,
        status: true
      }).unwrap();
      toast.success(\`Enabled \${selectedIds.length} configurations\`);
    } catch (error) {
      toast.error('Bulk operation failed');
    }
  };

  return (
    <button onClick={handleBulkEnable} disabled={isLoading}>
      Enable Selected
    </button>
  );
}
```

### 2. Authentication

#### Using Auth State

```tsx
import { useAppSelector } from '@/store/hooks';
import { useSignInMutation, useSignOutMutation } from '@/store/features/auth/authApi';

function AuthComponent() {
  const { isAuthenticated, user, loading } = useAppSelector(state => state.auth);
  const [signIn] = useSignInMutation();
  const [signOut] = useSignOutMutation();

  const handleSignIn = async (credentials: AuthCredentials) => {
    try {
      const result = await signIn(credentials).unwrap();
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut().unwrap();
      // Auth state automatically cleared
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {user?.email}</p>
          <button onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <SignInForm onSubmit={handleSignIn} />
      )}
    </div>
  );
}
```

#### Updating Auth State Directly

```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCredentials, clearCredentials } from '@/store/features/auth/authSlice';

function AuthManager() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(state => state.auth);

  // Set credentials manually
  const setAuthCredentials = (authResponse: AuthResponse) => {
    dispatch(setCredentials(authResponse));
  };

  // Clear credentials manually
  const clearAuth = () => {
    dispatch(clearCredentials());
  };

  return <div>{/* Component JSX */}</div>;
}
```

### 3. Rank History

#### Searching Rank History

```tsx
import { useSearchRankHistoryQuery } from '@/store/features/rankHistory/rankHistoryApi';

function RankHistoryTable({ filters }: { filters: PublisherRankSearchRequest }) {
  const { data, isLoading, error } = useSearchRankHistoryQuery(filters);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <table>
      {data?.publishers.map(publisher => (
        <tr key={publisher.id}>
          <td>{publisher.publisherId}</td>
          <td>{publisher.rank}</td>
          <td>{publisher.month}</td>
        </tr>
      ))}
    </table>
  );
}
```

#### Lazy Query (Manual Trigger)

```tsx
import { useLazySearchRankHistoryQuery } from '@/store/features/rankHistory/rankHistoryApi';

function RankHistorySearch() {
  const [trigger, { data, isLoading }] = useLazySearchRankHistoryQuery();

  const handleSearch = (filters: PublisherRankSearchRequest) => {
    trigger(filters);
  };

  return (
    <div>
      <SearchForm onSubmit={handleSearch} />
      {isLoading && <LoadingSpinner />}
      {data && <ResultsTable data={data} />}
    </div>
  );
}
```

#### Export Data

```tsx
import { useExportRankHistoryMutation } from '@/store/features/rankHistory/rankHistoryApi';

function ExportButton({ filters }: { filters: PublisherRankSearchRequest }) {
  const [exportData, { isLoading }] = useExportRankHistoryMutation();

  const handleExport = async () => {
    try {
      const blob = await exportData(filters).unwrap();
      // Handle blob download
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rank-history.csv';
      a.click();
    } catch (error) {
      toast.error('Export failed');
    }
  };

  return (
    <button onClick={handleExport} disabled={isLoading}>
      {isLoading ? 'Exporting...' : 'Export'}
    </button>
  );
}
```

## Advanced Patterns

### Polling for Real-Time Updates

```tsx
import { useGetConfigurationsQuery } from '@/store/features/cfd/cfdApi';

function RealTimeCFDList() {
  const { data } = useGetConfigurationsQuery(undefined, {
    pollingInterval: 30000, // Poll every 30 seconds
  });

  return <ConfigurationList configurations={data} />;
}
```

### Conditional Fetching

```tsx
function ConditionalFetch({ shouldFetch }: { shouldFetch: boolean }) {
  const { data } = useGetConfigurationsQuery(undefined, {
    skip: !shouldFetch, // Skip query if condition is false
  });

  return <div>{data && <ConfigurationList configurations={data} />}</div>;
}
```

### Manual Cache Invalidation

```tsx
import { useAppDispatch } from '@/store/hooks';
import { cfdApi } from '@/store/features/cfd/cfdApi';

function RefreshButton() {
  const dispatch = useAppDispatch();

  const handleRefresh = () => {
    // Invalidate all CFD configurations
    dispatch(cfdApi.util.invalidateTags(['CFDConfiguration']));
  };

  return <button onClick={handleRefresh}>Refresh All</button>;
}
```

### Prefetching Data

```tsx
import { useAppDispatch } from '@/store/hooks';
import { cfdApi } from '@/store/features/cfd/cfdApi';

function NavigationLink() {
  const dispatch = useAppDispatch();

  const handleMouseEnter = () => {
    // Prefetch configurations before navigation
    dispatch(cfdApi.endpoints.getConfigurations.initiate());
  };

  return (
    <a href="/configurations" onMouseEnter={handleMouseEnter}>
      Configurations
    </a>
  );
}
```

## Best Practices

1. **Use Typed Hooks**: Always use `useAppDispatch` and `useAppSelector` instead of the plain React-Redux hooks
2. **Handle Errors**: Always wrap mutation calls in try-catch and provide user feedback
3. **Optimistic Updates**: Leveraged automatically by RTK Query's `onQueryStarted`
4. **Cache Management**: Use tags for automatic invalidation instead of manual refetching
5. **Loading States**: Use `isLoading` and `isFetching` to show appropriate UI feedback
6. **Error Messages**: Extract user-friendly messages from errors for display

## Migration from Hooks

### Before (Custom Hook)

```tsx
const { data, loading, error, refresh } = useCFDData(initialData);
```

### After (Redux)

```tsx
const { data, isLoading: loading, error, refetch: refresh } = useGetConfigurationsQuery();
```

## Testing

```tsx
import { renderWithProviders } from '@/test-utils';
import { cfdApi } from '@/store/features/cfd/cfdApi';

test('fetches configurations', async () => {
  const { store } = renderWithProviders(<CFDList />);

  // Wait for query to complete
  await store.dispatch(cfdApi.endpoints.getConfigurations.initiate()).unwrap();

  // Assert on state or UI
});
```

## Troubleshooting

### Issue: Stale Data

**Solution**: Check cache tags and invalidation logic

### Issue: Too Many Requests

**Solution**: Use `pollingInterval` or `skip` to control fetching

### Issue: Type Errors

**Solution**: Ensure all types are imported from `@/types/*`

### Issue: Optimistic Update Not Working

**Solution**: Check `onQueryStarted` implementation in API slice

## Additional Resources

- [RTK Query Official Docs](https://redux-toolkit.js.org/rtk-query/overview)
- [Redux Toolkit Official Docs](https://redux-toolkit.js.org/)
- [Best Practices](https://redux-toolkit.js.org/usage/usage-guide)
