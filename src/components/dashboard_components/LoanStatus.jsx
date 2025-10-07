import React, { useState } from "react";
import { Radio, Table } from "antd";

const columns = [
  {
    title: "Type",
    dataIndex: "loan_purpose",
    render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    responsive: ["xs", "sm", "md", "lg", "xl"], // visible on all screens
  },
  {
    title: "Amount",
    dataIndex: "total_amount",
    render: (amount) => (
      <span className="text-gray-700">{amount?.toLocaleString()}</span>
    ),
    responsive: ["sm", "md", "lg", "xl"], // hide on very small screens
  },
  {
    title: "Date",
    dataIndex: "loan_issue_date",
    responsive: ["sm", "md", "lg", "xl"], // hide on very small screens
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status) => {
      let bgColor = "";

      switch (status?.toLowerCase()) {
        case "completed":
          bgColor = "bg-red-100 text-red-700";
          break;
        case "review":
          bgColor = "bg-yellow-100 text-yellow-800";
          break;
        case "repayment":
          bgColor = "bg-green-100 text-green-800";
          break;
        default:
          bgColor = "bg-gray-100 text-gray-800";
      }

      return (
        <span className={`px-3 py-1 rounded-[8px] text-sm ${bgColor}`}>
          {status}
        </span>
      );
    },
  },
];

const LoanStatus = ({ loanData }) => {
  const [selectionType, setSelectionType] = useState("checkbox");

  return (
    <div className="border p-4 sm:p-6 rounded-2xl w-full bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-lg sm:text-xl font-semibold text-[#1F2937]">
          Loan Status
        </p>
        <Radio.Group
          onChange={(e) => setSelectionType(e.target.value)}
          value={selectionType}
          className="text-sm"
        />
      </div>

      {/* Table */}
      <div className="mt-4 w-full ">
        <Table
          rowSelection={Object.assign({ type: selectionType }, {
            onChange: (selectedRowKeys, selectedRows) =>
              console.log("selected:", selectedRows),
          })}
          columns={columns}
          dataSource={loanData}
          pagination={false}
          scroll={{ x: 600, y: 300 }}
          className="min-w-[600px]" // ensures proper scroll on mobile
        />
      </div>
    </div>
  );
};

export default LoanStatus;
