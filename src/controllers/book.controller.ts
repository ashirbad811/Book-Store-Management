import { Request, Response } from "express";
import { BookService } from "../services/book.service";
import { parseCSV } from "../utils/csvParser";

export const BookController = {
  getBooks: (_: Request, res: Response) => {
    res.json(BookService.getAll());
  },

  getBook: (req: Request, res: Response) => {
    const book = BookService.getById(req.params.id);
    if (!book) return res.status(404).json({ message: "Not found" });
    res.json(book);
  },

  createBook: (req: Request, res: Response) => {
    const book = BookService.create(req.body);
    res.status(201).json(book);
  },

  updateBook: (req: Request, res: Response) => {
    const book = BookService.update(req.params.id, req.body);
    if (!book) return res.status(404).json({ message: "Not found" });
    res.json(book);
  },

  deleteBook: (req: Request, res: Response) => {
    const success = BookService.delete(req.params.id);
    if (!success) return res.status(404).json({ message: "Not found" });
    res.status(204).send();
  },

  importBooks: (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ message: "CSV required" });

    const content = req.file.buffer.toString("utf-8");
    const { validBooks, errors } = parseCSV(content);

    validBooks.forEach(b => BookService.create(b));

    res.json({
      added: validBooks.length,
      errors
    });
  }
};
