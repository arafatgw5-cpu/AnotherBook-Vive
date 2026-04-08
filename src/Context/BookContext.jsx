import React, { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [storedBooks, setStoredBooks] = useState([]);
  const [wishList, setWishList] = useState([]);

  const handleRead = (book) => {
    const exist = storedBooks.find((item) => item.bookId === book.bookId);

    if (exist) {
      toast.error("The book already exists in Read List ❌");
      return;
    }

    setStoredBooks((prev) => [...prev, book]);
    toast.success("Book added to Read List ✅");
  };

  const handleWish = (book) => {
    const isExistReadList = storedBooks.find(
      (item) => item.bookId === book.bookId
    );

    if (isExistReadList) {
      toast.error("This book is already in Read List ❌");
      return;
    }

    const exist = wishList.find((item) => item.bookId === book.bookId);

    if (exist) {
      toast.error("The book already exists in Wishlist ❌");
      return;
    }

    setWishList((prev) => [...prev, book]);
    toast.success("Book added to Wishlist ✅");
  };

  const data = {
    storedBooks,
    wishList,
    handleRead,
    handleWish,
  };

  return (
    <BookContext.Provider value={data}>
      {children}
    </BookContext.Provider>
  );
};

export default BookProvider;