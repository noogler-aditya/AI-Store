'use client'
import React, { useState } from 'react';
import {allData }from "../data/searchBarData";
// This component is optimized for use within a navigation bar with a modern glassmorphism UI.
// It includes mock data, filtering logic, a 4-item suggestion limit,
// and responsive Tailwind CSS classes.
const SearchBar = () => {
    const [inputValue, setInputValue] = useState('');
    const [searchData, setSearchData] = useState([]);
    const [showResults, setShowResults] = useState(false);
 
    const handleInputChange = (event) => {
      const value = event.target.value;
      setInputValue(value);
 
      if (value.length > 0) {
        // Filter data
        const filteredData = allData.filter((item) =>
          item.title.toLowerCase().includes(value.toLowerCase())
        );
        setSearchData(filteredData);
        setShowResults(true);
      } else {
        setSearchData([]);
        setShowResults(false);
      }
    };
 
    const clearInput = () => {
      setInputValue('');
      setSearchData([]);
      setShowResults(false);
    };
 
    return (
      // Increased max-width to 'max-w-md' for a larger size and added 'mx-auto' for centering within its parent.
      <div className="w-full max-w-md mx-auto relative flex flex-col">
        {/* Input Bar: Glassmorphism effect applied */}
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg w-full flex items-center relative z-20 shadow-xl transition-all duration-300 hover:shadow-2xl hover:bg-white/30">
          <input
            type="text"
            // Text color is white for contrast against the translucent background
            className="flex-1 px-3 py-1.5 text-sm bg-transparent border-none outline-none focus:ring-0 text-white placeholder-white/70"
            placeholder="Search tools..."
            autoComplete="off"
            value={inputValue}
            onChange={handleInputChange}
          />
          <div className="p-1 cursor-pointer flex items-center justify-center m-1">
            {/* Clear/Search Icons: Colored white for glass theme */}
            {inputValue.length > 0 ? (
              <button onClick={clearInput} className="text-white/80 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : (
              <button className="text-white/80">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            )}
          </div>
        </div>
 
        {/* Results Dropdown: Subtle glass effect for text readability */}
        {showResults && (
          <div className="absolute top-full left-0 mt-2 bg-white/90 backdrop-blur-sm w-full rounded-lg shadow-2xl border border-white/40 overflow-y-auto z-30">
            {searchData.length > 0 ? (
              // Applying the limit of 4 suggestions
              searchData.slice(0, 4).map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-4 py-2 text-sm text-gray-800 hover:bg-indigo-100/70 transition-colors"
                >
                  {item.title}
                </a>
              ))
            ) : (
              <p className="px-4 py-2 text-sm text-gray-500">No results found.</p>
            )}
          </div>
        )}
      </div>
    );
  };
  
  export default SearchBar;
