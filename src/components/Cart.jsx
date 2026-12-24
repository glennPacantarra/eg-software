import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableContainer,
  TableRow,
  Paper,
  TableFooter,
} from "@mui/material";
import { useMemo, useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

export default function Cart() {
  const [cart, setCart] = useState([
    { id: 101, name: "Baktol", qty: 6, price: 10 },
    { id: 102, name: "Tapa", qty: 10, price: 9 },
    { id: 103, name: "Tanso", qty: 0.1, price: 700 },
  ]);
  const removeProduct = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };
  const formatMoney = (value) =>
    Number(value).toLocaleString("en-PH", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty * item.price, 0),
    [cart],
  );
  return (
    <div className=" md:h-40px mt-2">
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
          <TableBody sx={{ "& .MuiTableCell-root": { color: "#E9C46A" } }}>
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
  );
}
