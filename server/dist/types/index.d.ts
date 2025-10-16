export interface Person {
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
    createdAt: string;
    updatedAt: string;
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
export interface SearchParams {
    query?: string;
    limit?: number;
    offset?: number;
}
//# sourceMappingURL=index.d.ts.map