"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.database = void 0;
// In-memory database
class Database {
    constructor() {
        this.persons = new Map();
        this.bolos = new Map();
        this.nextPersonId = 1;
        this.nextBOLOId = 1;
        this.initializeMockData();
    }
    initializeMockData() {
        // Add mock persons
        const mockPersons = [
            {
                name: 'John Doe',
                dateOfBirth: '1985-03-15',
                notes: 'Known associate of criminal organizations. Previous arrests for theft and assault.',
                licenses: ['Driver License', 'Concealed Carry Permit'],
                convictions: ['Theft (2019)', 'Assault (2021)'],
                profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=JD'
            },
            {
                name: 'Jane Smith',
                dateOfBirth: '1990-07-22',
                notes: 'Clean record. Works as a nurse at City General Hospital.',
                licenses: ['Driver License', 'Nursing License'],
                convictions: [],
                profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=JS'
            },
            {
                name: 'Mike Johnson',
                dateOfBirth: '1978-11-08',
                notes: 'Multiple traffic violations. Suspended license.',
                licenses: [],
                convictions: ['DUI (2020)', 'Reckless Driving (2021)', 'Driving on Suspended License (2022)'],
                profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=MJ'
            },
            {
                name: 'Sarah Wilson',
                dateOfBirth: '1992-05-12',
                notes: 'Suspected of organized crime activities. Under surveillance.',
                licenses: ['Driver License'],
                convictions: ['Fraud (2020)'],
                profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=SW'
            },
            {
                name: 'Robert Brown',
                dateOfBirth: '1988-09-30',
                notes: 'Former police officer. Clean record since retirement.',
                licenses: ['Driver License', 'Retired Police ID'],
                convictions: [],
                profilePicture: 'https://via.placeholder.com/100x100/FFD700/001233?text=RB'
            }
        ];
        mockPersons.forEach(person => {
            const now = new Date().toISOString();
            const personWithId = {
                ...person,
                id: this.nextPersonId.toString(),
                createdAt: now,
                updatedAt: now
            };
            this.persons.set(personWithId.id, personWithId);
            this.nextPersonId++;
        });
        // Add mock BOLOs
        const mockBOLOs = [
            {
                personId: '1',
                personName: 'John Doe',
                description: 'Wanted for questioning in connection with recent burglary spree',
                reason: 'Suspect in multiple residential burglaries',
                issuedBy: 'Detective Johnson',
                issuedDate: new Date().toISOString(),
                isActive: true,
                priority: 'high'
            },
            {
                personId: '4',
                personName: 'Sarah Wilson',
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
            const boloWithId = {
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
    getAllPersons() {
        return Array.from(this.persons.values());
    }
    getPersonById(id) {
        return this.persons.get(id);
    }
    searchPersons(query) {
        const searchTerm = query.toLowerCase();
        return Array.from(this.persons.values()).filter(person => person.name.toLowerCase().includes(searchTerm) ||
            person.notes.toLowerCase().includes(searchTerm) ||
            person.licenses.some(license => license.toLowerCase().includes(searchTerm)) ||
            person.convictions.some(conviction => conviction.toLowerCase().includes(searchTerm)));
    }
    createPerson(personData) {
        const now = new Date().toISOString();
        const person = {
            ...personData,
            id: this.nextPersonId.toString(),
            createdAt: now,
            updatedAt: now
        };
        this.persons.set(person.id, person);
        this.nextPersonId++;
        return person;
    }
    updatePerson(id, updates) {
        const existing = this.persons.get(id);
        if (!existing)
            return undefined;
        const updated = {
            ...existing,
            ...updates,
            id,
            updatedAt: new Date().toISOString()
        };
        this.persons.set(id, updated);
        return updated;
    }
    deletePerson(id) {
        return this.persons.delete(id);
    }
    // BOLO methods
    getAllBOLOs() {
        return Array.from(this.bolos.values());
    }
    getBOLOById(id) {
        return this.bolos.get(id);
    }
    getBOLOsForPerson(personId) {
        return Array.from(this.bolos.values()).filter(bolo => bolo.personId === personId);
    }
    searchBOLOs(query) {
        const searchTerm = query.toLowerCase();
        return Array.from(this.bolos.values()).filter(bolo => bolo.personName.toLowerCase().includes(searchTerm) ||
            bolo.description.toLowerCase().includes(searchTerm) ||
            bolo.reason.toLowerCase().includes(searchTerm) ||
            bolo.issuedBy.toLowerCase().includes(searchTerm));
    }
    createBOLO(boloData) {
        const now = new Date().toISOString();
        const bolo = {
            ...boloData,
            id: this.nextBOLOId.toString(),
            createdAt: now,
            updatedAt: now
        };
        this.bolos.set(bolo.id, bolo);
        this.nextBOLOId++;
        return bolo;
    }
    updateBOLO(id, updates) {
        const existing = this.bolos.get(id);
        if (!existing)
            return undefined;
        const updated = {
            ...existing,
            ...updates,
            id,
            updatedAt: new Date().toISOString()
        };
        this.bolos.set(id, updated);
        return updated;
    }
    toggleBOLOActive(id) {
        const bolo = this.bolos.get(id);
        if (!bolo)
            return undefined;
        return this.updateBOLO(id, { isActive: !bolo.isActive });
    }
    deleteBOLO(id) {
        return this.bolos.delete(id);
    }
}
exports.database = new Database();
//# sourceMappingURL=index.js.map