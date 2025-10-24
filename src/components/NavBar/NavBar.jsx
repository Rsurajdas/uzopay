import NavItem from "./NavItem";
import NavList from "./NavList";

export default function NavBar() {
  return (
    <header className="mt-[2rem] relative">
      <img
        src="./assets/images/Nav-bg.png"
        alt="nav-bg"
        className="absolute -bottom-[200%] left-1/2 -translate-x-1/2 pointer-events-none select-none z-0"
      />
      <img
        src="./assets/images/line-shape.png"
        alt="nav-shape"
        className="absolute top-0 -z-1"
      />
      <div className="w-[96rem] outline outline-brand-blue -outline-offset-[1px] rounded-[8rem] py-[1.5rem] mx-auto my-0 px-[3.5rem] h-[7.6rem] flex items-center justify-between shadow-nav backdrop-blur-[8rem] bg-[#0F0F101A]">
        <h3 className="font-bold text-[2rem]/[1] -tracking-[3%]">
          U<span className="italic font-arimo">z</span>
          OPay
        </h3>
        <nav className="">
          <NavList>
            <NavItem text="Home" isActive={true} />
            <NavItem text="AI Banking" isActive={false} />
            <NavItem text="Payment" isActive={false} />
            <NavItem text="Payout" isActive={false} />
            <NavItem text="Payroll" isActive={false} />
            <NavItem text="Contact Us" isActive={false} />
          </NavList>
        </nav>
      </div>
    </header>
  );
}
