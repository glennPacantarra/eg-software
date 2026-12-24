import "../styles/Cashier.css";
import SearchBox from "./SearchBox";
import CashierDetails from "./CashierDetails";
import Cart from "./Cart";
import Numpad from "./Numpad";
import Footer from "./Footer";
import Header from "./Header";
export default function Cashier() {
  return (
    <div className="grid  grid-cols-2 grid-rows-10 gap-8 p-5 max-h-screen border border-amber-800  text-[#242424] ">
      <Header />
      <CashierDetails />
      <SearchBox />
      <Cart />
      <Footer />
    </div>
  );
}
