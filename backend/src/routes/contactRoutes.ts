import { Router } from 'express';
import { ContactController } from '../controllers/contactController';

const router = Router();

// GET /contacts - Get all contacts
router.get('/', ContactController.getAllContacts);

// GET /contacts/:id - Get contact by ID
router.get('/:id', ContactController.getContactById);

export default router;
