import { Person, BOLO } from '../types';
declare class Database {
    private persons;
    private bolos;
    private nextPersonId;
    private nextBOLOId;
    constructor();
    private initializeMockData;
    getAllPersons(): Person[];
    getPersonById(id: string): Person | undefined;
    searchPersons(query: string): Person[];
    createPerson(personData: Omit<Person, 'id' | 'createdAt' | 'updatedAt'>): Person;
    updatePerson(id: string, updates: Partial<Person>): Person | undefined;
    deletePerson(id: string): boolean;
    getAllBOLOs(): BOLO[];
    getBOLOById(id: string): BOLO | undefined;
    getBOLOsForPerson(personId: string): BOLO[];
    searchBOLOs(query: string): BOLO[];
    createBOLO(boloData: Omit<BOLO, 'id' | 'createdAt' | 'updatedAt'>): BOLO;
    updateBOLO(id: string, updates: Partial<BOLO>): BOLO | undefined;
    toggleBOLOActive(id: string): BOLO | undefined;
    deleteBOLO(id: string): boolean;
}
export declare const database: Database;
export {};
//# sourceMappingURL=index.d.ts.map