import React, { useEffect, useState } from "react";
import Books from "./Books";

const AllBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("/booksData.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-gray-800">
        Books
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((book, index) => (
          <Books key={index} book={book} />
        ))}
      </div>

    </div>
  );
};

export default AllBooks;