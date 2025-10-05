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
    dataIndex: "amount",
    render: (amount) => amount.toLocaleString(),
  },

  {
    title: "Due Dates",
    dataIndex: "due_date",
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

const DueDates = ({ data }) => {
  // console.log(data);

  const processedData = data?.map((item) => ({
    id: item?.id,
    amount: item?.amount,
    due_date: item?.due_date,
    loan_purpose: item?.loan?.loan_purpose, 
  }));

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
        dataSource={processedData}
        pagination={false}
        responsive
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default DueDates;
