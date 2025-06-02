import React, { useState } from "react";
import { Radio, Table } from "antd";

// Define columns with conditional status rendering
const columns = [
  {
    title: "Type",
    dataIndex: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Amount",
    dataIndex: "amount",
    render: (amount) => amount.toLocaleString(),
  },
  {
    title: "Date",
    dataIndex: "date",
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status) => {
      let bgColor = "";

      switch (status.toLowerCase()) {
        case "due":
          bgColor = "bg-[#FBF2E5] text-[#734B12]";
          break;
        case "repayment":
          bgColor = "bg-blue-100 text-blue-700";
          break;
        default:
          bgColor = "bg-gray-100 text-gray-800";
      }

      return (
        <span className={`px-3 py-1 rounded-[8px]  ${bgColor}`}>{status}</span>
      );
    },
  },
];

// Sample table data
const data = [
  {
    key: "1",
    name: "John Brown",
    amount: 1300,
    date: "12-09-25",
    status: "Repayment",
  },
  {
    key: "2",
    name: "Jim Green",
    amount: 1999,
    date: "12-09-25",
    status: "Due",
  },
  {
    key: "3",
    name: "Joe Black",
    amount: 8222,
    date: "12-09-25",
    status: "Repayment",
  },
  {
    key: "4",
    name: "Disabled User",
    amount: 1199,
    date: "12-09-25",
    status: "Due",
  },
];

// Row selection config
const rowSelection = {
  onChange: (selectedRowKeys, selectedRows) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      "selectedRows: ",
      selectedRows
    );
  },
};

const UpcomingDates = () => {
  const [selectionType, setSelectionType] = useState("checkbox");

  return (
    <div className="border p-6 rounded-2xl w-full bg-white shadow-sm overflow-x-auto">
      <div className="">
        <p className="text-lg text-Primary font-bold">Upcoming Dates</p>
        <Radio.Group
          onChange={(e) => setSelectionType(e.target.value)}
          value={selectionType}
          className="mt-2"
        >
          {/* Radio buttons can be added here if needed */}
        </Radio.Group>
      </div>

      <Table
        rowSelection={Object.assign({ type: selectionType }, rowSelection)}
        columns={columns}
        dataSource={data}
        pagination={false}
        responsive
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default UpcomingDates;
