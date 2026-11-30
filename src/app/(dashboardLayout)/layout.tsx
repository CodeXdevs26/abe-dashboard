"use client";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import { Layout } from "antd";
import { ReactNode, useState } from "react";

const { Content } = Layout;

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100dvh" }} hasSider>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <Layout className="min-w-0">
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed}></Navbar>
        <Content className="min-w-0 flex-1 rounded-tl-lg p-4 md:p-6 bg-primary-black">
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
