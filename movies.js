const mongoose = require("mongoose");
const connectDB = require("./db");
connectDB;

// Book Schema
const bookSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true, trim: true, minLength: 2 },
  author: { type: String, required: true },
  genre: {
    type: String,
    required: true,
    enum: [
      "Fiction",
      "Fantasy",
      "Science",
      "Technology",
      "History",
      "Biography",
    ],
  },
  published_year: {
    type: Number,
    required: true,
    min: [1930, "Published year must be >= 1930"],
    max: [new Date().getFullYear(), "Published year cannot be in the future"],
  },
  available_copies: {
    type: Number,
    required: true,
    min: [0, "Available copies cannot be negative"],
  },
});

// Model
const Book = mongoose.model("Book", bookSchema);

// Borrower Schema
const borrowerSchema = new mongoose.Schema({
  student_name: { type: String, required: true },
  student_id: { type: String, required: true },
  book_borrowed: { type: String, required: true },
  issue_date: { type: Date, required: true },
  return_date: {
    type: Date,
    validate: {
      validator: function (value) {
        if (!value) return true;
        return value >= this.issue_date;
      },
      message: "Return date cannot be earlier than issue date",
    },
  },
});

// Post-save hook
borrowerSchema.post("save", async function (doc) {
  try {
    await Book.updateOne(
      { title: doc.book_borrowed, available_copies: { $gt: 0 } },
      { $inc: { available_copies: -1 } }
    );
  } catch (error) {
    console.log(error);
  }
});

// Post-update hook
borrowerSchema.post("findOneAndUpdate", async function (doc) {
  try {
    if (doc && doc.return_date) {
      await Book.updateOne(
        { title: doc.book_borrowed },
        { $inc: { available_copies: 1 } }
      );
    }
  } catch (error) {
    console.log(error);
  }
});

// Model
const Borrower = mongoose.model("Borrower", borrowerSchema);

// Insert Many
const insertBooks = async () => {
  try {
    const result = await Book.insertMany([
      {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        published_year: 1988,
        available_copies: 5,
      },
      {
        id: 2,
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        genre: "Fantasy",
        published_year: 1997,
        available_copies: 3,
      },
      {
        id: 3,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        genre: "Science",
        published_year: 2018,
        available_copies: 4,
      },
      {
        id: 4,
        title: "The Power of Habit",
        author: "Charles Duhigg",
        genre: "Technology",
        published_year: 2014,
        available_copies: 2,
      },
      {
        id: 5,
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        genre: "History",
        published_year: 2019,
        available_copies: 1,
      },
    ]);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// insertBooks();

// Find All
const getAllBooks = async () => {
  try {
    const result = await Book.find();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// getAllBooks();

// Find Books After 2015
const getRecentBooks = async () => {
  try {
    const result = await Book.find({ published_year: { $gt: 2015 } });
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// getRecentBooks();

// Update Copies
const updateCopies = async (title, count) => {
  try {
    const result = await Book.updateOne(
      { title },
      { $set: { available_copies: count } }
    );
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// updateCopies("The Alchemist", 10);

// Delete Book
const deleteBookById = async (id) => {
  try {
    const result = await Book.deleteOne({ id: id });
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// deleteBookById(4);

// Add Borrower
const addBorrower = async () => {
  try {
    const borrower = new Borrower({
      student_name: "Tom",
      student_id: "101",
      book_borrowed: "The Alchemist",
      issue_date: new Date(),
    });
    const result = await borrower.save();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// addBorrower();

// Update Return Date
const updateReturnDate = async (studentId) => {
  try {
    const result = await Borrower.findOneAndUpdate(
      { student_id: studentId },
      { return_date: new Date() },
      { new: true }
    );
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
// updateReturnDate("101");
