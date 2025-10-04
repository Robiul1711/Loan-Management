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
    title: "Payment Issue Date",
    dataIndex: "loan_issue_date",
  },
  {
    title: "Payment Close Date",
    dataIndex: "payment_close_date",
  },
];

// Sample table data
const data = [
  {
    key: "1",
    name: "John Brown",
    amount: 1132,
    loans: "12-09-25",
    status: "12-09-25",
  },
  {
    key: "2",
    name: "Jim Green",
    amount: 2242,
    loans: "12-09-25",
    status: "12-09-25",
  },
  {
    key: "3",
    name: "Joe Black",
    amount: 3332,
    loans: "12-09-25",
    status: "12-09-25",
  },
  {
    key: "4",
    name: "Disabled User",
    amount: 1199,
    loans: "12-09-25",
    status: "12-09-25",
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

const HistoryOfPastLoans = ({ loanData }) => {
  const [selectionType, setSelectionType] = useState("checkbox");

  return (
    <div className="border p-6 rounded-2xl w-full bg-white shadow-sm overflow-x-auto">
      <div className="">
        <p className="text-lg text-Primary font-bold">
          History of past loans and payments
        </p>
        <Radio.Group
          onChange={(e) => setSelectionType(e.target.value)}
          value={selectionType}
          className="mt-2"
        ></Radio.Group>
      </div>

      <Table
        rowSelection={Object.assign({ type: selectionType }, rowSelection)}
        columns={columns}
        dataSource={loanData}
        pagination={false}
        responsive
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default HistoryOfPastLoans;
