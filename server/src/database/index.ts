import { Person, BOLO } from '../types';

// In-memory database
class Database {
  private persons: Map<string, Person> = new Map();
  private bolos: Map<string, BOLO> = new Map();
  private nextPersonId = 1;
  private nextBOLOId = 1;

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Add mock persons
    const mockPersons: Omit<Person, 'id' | 'createdAt' | 'updatedAt'>[] = [
      {
        name: 'Rahul Yadav',
        dateOfBirth: '1985-03-15',
        notes: 'Known associate of criminal organizations. Previous arrests for theft and assault.',
        licenses: ['Driver License', 'Concealed Carry Permit'],
        convictions: ['Theft (2019)', 'Assault (2021)'],
        profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=RY'
      },
      {
        name: 'Tony Yadav',
        dateOfBirth: '1990-07-22',
        notes: 'Clean record. Works as a nurse at City General Hospital.',
        licenses: ['Driver License', 'Nursing License'],
        convictions: [],
        profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=TY'
      },
      {
        name: 'Doll Pandey',
        dateOfBirth: '1978-11-08',
        notes: 'Multiple traffic violations. Suspended license.',
        licenses: [],
        convictions: ['DUI (2020)', 'Reckless Driving (2021)', 'Driving on Suspended License (2022)'],
        profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=DP'
      },
      {
        name: 'Bhawarsingh Shekhawat',
        dateOfBirth: '1992-05-12',
        notes: 'Suspected of organized crime activities. Under surveillance.',
        licenses: ['Driver License'],
        convictions: ['Fraud (2020)'],
        profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=BS'
      },
      {
        name: 'Jaivik Bondre',
        dateOfBirth: '1988-09-30',
        notes: 'Former police officer. Clean record since retirement.',
        licenses: ['Driver License', 'Retired Police ID'],
        convictions: [],
        profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=JB'
      }
    ];

    mockPersons.forEach(person => {
      const now = new Date().toISOString();
      const personWithId: Person = {
        ...person,
        id: this.nextPersonId.toString(),
        createdAt: now,
        updatedAt: now
      };
      this.persons.set(personWithId.id, personWithId);
      this.nextPersonId++;
    });

    // Add mock BOLOs
    const mockBOLOs: Omit<BOLO, 'id' | 'createdAt' | 'updatedAt'>[] = [
      {
        personId: '1',
        personName: 'Rahul Yadav',
        description: 'Wanted for questioning in connection with recent burglary spree',
        reason: 'Suspect in multiple residential burglaries',
        issuedBy: 'Detective Johnson',
        issuedDate: new Date().toISOString(),
        isActive: true,
        priority: 'high'
      },
      {
        personId: '4',
        personName: 'Bhawarsingh Shekhawat',
        description: 'Approach with caution - armed and dangerous',
        reason: 'Suspected of armed robbery',
        issuedBy: 'Sergeant Martinez',
        issuedDate: new Date().toISOString(),
        isActive: true,
        priority: 'critical'
      }
    ];

    mockBOLOs.forEach(bolo => {
      const now = new Date().toISOString();
      const boloWithId: BOLO = {
        ...bolo,
        id: this.nextBOLOId.toString(),
        createdAt: now,
        updatedAt: now
      };
      this.bolos.set(boloWithId.id, boloWithId);
      this.nextBOLOId++;
    });
  }

  // Person methods
  getAllPersons(): Person[] {
    return Array.from(this.persons.values());
  }

  getPersonById(id: string): Person | undefined {
    return this.persons.get(id);
  }

  searchPersons(query: string): Person[] {
    const searchTerm = query.toLowerCase();
    return Array.from(this.persons.values()).filter(person =>
      person.name.toLowerCase().includes(searchTerm) ||
      person.notes.toLowerCase().includes(searchTerm) ||
      person.licenses.some(license => license.toLowerCase().includes(searchTerm)) ||
      person.convictions.some(conviction => conviction.toLowerCase().includes(searchTerm))
    );
  }

  createPerson(personData: Omit<Person, 'id' | 'createdAt' | 'updatedAt'>): Person {
    const now = new Date().toISOString();
    const person: Person = {
      ...personData,
      id: this.nextPersonId.toString(),
      createdAt: now,
      updatedAt: now
    };
    this.persons.set(person.id, person);
    this.nextPersonId++;
    return person;
  }

  updatePerson(id: string, updates: Partial<Person>): Person | undefined {
    const existing = this.persons.get(id);
    if (!existing) return undefined;

    const updated: Person = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString()
    };
    this.persons.set(id, updated);
    return updated;
  }

  deletePerson(id: string): boolean {
    return this.persons.delete(id);
  }

  // BOLO methods
  getAllBOLOs(): BOLO[] {
    return Array.from(this.bolos.values());
  }

  getBOLOById(id: string): BOLO | undefined {
    return this.bolos.get(id);
  }

  getBOLOsForPerson(personId: string): BOLO[] {
    return Array.from(this.bolos.values()).filter(bolo => bolo.personId === personId);
  }

  searchBOLOs(query: string): BOLO[] {
    const searchTerm = query.toLowerCase();
    return Array.from(this.bolos.values()).filter(bolo =>
      bolo.personName.toLowerCase().includes(searchTerm) ||
      bolo.description.toLowerCase().includes(searchTerm) ||
      bolo.reason.toLowerCase().includes(searchTerm) ||
      bolo.issuedBy.toLowerCase().includes(searchTerm)
    );
  }

  createBOLO(boloData: Omit<BOLO, 'id' | 'createdAt' | 'updatedAt'>): BOLO {
    const now = new Date().toISOString();
    const bolo: BOLO = {
      ...boloData,
      id: this.nextBOLOId.toString(),
      createdAt: now,
      updatedAt: now
    };
    this.bolos.set(bolo.id, bolo);
    this.nextBOLOId++;
    return bolo;
  }

  updateBOLO(id: string, updates: Partial<BOLO>): BOLO | undefined {
    const existing = this.bolos.get(id);
    if (!existing) return undefined;

    const updated: BOLO = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString()
    };
    this.bolos.set(id, updated);
    return updated;
  }

  toggleBOLOActive(id: string): BOLO | undefined {
    const bolo = this.bolos.get(id);
    if (!bolo) return undefined;

    return this.updateBOLO(id, { isActive: !bolo.isActive });
  }

  deleteBOLO(id: string): boolean {
    return this.bolos.delete(id);
  }
}

export const database = new Database();
