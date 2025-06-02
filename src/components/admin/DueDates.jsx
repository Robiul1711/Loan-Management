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
    title: "Due Dates",
    dataIndex: "status",
  },
  {
    dataIndex: "view",
    render: (text) => (
      <span className="underline text-lg cursor-pointer hover:text-blue-800 transition">
        {text}
      </span>
    ),
  },
];

// Sample table data
const data = [
  {
    key: "1",
    name: "John Brown",
    amount: 2232,

    status: "12-09-25",
    view: "view",
  },
  {
    key: "2",
    name: "Jim Green",
    amount: 3342,

    status: "12-09-25",
    view: "view",
  },
  {
    key: "3",
    name: "Joe Black",
    amount: 1132,

    status: "12-09-25",
    view: "view",
  },
  {
    key: "4",
    name: "Disabled User",
    amount: 7799,

    status: "12-09-25",
    view: "view",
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

const DueDates = () => {
  const [selectionType, setSelectionType] = useState("checkbox");

  return (
    <div className="border p-6 rounded-2xl w-full bg-white shadow-sm overflow-x-auto">
      <div className="">
        <p className="text-lg text-Primary font-bold">Due Dates</p>
        <Radio.Group
          onChange={(e) => setSelectionType(e.target.value)}
          value={selectionType}
          className="mt-2"
        ></Radio.Group>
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

export default DueDates;
