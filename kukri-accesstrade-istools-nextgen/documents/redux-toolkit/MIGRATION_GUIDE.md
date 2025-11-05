# Redux Toolkit Migration Guide

## Overview

This guide provides step-by-step instructions for migrating existing components from custom hooks and context to Redux Toolkit with RTK Query.

## What Has Changed

### Before Redux
- Custom hooks (`useCFDData`, `useCFDRulesApi`, `useAuth`)
- React Context (`AuthContext`)
- Manual API calls via `ApiService` or service classes
- Manual state management with `useState` and `useEffect`
- Manual optimistic updates and rollback logic

### After Redux
- Redux Toolkit (RTK) for state management
- RTK Query for API operations
- Automatic optimistic updates with built-in rollback
- Centralized state in Redux store
- Type-safe hooks (`useAppDispatch`, `useAppSelector`)
- Automatic cache invalidation and refetching

## Migration Paths

### 1. Migrating CFD Components

#### Before: Using `useCFDData`

```tsx
// OLD CODE
import { useCFDData } from '@/hooks/useCFDData';

function ClickFloodDetectionClient() {
  const {
    data,
    loading,
    error,
    refresh,
    bulkAction,
    toggleSingleStatus,
    isBulkActionInProgress,
    updatingConfigurations,
  } = useCFDData(initialData, viewMode);

  const handleToggle = async (id: number, status: boolean) => {
    await toggleSingleStatus(id, status);
  };

  const handleBulkEnable = async (ids: number[]) => {
    await bulkAction(CFD_ACTION_TYPES.ENABLE, ids);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <CFDDataTable data={data} />;
}
```

#### After: Using Redux RTK Query

```tsx
// NEW CODE
import {
  useGetConfigurationsQuery,
  useToggleSingleStatusMutation,
  useBulkToggleStatusMutation,
} from '@/store/features/cfd/cfdApi';
import { CFD_ACTION_TYPES } from '@/constants/cfd';

function ClickFloodDetectionClient() {
  const {
    data: configurations,
    isLoading: loading,
    error,
    refetch: refresh,
  } = useGetConfigurationsQuery();

  const [toggleStatus, { isLoading: isToggling }] = useToggleSingleStatusMutation();
  const [bulkToggle, { isLoading: isBulkActionInProgress }] = useBulkToggleStatusMutation();

  // Track individual configuration updates via isLoading from mutations
  const updatingConfigurations = new Set<number>();

  const handleToggle = async (id: number, status: boolean) => {
    try {
      await toggleStatus({ configurationId: id, status }).unwrap();
      // UI updates automatically (optimistic)
    } catch (error) {
      // UI automatically reverts on error
      toast.error('Failed to toggle status');
    }
  };

  const handleBulkEnable = async (ids: number[]) => {
    try {
      await bulkToggle({
        configurationIds: ids,
        status: true,
      }).unwrap();
      toast.success(`Enabled ${ids.length} configurations`);
    } catch (error) {
      toast.error('Bulk operation failed');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <CFDDataTable data={configurations} />;
}
```

#### Migration Checklist for CFD
- [ ] Replace `useCFDData` import with RTK Query hooks
- [ ] Update `loading` → `isLoading`
- [ ] Update `refresh` → `refetch`
- [ ] Wrap mutation calls in try-catch with `unwrap()`
- [ ] Remove manual optimistic update logic (now automatic)
- [ ] Update test mocks to use Redux store

### 2. Migrating Auth Components

#### Before: Using `AuthContext`

```tsx
// OLD CODE
import { useAuth } from '@/contexts/AuthContext';

function SignInForm() {
  const { authState, signIn } = useAuth();
  const { loading, error } = authState;

  const handleSubmit = async (credentials: AuthCredentials) => {
    await signIn(credentials);
    router.push('/istools');
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <ErrorMessage error={error} />}
      {/* Form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
```

#### After: Using Redux Auth

```tsx
// NEW CODE
import { useAppSelector } from '@/store/hooks';
import { useSignInMutation } from '@/store/features/auth/authApi';

function SignInForm() {
  const { loading, error } = useAppSelector(state => state.auth);
  const [signIn, { isLoading: isSigningIn }] = useSignInMutation();

  const handleSubmit = async (credentials: AuthCredentials) => {
    try {
      await signIn(credentials).unwrap();
      router.push('/istools');
    } catch (error) {
      // Error automatically stored in Redux state
      console.error('Sign in failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <ErrorMessage error={error} />}
      {/* Form fields */}
      <button type="submit" disabled={isSigningIn || loading}>
        {isSigningIn ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
```

#### Migration Checklist for Auth
- [ ] Replace `useAuth()` with `useAppSelector(state => state.auth)`
- [ ] Replace `signIn` with `useSignInMutation()`
- [ ] Update `authState.isAuthenticated` → `auth.isAuthenticated`
- [ ] Add error handling with try-catch and `unwrap()`
- [ ] Update AuthContext usage to Redux state access
- [ ] Ensure cookies/localStorage sync still works (handled in authSlice)

### 3. Migrating Rank History Components

#### Before: Using custom hook

```tsx
// OLD CODE
import { useRankHistoryData } from '@/hooks/useRankHistoryData';

function RankHistoryTable() {
  const { data, loading, error, search } = useRankHistoryData();

  useEffect(() => {
    search(filters);
  }, [filters]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <Table data={data} />;
}
```

#### After: Using Redux RTK Query

```tsx
// NEW CODE
import { useSearchRankHistoryQuery } from '@/store/features/rankHistory/rankHistoryApi';

function RankHistoryTable() {
  const [filters, setFilters] = useState<PublisherRankSearchRequest>(initialFilters);

  const {
    data,
    isLoading: loading,
    error,
  } = useSearchRankHistoryQuery(filters);

  // Query automatically re-runs when filters change

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <Table data={data?.publishers} />;
}
```

#### Migration Checklist for Rank History
- [ ] Replace custom hooks with `useSearchRankHistoryQuery`
- [ ] Remove manual `useEffect` for fetching (automatic now)
- [ ] Update `loading` → `isLoading`
- [ ] Access nested data properties (e.g., `data.publishers`)
- [ ] Use `useLazySearchRankHistoryQuery` for manual triggers

## Common Patterns

### Pattern 1: Conditional Fetching

```tsx
// Skip query if condition is not met
const { data } = useGetConfigurationsQuery(undefined, {
  skip: !shouldFetch, // Don't run query if shouldFetch is false
});
```

### Pattern 2: Polling for Updates

```tsx
// Automatically refetch every 30 seconds
const { data } = useGetConfigurationsQuery(undefined, {
  pollingInterval: 30000,
});
```

### Pattern 3: Manual Refetch

```tsx
const { data, refetch } = useGetConfigurationsQuery();

// Manually trigger refetch
const handleRefresh = () => {
  refetch();
};
```

### Pattern 4: Cache Invalidation

```tsx
import { useAppDispatch } from '@/store/hooks';
import { cfdApi } from '@/store/features/cfd/cfdApi';

const dispatch = useAppDispatch();

// Invalidate specific tags to force refetch
dispatch(cfdApi.util.invalidateTags(['CFDConfiguration']));
```

### Pattern 5: Optimistic Updates (Automatic)

```tsx
// RTK Query handles optimistic updates automatically
const [updateConfig] = useUpdateConfigurationMutation();

// This will:
// 1. Update UI immediately
// 2. Make API call
// 3. Update with real data or rollback on error
await updateConfig({ id, data }).unwrap();
```

## Breaking Changes

### 1. Hook Return Values

| Old Hook | New Hook | Changes |
|----------|----------|---------|
| `useCFDData` | `useGetConfigurationsQuery` | `loading` → `isLoading`, `refresh` → `refetch` |
| `useAuth` | `useAppSelector(state => state.auth)` | Access via selector instead of hook |
| Custom hooks | RTK Query hooks | Different API structure |

### 2. Mutation Patterns

**Old:**
```tsx
const handleUpdate = async () => {
  await updateRule(id, data);
};
```

**New:**
```tsx
const [updateRule] = useUpdateConfigurationMutation();
const handleUpdate = async () => {
  await updateRule({ id, data }).unwrap();
};
```

### 3. Error Handling

**Old:**
```tsx
// Error stored in hook state
const { error } = useCFDData();
```

**New:**
```tsx
// Error returned from query or caught from mutation
const { error } = useGetConfigurationsQuery();
// OR
try {
  await mutation().unwrap();
} catch (error) {
  // Handle error
}
```

## Testing Migrations

### Before: Testing with Mock Hooks

```tsx
jest.mock('@/hooks/useCFDData');
```

### After: Testing with Redux

```tsx
import { renderWithProviders } from '@/test-utils';
import { setupStore } from '@/store';
import { cfdApi } from '@/store/features/cfd/cfdApi';

test('renders configurations', () => {
  const store = setupStore();

  renderWithProviders(<Component />, { store });

  // Wait for query to complete
  await waitFor(() => {
    expect(screen.getByText('Configuration 1')).toBeInTheDocument();
  });
});
```

## Gradual Migration Strategy

You can migrate incrementally:

1. **Phase 1**: Keep existing hooks, use Redux in new components
2. **Phase 2**: Migrate high-traffic components (CFD, Auth)
3. **Phase 3**: Migrate remaining components
4. **Phase 4**: Remove deprecated hooks and contexts

## Rollback Plan

If issues arise, you can:

1. Keep old hooks alongside Redux (temporary)
2. Use feature flags to toggle between implementations
3. Roll back by removing Redux and restoring old hooks

## Performance Considerations

### Benefits
- **Automatic Deduplication**: Multiple components can call the same query
- **Smart Caching**: Reduces unnecessary API calls
- **Optimistic Updates**: Faster perceived performance
- **Background Refetching**: Fresh data without blocking UI

### Potential Issues
- **Over-fetching**: Use `skip` option to prevent unnecessary queries
- **Stale Data**: Configure appropriate `pollingInterval` or cache times
- **Memory**: Redux DevTools can impact performance in development

## Troubleshooting

### Issue: "Too many requests"
**Solution**: Check for duplicate hooks or missing `skip` conditions

### Issue: "Stale data displayed"
**Solution**: Use `refetch()` or lower cache time with `keepUnusedDataFor`

### Issue: "Type errors with unwrap()"
**Solution**: Ensure proper TypeScript types are defined in API slices

### Issue: "Optimistic updates not working"
**Solution**: Verify `onQueryStarted` logic in mutation definition

## Need Help?

- See `src/store/README.md` for detailed usage examples
- Check Redux Toolkit docs: https://redux-toolkit.js.org/
- Review existing migrations in the codebase
- Ask team members who have completed migrations

## Checklist for Component Migration

- [ ] Identify all custom hooks used
- [ ] Map hooks to equivalent Redux hooks
- [ ] Update imports
- [ ] Update hook call syntax
- [ ] Add error handling with try-catch
- [ ] Update loading states
- [ ] Test component behavior
- [ ] Update tests to use Redux
- [ ] Remove old hook imports
- [ ] Verify optimistic updates work
- [ ] Check for memory leaks
- [ ] Update documentation

## Migration Status

Track your migration progress:

### Components Migrated
- [ ] Click Flood Detection components
- [ ] Authentication components
- [ ] Rank History components
- [ ] Campaign components
- [ ] Publisher components

### Deprecated Files to Remove (After Full Migration)
- [ ] `src/hooks/useCFDData.ts`
- [ ] `src/hooks/useCFDRulesApi.ts`
- [ ] `src/hooks/useCFDConfigurations.ts`
- [ ] `src/contexts/AuthContext.tsx` (keep wrapper for backward compat)
- [ ] Other custom API hooks

---

**Last Updated**: 2025-10-23
**Redux Version**: @reduxjs/toolkit@^2.5.0
**React-Redux Version**: react-redux@^9.2.0
