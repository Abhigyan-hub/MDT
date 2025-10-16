import { Person, BOLO, CreatePersonRequest, UpdatePersonRequest, CreateBOLORequest, UpdateBOLORequest } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Person API methods
  async getPersons(): Promise<{ success: boolean; data: Person[]; count: number }> {
    return this.request('/persons');
  }

  async getPerson(id: string): Promise<{ success: boolean; data: Person }> {
    return this.request(`/persons/${id}`);
  }

  async searchPersons(query: string, limit = 50, offset = 0): Promise<{ 
    success: boolean; 
    data: Person[]; 
    count: number; 
    total: number; 
    limit: number; 
    offset: number 
  }> {
    return this.request(`/persons/search?query=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
  }

  async createPerson(personData: CreatePersonRequest): Promise<{ success: boolean; data: Person; message: string }> {
    return this.request('/persons', {
      method: 'POST',
      body: JSON.stringify(personData),
    });
  }

  async updatePerson(id: string, updates: UpdatePersonRequest): Promise<{ success: boolean; data: Person; message: string }> {
    return this.request(`/persons/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deletePerson(id: string): Promise<{ success: boolean; message: string }> {
    return this.request(`/persons/${id}`, {
      method: 'DELETE',
    });
  }

  // BOLO API methods
  async getBOLOs(): Promise<{ success: boolean; data: BOLO[]; count: number }> {
    return this.request('/bolos');
  }

  async getBOLO(id: string): Promise<{ success: boolean; data: BOLO }> {
    return this.request(`/bolos/${id}`);
  }

  async getBOLOsForPerson(personId: string): Promise<{ 
    success: boolean; 
    data: BOLO[]; 
    count: number; 
    person: { id: string; name: string } 
  }> {
    return this.request(`/bolos/person/${personId}`);
  }

  async searchBOLOs(query: string, limit = 50, offset = 0): Promise<{ 
    success: boolean; 
    data: BOLO[]; 
    count: number; 
    total: number; 
    limit: number; 
    offset: number 
  }> {
    return this.request(`/bolos/search?query=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
  }

  async createBOLO(boloData: CreateBOLORequest): Promise<{ success: boolean; data: BOLO; message: string }> {
    return this.request('/bolos', {
      method: 'POST',
      body: JSON.stringify(boloData),
    });
  }

  async updateBOLO(id: string, updates: UpdateBOLORequest): Promise<{ success: boolean; data: BOLO; message: string }> {
    return this.request(`/bolos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async toggleBOLOActive(id: string): Promise<{ success: boolean; data: BOLO; message: string }> {
    return this.request(`/bolos/${id}/toggle`, {
      method: 'PATCH',
    });
  }

  async deleteBOLO(id: string): Promise<{ success: boolean; message: string }> {
    return this.request(`/bolos/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck(): Promise<{ success: boolean; message: string; timestamp: string; version: string }> {
    return this.request('/health');
  }
}

export const apiService = new ApiService();

