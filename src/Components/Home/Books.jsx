import React from "react";
import { Link } from "react-router-dom";

const Books = ({ book }) => {
  const { image, bookName, author, tags, category, rating, bookId } = book;

  return (
    <Link
      to={`/bookdetails/${bookId}`}
      className="bg-[#111111] rounded-3xl p-6 shadow-2xl w-full hover:scale-[1.02] transition duration-300 block"
    >
      <div className="bg-white rounded-2xl p-6 flex justify-center mb-6 shadow-inner">
        <img
          src={image}
          alt={bookName}
          className="w-[180px] md:w-[210px] h-auto object-cover rounded-xl shadow-2xl -rotate-[6deg] hover:rotate-0 transition duration-300"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {tags?.map((tag, i) => (
          <span
            key={i}
            className="bg-[#22c55e] text-white text-xs md:text-sm font-semibold px-4 py-1 rounded-3xl"
          >
            {tag}
          </span>
        ))}
      </div>

      <h2 className="text-white text-xl md:text-2xl font-bold mb-1">
        {bookName}
      </h2>

      <p className="text-gray-400 text-sm md:text-base mb-6">
        By : {author}
      </p>

      <div className="border-t border-dashed border-gray-500 mb-6"></div>

      <div className="flex justify-between items-center">
        <span className="text-white text-sm md:text-lg">{category}</span>

        <div className="flex items-center gap-1">
          <span className="text-white text-lg md:text-xl font-semibold">
            {rating}
          </span>
          <span className="text-[#facc15] text-xl md:text-2xl">★</span>
        </div>
      </div>
    </Link>
  );
};

export default Books;