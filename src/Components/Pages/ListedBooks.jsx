import React, { useContext } from "react";
import { BookContext } from "../../Context/BookContext";
import { Tabs, TabList, Tab, TabPanel } from "react-tabs";

const ListedBooks = () => {
  const { storedBooks, wishList } = useContext(BookContext);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Title */}
      <div className="bg-[#1313130D] rounded-2xl py-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#131313]">
          Listed Books
        </h1>
      </div>

      <Tabs>
        {/* Tab Buttons */}
        <TabList className="flex justify-center gap-4 mb-10 flex-wrap">
          <Tab
            className="px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-xl cursor-pointer outline-none transition-all duration-300 hover:bg-blue-100 hover:text-blue-600"
            selectedClassName="bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105"
          >
            Read Books ({storedBooks.length})
          </Tab>

          <Tab
            className="px-6 py-3 text-lg font-semibold text-gray-600 bg-gray-100 rounded-xl cursor-pointer outline-none transition-all duration-300 hover:bg-blue-100 hover:text-blue-600"
            selectedClassName="bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105"
          >
            Wishlist ({wishList.length})
          </Tab>
        </TabList>

        {/* Read Books Panel */}
        <TabPanel>
          <div className="space-y-6">
            {storedBooks.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 border border-dashed border-gray-300 rounded-2xl">
                <h2 className="text-2xl font-semibold text-gray-600 mb-2">
                  No books added to Read List
                </h2>
                <p className="text-gray-500">
                  Add some books to see them here.
                </p>
              </div>
            ) : (
              storedBooks.map((book) => (
                <div
                  key={book.bookId}
                  className="flex flex-col md:flex-row gap-6 border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <div className="bg-[#F3F3F3] rounded-2xl p-4 flex items-center justify-center md:w-[180px]">
                    <img
                      src={book.image}
                      alt={book.bookName}
                      className="w-[120px] h-[170px] object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-[#131313]">
                      {book.bookName}
                    </h2>
                    <p className="mt-2 text-lg text-[#131313CC]">
                      By : {book.author}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-4">
                      <span className="font-semibold text-[#131313]">Tag</span>
                      {book.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 rounded-full bg-green-50 text-green-600 font-medium text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 text-[#131313B3]">
                      <p>Category: {book.category}</p>
                      <p>Total Pages: {book.totalPages}</p>
                      <p>Publisher: {book.publisher}</p>
                      <p>Year: {book.yearOfPublishing}</p>
                      <p>Rating: {book.rating}</p>
                    </div>

                    <div className="mt-6">
                      <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold shadow-md hover:scale-105 transition-all duration-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </TabPanel>

        {/* Wishlist Panel */}
        <TabPanel>
          <div className="space-y-6">
            {wishList.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 border border-dashed border-gray-300 rounded-2xl">
                <h2 className="text-2xl font-semibold text-gray-600 mb-2">
                  No books added to Wishlist
                </h2>
                <p className="text-gray-500">
                  Add some wishlist books to see them here.
                </p>
              </div>
            ) : (
              wishList.map((book) => (
                <div
                  key={book.bookId}
                  className="flex flex-col md:flex-row gap-6 border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <div className="bg-[#F3F3F3] rounded-2xl p-4 flex items-center justify-center md:w-[180px]">
                    <img
                      src={book.image}
                      alt={book.bookName}
                      className="w-[120px] h-[170px] object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-[#131313]">
                      {book.bookName}
                    </h2>
                    <p className="mt-2 text-lg text-[#131313CC]">
                      By : {book.author}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-4">
                      <span className="font-semibold text-[#131313]">Tag</span>
                      {book.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 rounded-full bg-green-50 text-green-600 font-medium text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 text-[#131313B3]">
                      <p>Category: {book.category}</p>
                      <p>Total Pages: {book.totalPages}</p>
                      <p>Publisher: {book.publisher}</p>
                      <p>Year: {book.yearOfPublishing}</p>
                      <p>Rating: {book.rating}</p>
                    </div>

                    <div className="mt-6">
                      <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold shadow-md hover:scale-105 transition-all duration-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;