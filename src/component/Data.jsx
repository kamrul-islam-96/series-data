import React, { useState } from "react";
import seriesData from "../api/seriesData.json";

const Data = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSeries = seriesData.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="max-w-[1440px] mx-auto px-4 py-8">

      <div className="mb-10 flex justify-center">
        <input
          type="text"
          placeholder="Search by title..."
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>


      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredSeries.length > 0 ? (
          filteredSeries.map((currentElem) => (
            <div
              key={currentElem.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{currentElem.title}</h2>
              <p className="text-sm text-gray-500 mb-1">
                <span className="font-medium text-gray-700">Release Date:</span>{" "}
                {currentElem.release_date}
              </p>
              <p className="text-sm text-gray-500 mb-1">
                <span className="font-medium text-gray-700">Country:</span> {currentElem.country}
              </p>
              <p className="text-sm text-gray-500 mb-1">
                <span className="font-medium text-gray-700">Genre:</span>{" "}
                {currentElem.genre.join(", ")}
              </p>
              <p className="text-sm text-gray-600 mt-3">{currentElem.description}</p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No series found.</p>
        )}
      </div>
    </section>
  );
};

export default Data;

