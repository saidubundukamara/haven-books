import bookRepository from '../repositories/bookRepository.js';

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

class BookService {
  validateBookData(data, isUpdate = false) {
    const errors = [];

    if (!isUpdate && !data.title?.trim()) {
      errors.push('Title is required');
    }

    if (!isUpdate && !data.author?.trim()) {
      errors.push('Author is required');
    }

    if (!isUpdate && !data.isbn?.trim()) {
      errors.push('ISBN is required');
    }

    if (data.price !== undefined) {
      const price = parseFloat(data.price);
      if (isNaN(price) || price < 0) {
        errors.push('Price must be a positive number');
      }
    } else if (!isUpdate) {
      errors.push('Price is required');
    }

    if (data.stock !== undefined) {
      const stock = parseInt(data.stock);
      if (isNaN(stock) || stock < 0) {
        errors.push('Stock must be a non-negative integer');
      }
    }

    if (errors.length > 0) {
      throw new ValidationError(errors.join(', '));
    }
  }

  async getAllBooks(filters) {
    return await bookRepository.findAll(filters);
  }

  async getBookById(id) {
    const book = await bookRepository.findById(id);

    if (!book) {
      throw new NotFoundError(`Book with ID ${id} not found`);
    }

    return book;
  }

  async createBook(data) {
    this.validateBookData(data);

    // Check if ISBN already exists
    const existingBook = await bookRepository.findByIsbn(data.isbn);
    if (existingBook) {
      throw new ValidationError(`Book with ISBN ${data.isbn} already exists`);
    }

    return await bookRepository.create({
      title: data.title.trim(),
      author: data.author.trim(),
      isbn: data.isbn.trim(),
      price: parseFloat(data.price),
      description: data.description?.trim() || null,
      stock: data.stock !== undefined ? parseInt(data.stock) : 0,
    });
  }

  async updateBook(id, data) {
    // Check if book exists
    await this.getBookById(id);

    // Validate update data
    if (Object.keys(data).length === 0) {
      throw new ValidationError('No update data provided');
    }

    this.validateBookData(data, true);

    // Check ISBN uniqueness if being updated
    if (data.isbn) {
      const existingBook = await bookRepository.findByIsbn(data.isbn);
      if (existingBook && existingBook.id !== id) {
        throw new ValidationError(`Book with ISBN ${data.isbn} already exists`);
      }
    }

    const updateData = {};
    if (data.title) updateData.title = data.title.trim();
    if (data.author) updateData.author = data.author.trim();
    if (data.isbn) updateData.isbn = data.isbn.trim();
    if (data.price !== undefined) updateData.price = parseFloat(data.price);
    if (data.description !== undefined) updateData.description = data.description?.trim() || null;
    if (data.stock !== undefined) updateData.stock = parseInt(data.stock);

    return await bookRepository.update(id, updateData);
  }

  async deleteBook(id) {
    // Check if book exists
    await this.getBookById(id);

    return await bookRepository.delete(id);
  }
}

export default new BookService();
