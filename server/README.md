# MDT Backend API

Mobile Data Terminal Backend API built with Express.js and TypeScript.

## Features

- **Person Management**: CRUD operations for person records
- **BOLO System**: Be On The Lookout alerts with priority levels
- **Search Functionality**: Advanced search across persons and BOLOs
- **RESTful API**: Clean REST endpoints with proper error handling
- **CORS Enabled**: Configured for frontend communication

## API Endpoints

### Persons
- `GET /api/persons` - List all persons
- `GET /api/persons/search?query=...` - Search persons
- `GET /api/persons/:id` - Get person by ID
- `POST /api/persons` - Create new person
- `PUT /api/persons/:id` - Update person
- `DELETE /api/persons/:id` - Delete person

### BOLOs
- `GET /api/bolos` - List all BOLOs
- `GET /api/bolos/search?query=...` - Search BOLOs
- `GET /api/bolos/person/:personId` - Get BOLOs for specific person
- `GET /api/bolos/:id` - Get BOLO by ID
- `POST /api/bolos` - Create new BOLO
- `PUT /api/bolos/:id` - Update BOLO
- `PATCH /api/bolos/:id/toggle` - Toggle BOLO active status
- `DELETE /api/bolos/:id` - Delete BOLO

### Health
- `GET /api/health` - Health check endpoint

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. For development with auto-reload:
   ```bash
   npm run dev
   ```

## Data Models

### Person
```typescript
interface Person {
  id: string;
  name: string;
  dateOfBirth: string;
  notes: string;
  licenses: string[];
  convictions: string[];
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
}
```

### BOLO
```typescript
interface BOLO {
  id: string;
  personId: string;
  personName: string;
  description: string;
  reason: string;
  issuedBy: string;
  issuedDate: string;
  isActive: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  updatedAt: string;
}
```

## Development

The server runs on port 5000 by default. The API is configured to accept requests from the frontend running on localhost:3000.

### Mock Data

The server comes with pre-populated mock data including:
- 5 sample persons with various records
- 2 active BOLOs with different priority levels
- Realistic police data for testing

## Error Handling

All endpoints return consistent JSON responses:
```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string (if error)
}
```

