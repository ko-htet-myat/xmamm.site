import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { Link } from "@tanstack/react-router";
import MobileMenu from "./mobile-menu";

const menus = [
  {
    title: "Home",
    link: "https://github.com/mui/base-ui",
  },
  {
    title: "About Me",
    link: "https://github.com/mui/base-ui",
  },
  {
    title: "Works",
    link: "https://github.com/mui/base-ui",
  },
  {
    title: "Services",
    link: "https://github.com/mui/base-ui",
  },
];

export default function Header() {
  return (
    <nav className="sticky top-0 z-[60] h-[var(--mobile-nav-height)] border-b border-black/10 bg-gray-50 text-gray-500 lg:static lg:z-auto lg:h-auto lg:py-4">
      <div className=" hidden lg:block left-0 w-full absolute border-b border-black/10"></div>
      <div className=" container flex h-full items-center justify-between border-x border-black/10 lg:h-auto">
        <h3 className=" text-black/90 font-bold text-lg lg:text-xl">
          <Link to={"/"}>P.</Link>
        </h3>
        <NavigationMenu.Root className={" hidden lg:block"}>
          <NavigationMenu.List className="relative flex gap-5">
            {menus.map((data) => (
              <NavigationMenu.Item
                key={data.title}
                className={
                  " hover:text-black/90 py-3 px-5 border-x border-black/10 font-light uppercase"
                }
              >
                <Link to={data.link}>{data.title}</Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <MobileMenu />
      </div>
      <div className=" hidden lg:block left-0 w-full absolute border-b border-black/10"></div>
    </nav>
  );
}
