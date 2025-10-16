"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = require("../database");
const router = (0, express_1.Router)();
// GET /api/persons - List all persons
router.get('/', (req, res) => {
    try {
        const persons = database_1.database.getAllPersons();
        res.json({
            success: true,
            data: persons,
            count: persons.length
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve persons',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// GET /api/persons/search - Search persons
router.get('/search', (req, res) => {
    try {
        const { query, limit = 50, offset = 0 } = req.query;
        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }
        const allResults = database_1.database.searchPersons(query);
        const paginatedResults = allResults.slice(Number(offset), Number(offset) + Number(limit));
        res.json({
            success: true,
            data: paginatedResults,
            count: paginatedResults.length,
            total: allResults.length,
            limit: Number(limit),
            offset: Number(offset)
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to search persons',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// GET /api/persons/:id - Get person by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const person = database_1.database.getPersonById(id);
        if (!person) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        res.json({
            success: true,
            data: person
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve person',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// POST /api/persons - Create new person
router.post('/', (req, res) => {
    try {
        const personData = req.body;
        // Validate required fields
        if (!personData.name || !personData.dateOfBirth) {
            return res.status(400).json({
                success: false,
                message: 'Name and date of birth are required'
            });
        }
        const person = database_1.database.createPerson({
            name: personData.name,
            dateOfBirth: personData.dateOfBirth,
            notes: personData.notes || '',
            licenses: personData.licenses || [],
            convictions: personData.convictions || [],
            profilePicture: personData.profilePicture
        });
        res.status(201).json({
            success: true,
            data: person,
            message: 'Person created successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create person',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// PUT /api/persons/:id - Update person
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const existingPerson = database_1.database.getPersonById(id);
        if (!existingPerson) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        const updatedPerson = database_1.database.updatePerson(id, updates);
        if (!updatedPerson) {
            return res.status(500).json({
                success: false,
                message: 'Failed to update person'
            });
        }
        res.json({
            success: true,
            data: updatedPerson,
            message: 'Person updated successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update person',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// DELETE /api/persons/:id - Delete person
router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const existingPerson = database_1.database.getPersonById(id);
        if (!existingPerson) {
            return res.status(404).json({
                success: false,
                message: 'Person not found'
            });
        }
        const deleted = database_1.database.deletePerson(id);
        if (!deleted) {
            return res.status(500).json({
                success: false,
                message: 'Failed to delete person'
            });
        }
        res.json({
            success: true,
            message: 'Person deleted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete person',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=persons.js.map