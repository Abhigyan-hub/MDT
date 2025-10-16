import { Router, Request, Response } from 'express';
import { database } from '../database';
import { CreateBOLORequest, UpdateBOLORequest, SearchParams } from '../types';

const router = Router();

// GET /api/bolos - List all BOLOs
router.get('/', (req: Request, res: Response) => {
  try {
    const bolos = database.getAllBOLOs();
    res.json({
      success: true,
      data: bolos,
      count: bolos.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve BOLOs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/bolos/search - Search BOLOs
router.get('/search', (req: Request, res: Response) => {
  try {
    const { query, limit = 50, offset = 0 } = req.query as SearchParams;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const allResults = database.searchBOLOs(query);
    const paginatedResults = allResults.slice(Number(offset), Number(offset) + Number(limit));
    
    res.json({
      success: true,
      data: paginatedResults,
      count: paginatedResults.length,
      total: allResults.length,
      limit: Number(limit),
      offset: Number(offset)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to search BOLOs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/bolos/person/:personId - Get BOLOs for specific person
router.get('/person/:personId', (req: Request, res: Response) => {
  try {
    const { personId } = req.params;
    
    // Check if person exists
    const person = database.getPersonById(personId);
    if (!person) {
      return res.status(404).json({
        success: false,
        message: 'Person not found'
      });
    }

    const bolos = database.getBOLOsForPerson(personId);
    
    res.json({
      success: true,
      data: bolos,
      count: bolos.length,
      person: {
        id: person.id,
        name: person.name
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve BOLOs for person',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/bolos/:id - Get BOLO by ID
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const bolo = database.getBOLOById(id);
    
    if (!bolo) {
      return res.status(404).json({
        success: false,
        message: 'BOLO not found'
      });
    }

    res.json({
      success: true,
      data: bolo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve BOLO',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// POST /api/bolos - Create new BOLO
router.post('/', (req: Request, res: Response) => {
  try {
    const boloData: CreateBOLORequest = req.body;
    
    // Validate required fields
    if (!boloData.personId || !boloData.description || !boloData.reason || !boloData.issuedBy) {
      return res.status(400).json({
        success: false,
        message: 'Person ID, description, reason, and issued by are required'
      });
    }

    // Check if person exists
    const person = database.getPersonById(boloData.personId);
    if (!person) {
      return res.status(404).json({
        success: false,
        message: 'Person not found'
      });
    }

    const bolo = database.createBOLO({
      personId: boloData.personId,
      personName: person.name,
      description: boloData.description,
      reason: boloData.reason,
      issuedBy: boloData.issuedBy,
      issuedDate: new Date().toISOString(),
      isActive: true,
      priority: boloData.priority || 'medium'
    });

    res.status(201).json({
      success: true,
      data: bolo,
      message: 'BOLO created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create BOLO',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PUT /api/bolos/:id - Update BOLO
router.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates: UpdateBOLORequest = req.body;

    const existingBOLO = database.getBOLOById(id);
    if (!existingBOLO) {
      return res.status(404).json({
        success: false,
        message: 'BOLO not found'
      });
    }

    const updatedBOLO = database.updateBOLO(id, updates);
    
    if (!updatedBOLO) {
      return res.status(500).json({
        success: false,
        message: 'Failed to update BOLO'
      });
    }

    res.json({
      success: true,
      data: updatedBOLO,
      message: 'BOLO updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update BOLO',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PATCH /api/bolos/:id/toggle - Toggle BOLO active status
router.patch('/:id/toggle', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const existingBOLO = database.getBOLOById(id);
    if (!existingBOLO) {
      return res.status(404).json({
        success: false,
        message: 'BOLO not found'
      });
    }

    const updatedBOLO = database.toggleBOLOActive(id);
    
    if (!updatedBOLO) {
      return res.status(500).json({
        success: false,
        message: 'Failed to toggle BOLO status'
      });
    }

    res.json({
      success: true,
      data: updatedBOLO,
      message: `BOLO ${updatedBOLO.isActive ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to toggle BOLO status',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/bolos/:id - Delete BOLO
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const existingBOLO = database.getBOLOById(id);
    if (!existingBOLO) {
      return res.status(404).json({
        success: false,
        message: 'BOLO not found'
      });
    }

    const deleted = database.deleteBOLO(id);
    
    if (!deleted) {
      return res.status(500).json({
        success: false,
        message: 'Failed to delete BOLO'
      });
    }

    res.json({
      success: true,
      message: 'BOLO deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete BOLO',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;

