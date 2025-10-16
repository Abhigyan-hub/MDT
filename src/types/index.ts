export interface Person {
  id: string;
  name: string;
  dateOfBirth: string;
  notes: string;
  licenses: string[];
  convictions: string[];
  profilePicture?: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  make: string;
  model: string;
  year: number;
  color: string;
  owner: string;
  registeredDate: string;
  notes: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  date: string;
  officer: string;
  persons: string[];
  vehicles: string[];
  status: 'open' | 'closed' | 'pending';
}

export interface Warrant {
  id: string;
  person: string;
  description: string;
  issuedDate: string;
  status: 'active' | 'served' | 'expired';
  officer: string;
}

export interface BOLO {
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

export interface CreatePersonRequest {
  name: string;
  dateOfBirth: string;
  notes?: string;
  licenses?: string[];
  convictions?: string[];
  profilePicture?: string;
}

export interface UpdatePersonRequest {
  name?: string;
  dateOfBirth?: string;
  notes?: string;
  licenses?: string[];
  convictions?: string[];
  profilePicture?: string;
}

export interface CreateBOLORequest {
  personId: string;
  description: string;
  reason: string;
  issuedBy: string;
  priority?: 'low' | 'medium' | 'high' | 'critical';
}

export interface UpdateBOLORequest {
  description?: string;
  reason?: string;
  priority?: 'low' | 'medium' | 'high' | 'critical';
  isActive?: boolean;
}

export interface User {
  id: string;
  username: string;
  badge: string;
  rank: string;
  department: string;
}
