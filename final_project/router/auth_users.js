const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => {
  return !users.some(user => user.username === username);
}

const authenticatedUser = (username, password) => {
  let user = users.find(
    user => user.username === username && user.password === password
  );
  return user ? true : false;
}

regd_users.post("/login", (req,res) => {
  let username = req.body.username;
  let password = req.body.password;

  if (!username || !password) {
    return res.status(404).json({message: "Username and password are required"});
  }

  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign({ username: username }, "access", { expiresIn: 60 * 60 });

    req.session.authorization = {
      accessToken: accessToken,
      username: username
    };

    return res.status(200).json({message: "User successfully logged in"});
  }

  return res.status(208).json({message: "Invalid username or password"});
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  let isbn = req.params.isbn;
  let review = req.body.review;
  let username = req.user.username;

  books[isbn].reviews[username] = review;

  return res.status(200).json({message: "Review successfully added"});
});

// Delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
  let isbn = req.params.isbn;
  let username = req.user.username;

  delete books[isbn].reviews[username];

  return res.status(200).json({message: "Review successfully deleted"});
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
