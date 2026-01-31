import express from 'express';
import bookController from '../controllers/bookController.js';

const router = express.Router();

// GET /api/books - Get all books with optional filters
router.get('/', bookController.getAllBooks.bind(bookController));

// GET /api/books/:id - Get book by ID
router.get('/:id', bookController.getBookById.bind(bookController));

// POST /api/books - Create new book
router.post('/', bookController.createBook.bind(bookController));

// PUT /api/books/:id - Update book
router.put('/:id', bookController.updateBook.bind(bookController));

// DELETE /api/books/:id - Delete book
router.delete('/:id', bookController.deleteBook.bind(bookController));

export default router;
