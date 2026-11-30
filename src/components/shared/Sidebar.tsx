"use client";
import { Menu, MenuProps } from "antd";
import Sider from "antd/es/layout/Sider";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiOutlineBarChart } from "react-icons/ai";
import { CiBadgeDollar, CiLogout } from "react-icons/ci";
import { PiUsersThreeThin } from "react-icons/pi";
import { TbSettingsCheck } from "react-icons/tb";
import { HiOutlineCircleStack } from "react-icons/hi2";
import { SlBookOpen } from "react-icons/sl";
import logoImage from "@/assets/image/logo.png";
import { useState } from "react";
import { MdOutlineAddchart } from "react-icons/md";
import { MdOutlinePolicy } from "react-icons/md";
import { MdOutlineCategory } from "react-icons/md";
import { MdOutlineLocalOffer } from "react-icons/md";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { logOut } from "@/redux/features/authSlice";
import { toast } from "sonner";

type MenuItem = Required<MenuProps>["items"][number];

type TSidebarType = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
};

const settingsKeys = ["aboutUs", "privacy-policy", "terms"];

const Sidebar = ({ collapsed, setCollapsed }: TSidebarType) => {
  const pathname = usePathname();
  const [broken, setBroken] = useState(false);
  const segments = pathname.split("/").filter(Boolean);
  const current = segments[1] || "dashboard";

  const [manualOpenKeys, setManualOpenKeys] = useState<string[] | null>(null);
  const openKeys =
    manualOpenKeys ?? (settingsKeys.includes(current) ? ["settings"] : []);

  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logOut());
    toast.success("Successfully Logout");
    window.location.href = "/login";
  };

  const onClick: MenuProps["onClick"] = (e) => {
    if (e.key === "logout") return handleLogout();
    if (broken) setCollapsed(true);
  };

  const adminNavLink: MenuItem[] = [
    {
      key: "dashboard",
      label: <Link href="/dashboard">Dashboard</Link>,
      icon: <AiOutlineBarChart size={24} />,
    },
    {
      key: "user-management",
      icon: <PiUsersThreeThin strokeWidth={1} size={24} />,
      label: <Link href="/dashboard/user-management">Accounts Details</Link>,
    },
    {
      key: "earnings",
      icon: <CiBadgeDollar strokeWidth={1} size={24} />,
      label: <Link href="/dashboard/earnings">Earnings</Link>,
    },
    {
      key: "add-banner",
      icon: <MdOutlineAddchart size={24} />,
      label: <Link href="/dashboard/add-banner">Add Banner</Link>,
    },
    {
      key: "categories",
      icon: <MdOutlineCategory size={24} />,
      label: <Link href="/dashboard/categories">Categories</Link>,
    },
    {
      key: "first-responder-discounts",
      icon: <MdOutlineLocalOffer size={24} />,
      label: (
        <Link href="/dashboard/first-responder-discounts">
          First Responder Discounts
        </Link>
      ),
    },
    {
      key: "settings",
      icon: <TbSettingsCheck size={24} />,
      label: "Settings",
      children: [
        {
          key: "aboutUs",
          icon: <HiOutlineCircleStack size={24} />,
          label: <Link href="/dashboard/aboutUs">About Us</Link>,
        },
        {
          key: "privacy-policy",
          icon: <MdOutlinePolicy size={24} />,
          label: <Link href="/dashboard/privacy-policy">Privacy Policy</Link>,
        },
        {
          key: "terms",
          icon: <SlBookOpen size={24} />,
          label: <Link href="/dashboard/terms">Terms of use</Link>,
        },
      ],
    },
    {
      key: "logout",
      icon: <CiLogout strokeWidth={0.8} size={24} />,
      label: "Logout",
    },
  ];

  return (
    <>
      {broken && !collapsed && (
        <div
          className="fixed inset-0 z-[99] bg-black/50"
          onClick={() => setCollapsed(true)}
        />
      )}
      <Sider
        trigger={null}
        collapsible
        breakpoint="lg"
        collapsedWidth={broken ? 0 : 80}
        width={250}
        collapsed={collapsed}
        onBreakpoint={(isBroken) => {
          setBroken(isBroken);
          setCollapsed(isBroken);
        }}
        className="overflow-y-auto"
        style={{
          position: broken ? "fixed" : "sticky",
          top: 0,
          left: 0,
          height: "100dvh",
          zIndex: 100,
        }}
      >
        <div className="px-4">
          <div className="flex justify-center pb-8 pt-6">
            <Image src={logoImage} alt="logoImage" priority></Image>
          </div>
          <Menu
            onClick={onClick}
            selectedKeys={[current]}
            openKeys={openKeys}
            onOpenChange={setManualOpenKeys}
            mode="inline"
            items={adminNavLink}
          />
        </div>
      </Sider>
    </>
  );
};

export default Sidebar;
