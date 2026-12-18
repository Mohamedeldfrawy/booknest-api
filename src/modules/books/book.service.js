import AppError from "../../errors/AppError.js";
import ERROR_CODES from "../../errors/error-codes.js";
import {
  create,
  countBrowse,
  findActiveById,
  findActiveByIdForBrowse,
  findActiveByIdsForCheckout,
  findByIdsForCart,
  findBrowsePage,
  decrementStockIfAvailable,
  restoreStock,
  softDeleteById,
  updateById,
} from "./book.repository.js";

const bookNotFoundError = () =>
  new AppError("Book not found", 404, ERROR_CODES.BOOK_NOT_FOUND);

const createBook = (bookData) => create(bookData);

const updateBook = async (id, bookData) => {
  const currentBook = await findActiveById(id);

  if (!currentBook) {
    throw bookNotFoundError();
  }

  return updateById(id, bookData);
};


const deleteBook = async (id) => {
  const deletedBook = await softDeleteById(id);

  if (!deletedBook) {
    throw bookNotFoundError();
  }

  return deletedBook;
};

const browseBooks = async (query) => {
  if (
    query.minPrice !== undefined &&
    query.maxPrice !== undefined &&
    query.minPrice > query.maxPrice
  ) {
    throw new AppError(
      "Minimum price cannot be greater than maximum price",
      400,
      ERROR_CODES.VALIDATION_ERROR,
    );
  }

  const [books, total] = await Promise.all([
    findBrowsePage(query),
    countBrowse(query),
  ]);
  const totalPages = total === 0 ? 0 : Math.ceil(total / query.limit);

  return {
    books,
    pagination: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages,
    },
  };
};

const getBook = async (id) => {
  const book = await findActiveByIdForBrowse(id);

  if (!book) {
    throw bookNotFoundError();
  }

  return book;
};

const getActiveBookForCart = (id) => findActiveByIdForBrowse(id);

const getBooksForCart = (ids) => findByIdsForCart(ids);

const getActiveBooksForCheckout = (ids, session) =>
  findActiveByIdsForCheckout(ids, session);

const decrementStockForCheckout = (id, quantity, session) =>
  decrementStockIfAvailable(id, quantity, session);

const restoreStockForOrder = (id, quantity, session) =>
  restoreStock(id, quantity, session);

export {
  browseBooks,
  createBook,
  deleteBook,
  getActiveBookForCart,
  getBooksForCart,
  getActiveBooksForCheckout,
  decrementStockForCheckout,
  restoreStockForOrder,
  getBook,
  updateBook,
};