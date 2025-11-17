# Mock API Quick Guide

**Mock API Usage Guide with Apidog Integration**

## 🚀 Quick Start

### 1. Environment Configuration

```bash
# .env.local
NEXT_PUBLIC_MOCK_API_URL=https://mock.apidog.com/m1/1087940-1086149-914196
NEXT_PUBLIC_MOCK_DELAY=1000
NEXT_PUBLIC_MOCK_ERROR_RATE=10
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns,/api/users
```

### 2. Immediate Usage

```typescript
import { getApiService } from '@/lib/api-instance';

const apiService = getApiService();

// Smart Auto-switching (Recommended)
const campaigns = await apiService.getWithOverride<Campaign[]>('/api/campaigns');

// Direct Mock
const users = await apiService.getMock<User[]>('/api/users');

// Mock with delay
const data = await apiService.getMockWithDelay<any>('/api/data', { mockDelay: 2000 });
```

## 📖 Detailed Usage

### Mock Methods (ApiService)

```typescript
// Basic methods
apiService.getMock<T>(url, config?)
apiService.postMock<T>(url, data?, config?)
apiService.putMock<T>(url, data?, config?)
apiService.deleteMock<T>(url, config?)

// Enhanced with delay & error simulation
apiService.getMockWithDelay<T>(url, { mockDelay?: number })
apiService.postMockWithDelay<T>(url, data, { mockDelay?: number })
```

### Smart Override Methods (Auto-switch)

```typescript
// Automatically use mock or real API based on config
apiService.getWithOverride<T>(url, config?)
apiService.postWithOverride<T>(url, data?, config?)
apiService.requestWithOverride<T>(config)
```

### React Hooks

```typescript
import { useApi, useSmartApi, useMockApi } from '@/hooks/useApi';

// Smart API (auto-switch)
const { data, loading, error } = useSmartApi<Campaign[]>({
  url: '/api/campaigns'
});

// Mock API (always use mock)
const { data, loading, error } = useMockApi<Campaign[]>({
  url: '/api/campaigns'
}, { mockDelay: 1000 });

// Advanced with options
const { data, loading, error } = useApiWithMock<Campaign[]>({
  url: '/api/campaigns'
}, {
  useMock: true,
  mockDelay: 1500,
  onError: (error) => console.error('API Error:', error)
});
```

## ⚙️ Detailed Configuration

### Environment Variables

| Variable | Description | Default | Example |
|----------|-------------|---------|----------|
| `NEXT_PUBLIC_MOCK_API_URL` | Apidog mock URL | - | `https://mock.apidog.com/m1/123456` |
| `NEXT_PUBLIC_MOCK_DELAY` | Network delay simulation (ms) | `0` | `1000` |
| `NEXT_PUBLIC_MOCK_ERROR_RATE` | Error simulation rate (%) | `0` | `10` |
| `NEXT_PUBLIC_MOCK_ENDPOINTS` | List of endpoints to mock | `[]` | `/api/campaigns,/api/users` |

### Per-Endpoint Control

```bash
# Mock only specific endpoints
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns,/api/users,/api/reports

# Mock all endpoints (leave empty)
NEXT_PUBLIC_MOCK_ENDPOINTS=

# Use wildcard patterns
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns/*,/api/users/*
```

## 🛠️ Mock Utils (Advanced)

```typescript
import {
  shouldUseMock,
  applyMockDelay,
  shouldSimulateError,
  isMockEnabled
} from '@/utils/mock.utils';

// Check if endpoint should use mock
if (shouldUseMock('/api/campaigns')) {
  // Mock logic
}

// Apply delay manually
await applyMockDelay(2000);

// Check error simulation
if (shouldSimulateError()) {
  // Throw error
}

// Check if mock is enabled
if (isMockEnabled()) {
  // Use mock
}
```

## 🔧 Error Simulation

```typescript
// Set 10% error rate
NEXT_PUBLIC_MOCK_ERROR_RATE=10

// Or set in code
const errorRate = 15; // 15% chance of error
if (Math.random() * 100 < errorRate) {
  // Simulate error
}
```

## ✅ Best Practices

### 1. Use Smart Override Methods
```typescript
// ✅ Good - Auto-switch
const data = await apiService.getWithOverride<Campaign[]>('/api/campaigns');

// ❌ Avoid - Hard-coded mock
const data = await apiService.getMock<Campaign[]>('/api/campaigns');
```

### 2. Per-Endpoint Configuration
```typescript
// ✅ Good - Mock only necessary endpoints
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns,/api/users
```

### 3. React Components
```typescript
// ✅ Good - Use hooks
const { data, loading, error } = useSmartApi<Campaign[]>({
  url: '/api/campaigns',
  immediate: true
});
```

### 4. Error Handling
```typescript
try {
  const data = await apiService.getWithOverride<Campaign[]>('/api/campaigns');
} catch (error) {
  // Handle both real and mock errors
  console.error('API Error:', error.message);
}
```

## 🚨 Important Notes

- **Production Safety**: Mock is automatically disabled in production
- **Type Safety**: Full TypeScript support
- **Zero Breaking Changes**: Current code is not affected
- **Apidog Ready**: Fully compatible with Apidog mock APIs

## 🆘 Troubleshooting

### Common Issues

1. **Mock not working**
   ```bash
   # Check environment variable
   echo $NEXT_PUBLIC_MOCK_API_URL
   ```

2. **Endpoint not being mocked**
   ```bash
   # Check mock endpoints list
   NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns
   ```

3. **Mock delay not working**
   ```typescript
   // Set in config
   { mockDelay: 2000 }
   ```

### Debug Tips

```typescript
import { isMockEnabled, getMockEndpointsList } from '@/utils/mock.utils';

console.log('Mock enabled:', isMockEnabled());
console.log('Mock endpoints:', getMockEndpointsList());
```

## 📞 Support

If you encounter issues:
1. Check environment configuration
2. Verify Apidog mock URL
3. Check console logs for error messages
4. Contact team for support

---

**Version: 1.0**
**Last Updated: 2025-01-13**