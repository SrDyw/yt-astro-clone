import { HomeJSX } from "@/icons/Home";
import { useMenuStore } from "@/store/menuStore";
import React, { useEffect } from "react";
import MiniMenuListItem from "./MiniMenuListItem";
import { YTShortJSX } from "@/icons/YTShort";
import { YTSubscriptionJSX } from "@/icons/YTSubscription";
import { YTYouJSX } from "@/icons/YTYou";

const menuItems = [
  {
    title: "Home",
    href: "/",
    icon: HomeJSX,
  },
  {
    title: "Shorts",
    href: "/shorts",
    icon: YTShortJSX,
  },
  {
    title: "Subscriptions",
    href: "/",
    icon: YTSubscriptionJSX,
  },
  {
    title: "You",
    href: "/",
    icon: YTYouJSX,
  },
];

export default function ReactiveAsideMenu({ children }) {
  const { isEnabled, setIsEnabled } = useMenuStore((state) => state);

  return isEnabled ? (
    <>{children}</>
  ) : (
    <>
      <ul className="w-[72px] h-full flex items-center flex-col pt-[6px]">
        {menuItems.map((item, key) => (
          <MiniMenuListItem
            key={key}
            title={item.title}
            href={item.href}
            Icon={item.icon}
          />
        ))}
      </ul>
    </>
  );
}
