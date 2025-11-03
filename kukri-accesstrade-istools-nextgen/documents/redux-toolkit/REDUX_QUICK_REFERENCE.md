# Redux Toolkit Quick Reference

## 🎯 Import Cheatsheet

```tsx
// Redux hooks
import { useAppDispatch, useAppSelector } from '@/store/hooks';

// CFD operations
import {
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useBulkToggleStatusMutation,
  useToggleSingleStatusMutation,
} from '@/store/features/cfd/cfdApi';

// Auth operations
import {
  useSignInMutation,
  useSignOutMutation,
  useAuthenticateMutation,
  useSuperSignInMutation,
} from '@/store/features/auth/authApi';

// Auth state actions
import {
  setCredentials,
  clearCredentials,
  restoreAuth,
  setLoading,
  setError,
} from '@/store/features/auth/authSlice';

// Rank History operations
import {
  useSearchRankHistoryQuery,
  useLazySearchRankHistoryQuery,
  useGetRankHistoryByIdQuery,
  useExportRankHistoryMutation,
} from '@/store/features/rankHistory/rankHistoryApi';
```

## 📖 Common Patterns

### Fetch Data
```tsx
const { data, isLoading, error, refetch } = useGetConfigurationsQuery();
```

### Create (Optimistic)
```tsx
const [create] = useCreateConfigurationMutation();
await create(data).unwrap();
```

### Update (Optimistic)
```tsx
const [update] = useUpdateConfigurationMutation();
await update({ id, data }).unwrap();
```

### Bulk Action (Optimistic)
```tsx
const [bulkToggle] = useBulkToggleStatusMutation();
await bulkToggle({ configurationIds: [1,2,3], status: true }).unwrap();
```

### Access Redux State
```tsx
const { isAuthenticated, user } = useAppSelector(state => state.auth);
```

### Dispatch Action
```tsx
const dispatch = useAppDispatch();
dispatch(setCredentials(authResponse));
```

### Conditional Fetch
```tsx
const { data } = useGetConfigurationsQuery(undefined, {
  skip: !shouldFetch
});
```

### Polling
```tsx
const { data } = useGetConfigurationsQuery(undefined, {
  pollingInterval: 30000 // 30 seconds
});
```

### Lazy Query
```tsx
const [trigger, { data, isLoading }] = useLazySearchRankHistoryQuery();
trigger(filters); // Call when ready
```

## 🔄 Return Values

### Query Hook Returns
```tsx
{
  data,           // Query result
  isLoading,      // First fetch loading
  isFetching,     // Any fetch loading
  isSuccess,      // Query succeeded
  isError,        // Query failed
  error,          // Error object
  refetch,        // Manual refetch
}
```

### Mutation Hook Returns
```tsx
const [mutate, result] = useMutation();

// Call mutation
mutate(args);

// Result object
{
  isLoading,      // Mutation in progress
  isSuccess,      // Mutation succeeded
  isError,        // Mutation failed
  error,          // Error object
  reset,          // Reset state
}
```

## 🛠️ Error Handling

### Query Error
```tsx
const { data, error } = useGetConfigurationsQuery();

if (error) {
  console.error('Failed to fetch:', error);
}
```

### Mutation Error
```tsx
const [update] = useUpdateConfigurationMutation();

try {
  await update({ id, data }).unwrap();
  toast.success('Updated!');
} catch (error) {
  toast.error('Failed!');
  console.error(error);
}
```

## 🏷️ Cache Invalidation

### Automatic (via tags)
```tsx
// Already configured in API slices
// Mutations automatically invalidate related queries
```

### Manual
```tsx
import { cfdApi } from '@/store/features/cfd/cfdApi';

const dispatch = useAppDispatch();

// Invalidate all CFD configurations
dispatch(cfdApi.util.invalidateTags(['CFDConfiguration']));

// Invalidate specific configuration
dispatch(cfdApi.util.invalidateTags([{ type: 'CFDConfiguration', id: 123 }]));
```

## 🎨 Component Examples

### Fetch & Display
```tsx
function ConfigList() {
  const { data, isLoading } = useGetConfigurationsQuery();

  if (isLoading) return <Spinner />;

  return (
    <ul>
      {data?.map(config => (
        <li key={config.id}>{config.name}</li>
      ))}
    </ul>
  );
}
```

### Create Form
```tsx
function CreateForm() {
  const [create, { isLoading }] = useCreateConfigurationMutation();

  const handleSubmit = async (formData) => {
    try {
      await create(formData).unwrap();
      toast.success('Created!');
    } catch (err) {
      toast.error('Failed!');
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Toggle Status
```tsx
function StatusToggle({ id, status }) {
  const [toggle] = useToggleSingleStatusMutation();

  const handleToggle = () => {
    toggle({ configurationId: id, status: !status });
    // UI updates immediately
  };

  return <Switch checked={status} onChange={handleToggle} />;
}
```

### Bulk Actions
```tsx
function BulkActions({ selectedIds }) {
  const [bulkEnable, { isLoading }] = useBulkToggleStatusMutation();

  const handleEnable = async () => {
    await bulkEnable({
      configurationIds: selectedIds,
      status: true
    }).unwrap();
  };

  return (
    <button onClick={handleEnable} disabled={isLoading}>
      Enable Selected
    </button>
  );
}
```

### Auth Check
```tsx
function ProtectedContent() {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);

  if (!isAuthenticated) {
    return <SignInPrompt />;
  }

  return <div>Welcome, {user?.email}</div>;
}
```

### Sign In
```tsx
function SignInForm() {
  const [signIn, { isLoading }] = useSignInMutation();

  const handleSubmit = async (credentials) => {
    try {
      await signIn(credentials).unwrap();
      router.push('/dashboard');
    } catch (err) {
      toast.error('Sign in failed');
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

## 🚀 Advanced Patterns

### Prefetch on Hover
```tsx
import { cfdApi } from '@/store/features/cfd/cfdApi';

function NavLink() {
  const dispatch = useAppDispatch();

  const handleMouseEnter = () => {
    dispatch(cfdApi.endpoints.getConfigurations.initiate());
  };

  return <a onMouseEnter={handleMouseEnter}>Configs</a>;
}
```

### Optimistic UI Updates
```tsx
// Automatically handled by RTK Query!
// Just call the mutation and UI updates immediately
const [update] = useUpdateConfigurationMutation();
await update({ id, data }).unwrap();
// If error occurs, UI automatically reverts
```

### Conditional Refetch
```tsx
const { data, refetch } = useGetConfigurationsQuery();

useEffect(() => {
  if (someCondition) {
    refetch();
  }
}, [someCondition, refetch]);
```

## 📊 Query Options

```tsx
useGetConfigurationsQuery(arg, {
  skip: boolean,                 // Skip query
  pollingInterval: number,       // Auto-refetch interval
  refetchOnMountOrArgChange: boolean | number,
  refetchOnFocus: boolean,       // Refetch on window focus
  refetchOnReconnect: boolean,   // Refetch on network reconnect
});
```

## 🎭 Testing

```tsx
import { renderWithProviders } from '@/test-utils';

test('renders data', async () => {
  renderWithProviders(<Component />);

  await waitFor(() => {
    expect(screen.getByText('Data')).toBeInTheDocument();
  });
});
```

## 🐛 Debugging

### Redux DevTools
```tsx
// Already configured in store
// Open Redux DevTools in browser
// See all actions, state, and time-travel debug
```

### Log Query Status
```tsx
const query = useGetConfigurationsQuery();
console.log('Query status:', {
  isLoading: query.isLoading,
  isFetching: query.isFetching,
  isSuccess: query.isSuccess,
  isError: query.isError,
  data: query.data,
});
```

## 💡 Tips & Tricks

1. **Always use `.unwrap()`** for mutations to get proper error handling
2. **Use typed hooks** (`useAppDispatch`, `useAppSelector`) for IntelliSense
3. **Leverage optimistic updates** - they're automatic with RTK Query
4. **Use tags** for automatic cache invalidation
5. **Skip unnecessary queries** with the `skip` option
6. **Prefetch data** on hover or route transitions
7. **Use polling** for real-time-ish updates without WebSockets

## 📚 More Info

- Full guide: `src/store/README.md`
- Migration: `MIGRATION_GUIDE.md`
- Summary: `REDUX_SETUP_SUMMARY.md`
- Official docs: https://redux-toolkit.js.org/

---

**Quick Reference Version**: 1.0
**Last Updated**: 2025-10-23
