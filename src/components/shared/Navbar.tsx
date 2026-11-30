"use client";
import { Button } from "antd";
import React from "react";
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { usePathname } from "next/navigation";
import Image from "@/components/shared/SafeImage";
import Link from "next/link";
import { useGetProfileQuery } from "@/redux/api/profileApi";
import userImg from "@/assets/image/userImage.png";

type TNavbarType = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
};

const titles: Record<string, string> = {
  dashboard: "Dashboard",
  "user-management": "Accounts Details",
  earnings: "Earnings",
  "add-banner": "Add Banner",
  categories: "Categories",
  "first-responder-discounts": "First Responder Discounts",
  aboutUs: "About Us",
  "privacy-policy": "Privacy Policy",
  terms: "Terms of Use",
  profile: "Profile",
};

const Navbar = ({ collapsed, setCollapsed }: TNavbarType) => {
  const { data } = useGetProfileQuery("");
  const admin = data?.data;

  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const navbarTitle = titles[segments[segments.length - 1]] || "Dashboard";

  return (
    <nav className="flex items-center justify-between gap-x-3 px-4 py-4 md:px-6">
      <div className="flex min-w-0 items-center gap-x-2">
        <Button
          type="text"
          aria-label="Toggle menu"
          icon={
            collapsed ? (
              <IoMenu size={32} color="#000" />
            ) : (
              <RxCross2 size={32} color="#000" />
            )
          }
          onClick={() => setCollapsed(!collapsed)}
        />
        <h1 className="truncate text-xl font-bold md:text-2xl">{navbarTitle}</h1>
      </div>
      <Link href={"/dashboard/profile"} className="shrink-0">
        <div className="flex items-center gap-x-3 rounded-full">
          <Image
            src={admin?.image || userImg}
            fallbackSrc={userImg}
            alt="admin profile"
            width={48}
            height={48}
            className="h-[48px] w-[48px] rounded-full object-cover"
          />
          <h4 className="hidden text-base font-medium sm:block">
            {admin?.name?.split(" ")[0]}
          </h4>
        </div>
      </Link>
    </nav>
  );
};

export default Navbar;
