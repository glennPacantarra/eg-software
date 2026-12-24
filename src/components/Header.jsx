export default function Header() {
  return (
    <header className="p-3 grid h-15 pb-3 ">
      <div className="grid grid-cols-3 w-20 ">
        <div className=" initial-logo font-serif  text-xl">E</div>
        <div className="relative -left-5  initial-logo font-serif text-xl">
          G
        </div>
        <div className="">
          <img
            className="relative -left-5 top-1  -scale-x-100 "
            src="../../public/image/knight.png"
            alt="Logo"
          />
        </div>
      </div>

      <div className=" relative bottom-1 leading-tight tracking-wide ">
        <p className=" initial-logo text-blue-950 font-medium text-[5.5px] ">
          EmelGabb
        </p>
        <p className=" emelgabb-txt text-blue-950 font-medium text-[6px]">
          Trading System
        </p>
      </div>
    </header>
  );
}
