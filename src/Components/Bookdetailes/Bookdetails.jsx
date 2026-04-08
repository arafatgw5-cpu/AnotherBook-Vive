import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { BookContext } from "../../Context/BookContext";

const Bookdetails = () => {
  const books = useLoaderData();
  const { id } = useParams();

  const { handleRead, handleWish } = useContext(BookContext);

  const book = books.find((b) => b.bookId === parseInt(id));

  if (!book) {
    return <h2 className="text-center text-2xl mt-10">Book not found</h2>;
  }

  const {
    bookName,
    author,
    image,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = book;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="bg-[#F3F3F3] rounded-2xl flex items-center justify-center min-h-[650px] p-10">
          <img
            src={image}
            alt={bookName}
            className="w-[320px] md:w-[420px] object-contain drop-shadow-xl"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#131313] leading-tight">
              {bookName}
            </h1>
            <p className="mt-4 text-xl font-medium text-[#131313CC]">
              By : {author}
            </p>
          </div>

          <div className="border-y border-gray-300 py-4">
            <p className="text-xl font-medium text-[#131313CC]">{category}</p>
          </div>

          <div>
            <p className="text-[#131313B3] text-lg leading-8">
              <span className="font-bold text-[#131313]">Review : </span>
              {review}
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <span className="font-bold text-[#131313] text-lg">Tag</span>
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-[#23BE0A0D] text-[#23BE0A] font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="border-t border-gray-300 pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <p className="text-[#131313B3] text-lg">Number of Pages:</p>
              <p className="font-semibold text-[#131313] text-lg">
                {totalPages}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <p className="text-[#131313B3] text-lg">Publisher:</p>
              <p className="font-semibold text-[#131313] text-lg">
                {publisher}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <p className="text-[#131313B3] text-lg">Year of Publishing:</p>
              <p className="font-semibold text-[#131313] text-lg">
                {yearOfPublishing}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <p className="text-[#131313B3] text-lg">Rating:</p>
              <p className="font-semibold text-[#131313] text-lg">{rating}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={() => handleRead(book)}
              className="px-7 py-4 border border-[#1313134D] rounded-lg text-[#131313] font-semibold text-lg hover:bg-gray-100 transition"
            >
              Read
            </button>

            <button
              onClick={() => handleWish(book)}
              className="px-7 py-4 bg-[#50B1C9] rounded-lg text-white font-semibold text-lg hover:opacity-90 transition"
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookdetails;