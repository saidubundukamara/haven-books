import prisma from '../config/database.js';

class BookRepository {
  async findAll(filters = {}) {
    const where = {};

    // Apply filters if provided
    if (filters.author) {
      where.author = {
        contains: filters.author,
        mode: 'insensitive',
      };
    }

    if (filters.title) {
      where.title = {
        contains: filters.title,
        mode: 'insensitive',
      };
    }

    if (filters.minPrice !== undefined) {
      where.price = { ...where.price, gte: parseFloat(filters.minPrice) };
    }

    if (filters.maxPrice !== undefined) {
      where.price = { ...where.price, lte: parseFloat(filters.maxPrice) };
    }

    return await prisma.book.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id) {
    return await prisma.book.findUnique({
      where: { id },
    });
  }

  async create(data) {
    return await prisma.book.create({
      data,
    });
  }

  async update(id, data) {
    return await prisma.book.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return await prisma.book.delete({
      where: { id },
    });
  }

  async findByIsbn(isbn) {
    return await prisma.book.findUnique({
      where: { isbn },
    });
  }
}

export default new BookRepository();
