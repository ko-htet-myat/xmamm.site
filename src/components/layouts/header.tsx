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
    <nav className=" bg-old-news text-gray-500 border-b border-black/10">
      <div className=" container flex items-center justify-between min-h-20 border-x border-black/10">
        <h3 className=" text-black/90 font-bold text-lg lg:text-xl">
          <Link to={"/"}>P.</Link>
        </h3>
        <NavigationMenu.Root className={" hidden lg:block"}>
          <NavigationMenu.List className="relative flex gap-5">
            {menus.map((data) => (
              <NavigationMenu.Item key={data.title} className={" hover:text-black/90"}>
                <Link to={data.link}>{data.title}</Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <MobileMenu />
      </div>
    </nav>
  );
}
