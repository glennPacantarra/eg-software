// const handleSelect = (item) => {
//   onSelectProduct(item); // SEND DATA TO CASHIER
//   setSearch("");
//   setResults([]);
// };

// const addProduct = (product) => {
//   setCart((current) => {
//     const existing = current.find((item) => item.id === product.id);

//     if (existing) {
//       return current.map((item) =>
//         item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
//       );
//     }

//     return [
//       ...current,
//       {
//         ...product,
//         qty: 1,
//       },
//     ];
//   });
// };
