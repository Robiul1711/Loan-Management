import React, { useState } from "react";
import { Radio, Table } from "antd";

// Define columns with conditional status rendering
const columns = [
  {
    title: "Type",
    dataIndex: "loan_purpose",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Amount",
    dataIndex: "total_amount",
    render: (amount) => amount.toLocaleString(),
  },
  {
    title: "Date",
    dataIndex: "loan_issue_date",
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status) => {
      let bgColor = "";

      switch (status.toLowerCase()) {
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
        <span className={`px-2 py-2 rounded-[8px] ${bgColor}`}>{status}</span>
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
    status: "Approved",
  },
  {
    key: "2",
    name: "Jim Green",
    amount: 1300,
    date: "12-09-25",
    status: "Repaid",
  },
  {
    key: "3",
    name: "Joe Black",
    amount: 1400,
    date: "12-09-25",
    status: "Approved",
  },
  {
    key: "4",
    name: "Disabled User",
    amount: 1500,
    date: "12-09-25",
    status: "Pending",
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


const LoanStatus = ({ loanData }) => {
  const [selectionType, setSelectionType] = useState("checkbox");

  return (
    <div className="border p-6 rounded-2xl w-full bg-white shadow-sm">
      <div>
        <p className="text-lg text-Primary font-bold">Loan Status</p>
        <Radio.Group
          onChange={(e) => setSelectionType(e.target.value)}
          value={selectionType}
          className="mt-2"
        />
      </div>

      <div className="mt-4">
        <Table
          rowSelection={Object.assign({ type: selectionType }, rowSelection)}
          columns={columns}
          dataSource={loanData}
          pagination={false}
          scroll={{ y: 300, x: "max-content" }} // ✅ scroll inside with fixed height
          className="overflow-y-auto"
        />
      </div>
    </div>
  );
};


export default LoanStatus;
