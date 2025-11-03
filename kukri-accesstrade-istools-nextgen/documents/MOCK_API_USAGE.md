# Mock API Methods Usage Guide

## Overview
The ApiService now supports mock API methods that allow you to call a separate mock server for testing and development purposes.

## Configuration

### 1. Environment Variable
Add the following to your `.env.local` file:

```env
NEXT_PUBLIC_MOCK_API_URL=http://localhost:3001/mock
```

### 2. Usage in Code

```typescript
import { apiService } from '@/lib/api-instance';

const response = await apiService.get('/api/users');

const mockResponse = await apiService.getMock('/api/users');
```

## Available Mock Methods

### GET Request
```typescript
const users = await apiService.getMock<User[]>('/users');
```

### POST Request
```typescript
const newUser = await apiService.postMock<User>('/users', {
  name: 'John Doe',
  email: 'john@example.com'
});
```

### PUT Request
```typescript
const updatedUser = await apiService.putMock<User>('/users/123', {
  name: 'Jane Doe'
});
```

### PATCH Request
```typescript
const partialUpdate = await apiService.patchMock<User>('/users/123', {
  status: 'active'
});
```

### DELETE Request
```typescript
await apiService.deleteMock('/users/123');
```

## Features

- **All Standard Features**: Mock methods inherit all ApiService features:
  - Retry logic with exponential backoff
  - Request/response interceptors
  - Caching (for GET requests)
  - Request logging
  - Error handling
  - Correlation ID tracking

- **Error Handling**: If `NEXT_PUBLIC_MOCK_API_URL` is not configured, methods will throw an error:
  ```
  ApiError: Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.
  ```

## Example: Testing with Mock Server

```typescript
// Start your mock server on port 3001
// Then use mock methods in your tests or development

async function fetchMockData() {
  try {
    // Calls http://localhost:3001/mock/api/campaigns
    const campaigns = await apiService.getMock('/api/campaigns');
    console.log('Mock campaigns:', campaigns);
  } catch (error) {
    console.error('Mock API error:', error);
  }
}
```

## Use Cases

1. **Development**: Test frontend without backend dependencies
2. **Integration Testing**: Use mock server for predictable test data
3. **API Exploration**: Prototype new features with mock responses
4. **Offline Development**: Work without network connectivity

## Setting Up a Mock Server

You can use tools like:
- [json-server](https://github.com/typicode/json-server)
- [MSW (Mock Service Worker)](https://mswjs.io/)
- [Mockoon](https://mockoon.com/)
- Custom Express server

Example with json-server:
```bash
npm install -g json-server
json-server --watch db.json --port 3001 --routes routes.json
```
