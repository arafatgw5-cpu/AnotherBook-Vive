import React, { use } from "react";

const PromiseBook = fetch("/booksData.json").then((res) => res.json());
const AllBooks = () => {
  const books = use(PromiseBook);
  console.log(books);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-gray-800">
        Books
      </h1>

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((book, index) => {
          return (
            <div
              key={index}
              className="bg-[#111111] rounded-3xl p-6 shadow-2xl w-full"
            >
              {/* Image */}
              <div className="bg-white rounded-2xl p-6 flex justify-center mb-6 shadow-inner">
                <img
                  src={book.image}
                  alt={book.bookName}
                  className="w-[180px] md:w-[210px] h-auto object-cover rounded-xl shadow-2xl -rotate-[6deg] transition-transform hover:rotate-0 duration-300"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {book.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-[#22c55e] text-white text-xs md:text-sm font-semibold px-4 py-1 rounded-3xl"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h2 className="text-white text-xl md:text-2xl font-bold mb-1">
                {book.bookName}
              </h2>

              {/* Author */}
              <p className="text-gray-400 text-sm md:text-base mb-6">
                By : {book.author}
              </p>

              {/* Divider */}
              <div className="border-t border-dashed border-gray-500 mb-6"></div>

              {/* Bottom */}
              <div className="flex justify-between items-center">
                <span className="text-white text-sm md:text-lg">
                  {book.category}
                </span>

                <div className="flex items-center gap-1">
                  <span className="text-white text-lg md:text-xl font-semibold">
                    {book.rating}
                  </span>
                  <span className="text-[#facc15] text-xl md:text-2xl">★</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllBooks;
