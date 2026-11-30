"use client";
import { Table, TableProps } from "antd";
import { format } from "date-fns";
import { useGetAllUsersQuery } from "@/redux/api/authApi";

type TDataType = {
  _id: string;
  name?: string;
  email: string;
  createdAt?: string;
  role: string;
};

const RecentUser = () => {
  const { data, isLoading, isError } = useGetAllUsersQuery({
    limit: 5,
    page: 1,
    fields: "name email role createdAt",
  });
  const users: TDataType[] = data?.data?.data || [];

  const columns: TableProps<TDataType>["columns"] = [
    {
      title: "Serial",
      render: (_value, _record, index) => `#${index + 1}`,
    },
    {
      title: "Name",
      dataIndex: "name",
      render: (value) => value || "N/A",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      render: (value) => (
        <p>{value ? format(new Date(value), "dd MMM, yyyy") : "N/A"}</p>
      ),
    },
    {
      title: "Account Type",
      dataIndex: "role",
      render: (value) => <span className="capitalize">{value}</span>,
    },
  ];

  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-primary-white">
        Recent Users
      </h2>
      {isError ? (
        <p className="py-8 text-center text-red-500">
          Failed to load users. Please try again later.
        </p>
      ) : (
        <Table
          pagination={false}
          loading={isLoading}
          columns={columns}
          dataSource={users}
          rowKey="_id"
          locale={{ emptyText: "No users found" }}
          scroll={{ x: "max-content" }}
        ></Table>
      )}
    </div>
  );
};

export default RecentUser;
