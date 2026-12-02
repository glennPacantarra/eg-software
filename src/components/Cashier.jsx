import "../styles/Cashier.css";

import { useMemo, useState } from "react";
import {
  Search,
  Trash2,
  Delete,
  Printer,
  DivideSquareIcon,
} from "lucide-react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { TableFooter } from "@mui/material";
// import { products } from "./data/products";

export default function Cashier() {
  const [cart, setCart] = useState([
    { id: 101, name: "Baktol", qty: 6, price: 10 },
    { id: 102, name: "Tapa", qty: 10, price: 9 },
    { id: 103, name: "Tanso", qty: 0.1, price: 700 },
  ]);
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
  const [amount, setAmount] = useState("");
  const [cashReceived, setCashReceived] = useState(0);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty * item.price, 0),
    [cart],
  );

  //   const filteredProducts = products.filter((product) =>
  //     product.name.toLowerCase().includes(search.toLowerCase()),
  //   );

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

  const removeProduct = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const handleKeypad = (value) => {
    if (value === "backspace") {
      setAmount((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "00") {
      setAmount((prev) => prev + "00");
      return;
    }

    if (value === ".") {
      setAmount((prev) => (prev.includes(".") ? prev : prev + "."));
      return;
    }

    console.log(value);
  };

  const handleEnter = () => {
    const received = Number(amount);

    if (!received || received < total) {
      alert("Insufficient payment.");
      return;
    }

    setCashReceived(received);
    setAmount("");
  };

  const handlePrint = () => {
    window.print();
  };

  const formatMoney = (value) =>
    Number(value).toLocaleString("en-PH", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });

  return (
    <main className="grid grid-cols-2 gap-8 min-h-screen border-5 pb-10 bg-white text-[#242424] p-2">
      {/* MAIN LAYOUT */}

      {/* leftside */}
      <div className="flex flex-col gap-4 ">
        <header className="h-15 pb-3">
          <div className="flex flex-row ">
            <div className=" initial-logo font-serif text-2xl">E</div>
            <div className="relative -left-2.5 initial-logo font-serif text-2xl">
              G
            </div>
            <img
              className="relative -scale-x-100"
              src="../../public/image/knight.png"
              alt="Logo"
              width={35}
              height={35}
            />
          </div>

          <div className=" font-serif text-[9px] leading-tight tracking-wide ">
            <p className=" initial-logo text-blue-950 font-medium text-[10px] ">
              EmelGabb
            </p>
            <p className=" emelgabb-txt text-blue-950 font-medium text-[10px]">
              Trading System
            </p>
          </div>
        </header>
        {/* left side  */}
        {/* cashier info */}
        <div className=" hidden md:flex flex-1 pl-4  pt-4 rounded-2xl  bg-[#0E172C]  ">
          <div className="grid grid-cols-3 gap-2 text-[11px] w-full  text-gray-400">
            <div className="grid-col-2 p-1.5 pb-10">
              <p className="font-sans font-extrabold text-lg">Cash Details</p>
              <div className="grid  grid-rows-3  ml-2 mt-2   ">
                <div className="mt-2 text-sm">
                  Cash Spend :
                  <span className="ml-2 text-sm text-gray-700">0.00</span>
                </div>
                <div className="mt-2 text-sm">
                  Total Cash Today :
                  <span className="ml-2 text-sm text-gray-700">100,000.00</span>
                </div>
                <div className="mt-2 text-sm">
                  Cash On Hand :
                  <span className="ml-2 text-sm text-gray-700">100,000.00</span>
                </div>
              </div>
            </div>
            <div className="grid-col-2 p-1.5 ">
              <p className="font-sans font-extrabold text-lg">Cashier Info</p>
              <div className="mt-2 ml-2.5 text-sm">
                Cashier:<span className="ml-2 text-gray-700">Glenn</span>
              </div>
              <div className="mt-2 ml-2.5 text-sm">
                Weigher:<span className="ml-2 text-gray-700">Mak</span>
              </div>
            </div>

            <div className="grid-col-2 p-1.5 ">
              <p className="font-sans font-extrabold text-lg">Customer Info</p>
              <div className="mt-2 ml-2.5 text-sm">
                Customer:<span className="ml-2 text-gray-700">John</span>
              </div>
              <div className="mt-2 ml-2.5 text-sm">
                Status:
                <span className="ml-2 text-gray-700 text-sm ">Regular</span>
              </div>
            </div>
          </div>
        </div>

        {/* scrap btn search section */}
        <div className=" flex-3 rounded-2xl col-span-5 bg-[#0E172C]   ">
          <div className="grid grid-cols-6">
            <div className="ml-15 mt-14 flex h-10 col-span-5 overflow-hidden rounded-xl border border-blue-200 ">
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
      </div>
      {/* rightside */}
      <div className="flex flex-col gap-4 ">
        <div className=" flex-2 border-2 p-4 rounded-2xl col-span-5  bg-[#02050a]   ">
          <div className=" md:h-40px mt-2">
            {/* <div className="grid grid-cols-[24px_1fr_0.7fr_0.8fr_0.8fr] border-b  border-gray-300 text-[17px] text-cyan-50">
              <div></div>

              <div className="border-r px-2 pl-10">Item</div>
              <div className="border-r px-2">Qty</div>
              <div className="border-r px-2">Price</div>
              <div className="px-2">Total</div>
            </div> */}

            {/* <div className="max-h-50 min-h-27.5 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[24px_1fr_0.7fr_0.8fr_0.8fr] border-b border-gray-200 text-[18px] text-green-200"
                >
                  <button
                    onClick={() => removeProduct(item.id)}
                    className="flex items-center justify-center text-red-400 hover:text-red-600"
                    title="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="border-r px-2 py-1 pl-10">{item.name}</div>

                  <div className="border-r px-2 py-1">{item.qty}</div>

                  <div className="border-r px-2 py-1">
                    {formatMoney(item.price)}
                  </div>

                  <div className="px-2 py-1">
                    {formatMoney(item.qty * item.price)}
                  </div>
                </div>
              ))}
            </div> */}

            {/* TOTAL */}
            {/* <div className="mt-2 flex justify-end border-t border-gray-300 pt-2 text-[20px]">
              <span className="mr-4 text-blue-400">Total :</span>

              <strong className="mr-2 text-blue-500">
                {formatMoney(total)}
              </strong>
            </div> */}
            <TableContainer
              component={Paper}
              sx={{
                backgroundColor: "#02050a",
                overflowX: "hidden",
                maxHeight: 400,
                "& .MuiTableCell-head": {
                  color: "#E9C46A",
                },
                "&::-webkit-scrollbar": {
                  width: "8px", // Width of vertical scrollbar
                },
              }}
            >
              <Table
                stickyHeader
                sx={{
                  minWidth: 700,
                }}
                aria-label="spanning table"
              >
                <TableHead
                  sx={{
                    "& .MuiTableCell-stickyHeader": {
                      backgroundColor: "#080D1B",
                      color: "#E9C46A",
                    },
                  }}
                >
                  <TableRow>
                    <TableCell align="center">Remove Item</TableCell>
                    <TableCell align="center">Item</TableCell>
                    <TableCell align="center">Qty(kg)</TableCell>
                    <TableCell align="center">Price</TableCell>
                    <TableCell align="center">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody
                  sx={{ "& .MuiTableCell-root": { color: "#E9C46A" } }}
                >
                  {cart.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell align="center">
                        <button
                          onClick={() => removeProduct(item.id)}
                          className=" text-red-400 hover:text-red-600"
                          title="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </TableCell>
                      <TableCell align="center">{item.name}</TableCell>
                      <TableCell align="center">{item.qty}</TableCell>
                      <TableCell align="center" component="th" scope="row">
                        {formatMoney(item.price)}
                      </TableCell>
                      <TableCell align="center">
                        {formatMoney(item.qty * item.price)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter
                  sx={{
                    position: "sticky",
                    bottom: 0,
                    zIndex: 2,
                    backgroundColor: "#080D1B", // Solid background prevents rows from bleeding through
                    "& .MuiTableCell-footer": {
                      color: "#F8F5F0",
                      fontWeight: "bold",
                      borderTop: "2px solid #cbd5e1",
                    },
                  }}
                >
                  <TableRow>
                    <TableCell colSpan={4} align="right">
                      <strong>Total:</strong>
                    </TableCell>
                    <TableCell align="center">
                      <strong>{formatMoney(total)}</strong>
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>
          </div>
        </div>

        <div className=" flex-3 border-2 rounded-2xl col-span-5  bg-[#0E172C]  "></div>
      </div>
    </main>
  );
}

// // <main className="min-h-screen border-2 border-amber-400 bg-white text-[#242424] p-4 md:p-6 ">
//       {/* MAIN LAYOUT */}
//       <div className="grid m-auto grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr]">
//         {/* LEFT SECTION */}
//         <section className="flex min-w-0 flex-col">
//           {/* HEADER */}
//           <header className="flex flex-row-reverse md:flex-row  padding-2 h-20 ">
//             <div className=" ">
//               <div className="flex flex-row ">
//                 <div className=" flex initial-logo font-serif text-2xl">EG</div>
//                 <div className="ml-2">
//                   <img
//                     className="relative -scale-x-100"
//                     src="../../public/image/knight.png"
//                     alt="Logo"
//                     width={35}
//                     height={35}
//                   />
//                 </div>
//               </div>

//               <div className=" font-serif text-[9px] leading-tight tracking-wide ">
//                 <p className="  text-blue-950 font-semibold emelgabb-text">
//                   EmelGabb
//                 </p>
//                 <p className=" text-blue-950 text-[9px] emelgabb-text">
//                   Trading System
//                 </p>
//               </div>
//             </div>
//           </header>

//           {/* BUSINESS INFORMATION */}
//           <div className="hidden mt-8 md:grid grid-cols-2 gap-x-6 gap-y-5 text-[11px] text-gray-400">
//             <div>
//               Cash Spend :<span className="ml-2 text-gray-700">0.00</span>
//             </div>

//             <div>
//               Weigher : Glenn<span className="ml-2 text-gray-700"></span>
//             </div>

//             <div>
//               Cash On Hand :
//               <span className="ml-2 text-gray-700">
//                 {formatMoney(cashReceived)}
//               </span>
//             </div>

//             <div>
//               Customer : Albert<span className="ml-2 text-gray-700"></span>
//             </div>

//             <div>
//               Total Cash Today :
//               <span className="ml-2 text-gray-700">{formatMoney(total)}</span>
//             </div>
//           </div>

//           {/* SEARCH */}
// <div className="mt-14 flex h-11 overflow-hidden rounded-full border border-[#15274d]">
//   <div className="flex w-14 items-center justify-center">
//     <Search size={22} strokeWidth={1.3} />
//   </div>

//   <input
//     type="text"
//     placeholder="Search product..."
//     value={search}
//     onChange={(e) => setSearch(e.target.value)}
//     className="min-w-0 flex-1 border-l border-gray-200 px-3 text-xs outline-none"
//   />

//   <button
//     onClick={() => setSearch("")}
//     className="w-32 border-l border-gray-200 text-xs transition hover:bg-gray-50"
//   >
//     Search
//   </button>
// </div>

//           {/* PRODUCT GRID */}
//           <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
//             {commonItem.map((commonProduct) => (
//               <button
//                 key={commonProduct.id}
//                 onClick={() => addProduct(commonProduct)}
//                 className="flex h-13 rounded-b-2xl items-center justify-center bg-blue-950  shadow-blue-900
//                  border-b-blue-950   text-[15px] text-amber-300 transition hover:border-[#15274d] hover:bg-gray-50 active:scale-95"
//               >
//                 {commonProduct.name}
//               </button>
//             ))}

//             {commonItem.length === 0 && (
//               <p className="col-span-full py-8 text-center text-xs text-gray-400">
//                 No products found.
//               </p>
//             )}
//           </div>
//         </section>

//         {/* RIGHT SECTION */}
//         <section className="flex min-w-0 flex-col">
//           {/* TRANSACTION RECEIPT */}
//           <div className="relative min-h-57.5 rounded-xl border border-gray-300 px-5 py-6 sm:px-8">
//             {/* DATE TABS */}
//             <div className="absolute -left-3 top-3 flex flex-col overflow-hidden rounded-l-md border border-gray-300 bg-white text-[9px] text-gray-400">
//               <button className="px-1 py-1">Jan</button>
//               <button className="border-t px-1 py-1">Jan</button>
//               <button className="border-t px-1 py-1 text-red-400">+</button>
//             </div>

//             {/* TABLE */}

//           {/* CALCULATOR SECTION */}
//           <div className="mt-5 grid flex-1 grid-cols-[1fr_100px] gap-5 sm:grid-cols-[1fr_110px]">
//             {/* NUMBER PAD */}
//             <div className="grid grid-cols-3 content-center gap-x-3 gap-y-4 border-r border-gray-100 pr-4 sm:px-4">
//               {[
//                 "7",
//                 "8",
//                 "9",
//                 "4",
//                 "5",
//                 "6",
//                 "1",
//                 "2",
//                 "3",
//                 "0",
//                 "00",
//                 ".",
//               ].map((number) => (
//                 <button
//                   key={number}
//                   onClick={() => handleKeypad(number)}
//                   className="h-11.5 border-b border-gray-200 text-sm transition hover:bg-gray-50 active:bg-gray-100"
//                 >
//                   {number}
//                 </button>
//               ))}
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="flex flex-col justify-center gap-3">
//               <button
//                 onClick={() => handleKeypad("backspace")}
//                 className="flex h-18 items-center justify-center rounded-[20px] border border-gray-400 text-[#15274d] transition hover:bg-gray-50"
//                 title="Backspace"
//               >
//                 <Delete size={30} />
//               </button>

//               <button
//                 onClick={handleEnter}
//                 className="h-19.5 rounded-[20px] border border-sky-200 text-lg tracking-wide text-[#15274d] transition hover:bg-sky-50"
//               >
//                 Enter
//               </button>

//               <button
//                 onClick={handlePrint}
//                 className="flex h-11 items-center justify-center gap-2 rounded-[18px] border border-red-300 text-sm text-gray-500 transition hover:bg-red-50"
//               >
//                 <Printer size={15} />
//                 Print
//               </button>
//             </div>
//           </div>
//         </section>
//       </div>
