import { Search } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { searchScraps } from "../services/ScrapService";
import { Autocomplete, TextField, InputAdornment } from "@mui/material";

function SearchBox({ onSelectProduct }) {
  const [commonItem, setCommonItem] = useState([
    { id: 101, name: "Baktol Lights", price: 10 },
    { id: 103, name: "Tapa", price: 9 },
    { id: 104, name: "Yero", price: 9 },
    { id: 105, name: "Mix", price: 9 },
    { id: 106, name: "Sibak", price: 9 },
    { id: 107, name: "Mono", price: 9 },
    { id: 108, name: "Tanso C", price: 700 },
    { id: 109, name: "Tanso B", price: 730 },
    { id: 110, name: "Tanso A", price: 750 },
    { id: 111, name: "Tanso D ", price: 350 },
    { id: 112, name: "Karton", price: 3 },
    { id: 113, name: "Waste", price: 1 },
    { id: 114, name: "Tanso A", price: 750 },
    { id: 115, name: "Tanso D ", price: 350 },
    { id: 116, name: "Karton", price: 3 },
    { id: 117, name: "Waste", price: 1 },
  ]);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (search.length !== 0) {
        const response = await searchScraps(search);
        setResults(response);
      } else {
        setResults([]);
      }
    };

    fetchData();
  }, [search]);

  const getClickedProduct = (clickedItem) => {
    console.log(clickedItem);
  };
  return (
    <div className=" flex-3 rounded-2xl  bg-[#0E172C] border-2">
      <div className="grid grid-cols-6  ">
        <div className="ml-15 mt-5 flex h-10 col-span-5 overflow-clip  rounded-xl border border-blue-200 ">
          <div className="flex m-5 items-center justify-center text-blue-300">
            <Search size={22} strokeWidth={1.2} />
          </div>

          <input
            type="text"
            placeholder="Search scrap..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-0 flex-1 border-l  text-blue-50 px-3 text-xs outline-none"
          />

          <button
            onClick={() => setSearch("")}
            className="w-32 border-l text-blue-50 text-xs transition hover:bg-blue-900"
          >
            Search
          </button>
        </div>
      </div>
      {search.length > 0 && (
        <div
          className="absolute w-139 pr-5 pl-5 border-amber-50 ml-15 border-2 max-h-40 
            overflow-y-scroll scrollbar-thin scrollbar-thumb-blue-700 scroll-bar- rounded-2xl  bg-[#0E172C] shadow-xl"
        >
          {results.length > 0 ? (
            results.map((result) => (
              <div
                key={result.id}
                onClick={() =>
                  getClickedProduct({
                    name: result.scrap_name,
                    price: result.price,
                  })
                }
                className="flex text-amber-50 justify-between border-b  border-blue-800 p-2 text-xs hover:bg-blue-900 cursor-pointer"
              >
                <p>{result.scrap_name}</p>
                <p>₱{result.price}</p>
              </div>
            ))
          ) : (
            <div className="p-3 text-center text- text-blue-300">
              No results found.
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-4 border-2 p-4 border-blue-950 rounded-2xl mt-5  bg-[#0E172C]  ">
        {commonItem.map((commonProduct) => (
          <button
            key={commonProduct.id}
            onClick={() => addProduct(commonProduct)}
            className="mt-5 m-1 h-13 w-auto rounded-xl  shadow-blue-[#0E172C] shadow-2xs drop-shadow-cyan-950
               text-blue-50 bg-blue-950 inset-shadow-xs inset-shadow-[#8ECAE6]
             transition hover:bg-blue-900 font-light"
          >
            {commonProduct.name}
          </button>
        ))}
      </div>
    </div>
  );
}
export default SearchBox;
