import bookService from '../services/bookService.js';

class BookController {
  async getAllBooks(req, res, next) {
    try {
      const filters = {
        author: req.query.author,
        title: req.query.title,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
      };

      const books = await bookService.getAllBooks(filters);

      res.status(200).json({
        success: true,
        count: books.length,
        data: books,
      });
    } catch (error) {
      next(error);
    }
  }

  async getBookById(req, res, next) {
    try {
      const book = await bookService.getBookById(req.params.id);

      res.status(200).json({
        success: true,
        data: book,
      });
    } catch (error) {
      next(error);
    }
  }

  async createBook(req, res, next) {
    try {
      const book = await bookService.createBook(req.body);

      res.status(201).json({
        success: true,
        data: book,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateBook(req, res, next) {
    try {
      const book = await bookService.updateBook(req.params.id, req.body);

      res.status(200).json({
        success: true,
        data: book,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteBook(req, res, next) {
    try {
      await bookService.deleteBook(req.params.id);

      res.status(200).json({
        success: true,
        message: 'Book deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new BookController();
