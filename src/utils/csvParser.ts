import { Book } from "../models/book.model";

export function parseCSV(content: string) {
  const lines = content.trim().split("\n");
  const errors: any[] = [];
  const validBooks: Omit<Book, "id">[] = [];

  lines.slice(1).forEach((line, index) => {
    const [title, author, publishedYear] = line.split(",");

    if (!title || !author || !publishedYear || isNaN(Number(publishedYear))) {
      errors.push({ row: index + 2, line });
    } else {
      validBooks.push({
        title: title.trim(),
        author: author.trim(),
        publishedYear: Number(publishedYear),
      });
    }
  });

  return { validBooks, errors };
}
