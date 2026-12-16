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
  const [results, setResults] = useState([]);
  useEffect(() => {
    if (search.length !== 0) {
      const fetchSearch = async () => {
        const response = await searchScraps(search);
        console.log(response);
        return response.data;
      };
      setResults[fetchSearch()];
    }
  });

  const handleSelect = (item) => {
    onSelectProduct(item); // SEND DATA TO CASHIER
    setSearch("");
    setResults([]);
  };

  const addProduct = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [
        ...current,
        {
          ...product,
          qty: 1,
        },
      ];
    });
  };
  return (
    <div className=" flex-3 rounded-2xl col-span-5 bg-[#0E172C]   ">
      <div className="grid grid-cols-6">
        <div className="ml-15 mt-14 flex h-10 col-span-5 overflow-hidden rounded-xl border border-blue-200 ">
          <div className="flex m-5 items-center justify-center text-blue-300">
            <Search size={22} strokeWidth={1.2} />
          </div>
          <Autocomplete
            disablePortal
            options={results}
            sx={{ width: 300 }}
            renderInput={(params) => <TextField {...params} label="Scraps" />}
          />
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
