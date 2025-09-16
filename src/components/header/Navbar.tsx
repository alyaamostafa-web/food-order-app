"use client";

import { Pages, Routes } from "@/constants/enums";
import { Button, buttonVariants } from "../ui/button";
import { useState } from "react";
import { Menu, XIcon } from "lucide-react";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const links = [
    { id: crypto.randomUUID(), title: "menu", href: Routes.MENU },
    { id: crypto.randomUUID(), title: "about", href: Routes.ABOUT },
    {
      id: crypto.randomUUID(),
      title: "contact",
      href: Routes.CONTACT,
    },
    {
      id: crypto.randomUUID(),
      title: "login",
      href: `${Routes.AUTH}/${Pages.LOGIN}`,
    },
  ];
  return (
    <nav className="flex-1 flex justify-end ">
      <Button
        variant={"secondary"}
        size={"sm"}
        className="lg:hidden"
        onClick={() => setOpenMenu(true)}
      >
        <Menu className="!h-6 !w-6" />
      </Button>
      <ul
        className={`fixed lg:static ${
          openMenu ? "left-0 z-50" : "-left-full"
        } top-0 px-10 py-20 lg:p-0 bg-background lg:bg-transparent transition-all duration-200 h-full lg:h-auto flex flex-col lg:flex-row w-full lg:w-auto items-start lg:items-center gap-10`}
      >
        <Button
          variant={"secondary"}
          size={"sm"}
          className="absolute right-10 top-10 lg:hidden"
          onClick={() => setOpenMenu(false)}
        >
          <XIcon className="!h-6 !w-6" />
        </Button>
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={`/${link.href}`}
              className={`${
                link.href === `${Routes.AUTH}/${Pages.LOGIN}`
                  ? `${buttonVariants({ size: "lg" })} !px-8 !rounded-full`
                  : "text-accent hover:text-primary duration-200 transition-colors"
              }  font-semibold`}
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Navbar;
