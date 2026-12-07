const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  let username = req.body.username;
  let password = req.body.password;

  if (username && password) {
    if (isValid(username)) {
      users.push({"username": username, "password": password});
      return res.status(200).json({message: "User successfully registered"});
    }
    return res.status(404).json({message: "User already exists"});
  }

  return res.status(404).json({message: "Unable to register user"});
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
  let booksList = await Promise.resolve(books);
  return res.status(200).json(booksList);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  let isbn = req.params.isbn;
  let book = await Promise.resolve(books[isbn]);
  return res.send(book);
});

// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  let author = req.params.author;
  let booksByAuthor = [];

  let keys = await Promise.resolve(Object.keys(books));

  keys.forEach((key) => {
    if (books[key].author === author) {
      booksByAuthor.push(books[key]);
    }
  });

  return res.send(booksByAuthor);
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  let title = req.params.title;
  let booksByTitle = [];

  let keys = await Promise.resolve(Object.keys(books));

  keys.forEach((key) => {
    if (books[key].title === title) {
      booksByTitle.push(books[key]);
    }
  });

  return res.send(booksByTitle);
});

public_users.get('/review/:isbn',function (req, res) {
  let isbn = req.params.isbn;
  return res.send(books[isbn].reviews);
});

module.exports.general = public_users;
