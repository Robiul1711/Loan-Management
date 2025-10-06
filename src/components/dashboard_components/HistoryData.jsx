import React, { useState } from "react";
import { Radio, Table, Pagination } from "antd";
import { useHistoryDataHook } from "@/hooks/CMSHooks";
import { Link } from "react-router-dom";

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
    render: (amount) => `$${parseFloat(amount).toLocaleString()}`,
  },
  {
    title: "Loan Issue Date",
    dataIndex: "loan_issue_date",
    render: (date) => date || "N/A",
  },
  {
    title: "Payment Close Date",
    dataIndex: "payment_close_date",
    render: (date) => date || "N/A",
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status) => (
      <span
        className={`px-2 py-1 rounded text-xs font-medium ${status === "completed"
          ? "bg-green-100 text-green-800"
          : status === "repayment"
            ? "bg-blue-100 text-blue-800"
            : status === "review"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-gray-100 text-gray-800"
          }`}
      >
        {status}
      </span>
    ),
  },
  {
    title: "Action",
    dataIndex: "id",
    render: (id) => (
      <Link to={`/dashboard/loan-details/${id}`}>
        <span className="underline text-lg cursor-pointer hover:text-blue-800 transition">
          view
        </span>
      </Link>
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

const HistoryData = () => {
  const [selectionType, setSelectionType] = useState("checkbox");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data: historyData, isLoading, isError } = useHistoryDataHook();

  // Handle page change
  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    if (size !== pageSize) {
      setPageSize(size);
    }
  };

  // Transform API data to match table format
  const transformedData = historyData?.data?.map((item) => ({
    key: item.id.toString(),
    id: item.id,
    loan_purpose: item.loan_purpose,
    total_amount: item.total_amount,
    loan_issue_date: item.loan_issue_date,
    payment_close_date: item.payment_close_date,
    status: item.status,
    created_at: item.created_at,
  })) || [];

  // Calculate pagination data
  const paginationData = historyData?.pagination || {};
  const totalItems = paginationData.total || 0;

  if (isLoading) {
    return (
      <div className="border py-6 px-2 sm:px-6 rounded-2xl w-full bg-white shadow-sm">
        <div className="text-center">Loading history data...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="border py-6 px-2 sm:px-6 rounded-2xl w-full bg-white shadow-sm">
        <div className="text-center text-red-500">
          Error loading history data
        </div>
      </div>
    );
  }

  return (
    <div className="border py-6 px-2 sm:px-6 rounded-2xl w-full bg-white shadow-sm overflow-x-auto">
      <div className="mb-4">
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
        dataSource={transformedData}
        pagination={false}
        responsive
        scroll={{ x: "max-content" }}
        loading={isLoading}
      />

      {/* Custom Pagination */}
      {totalItems > 0 && (
        <div className="mt-4 flex justify-end">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={totalItems}
            onChange={handlePageChange}
            onShowSizeChange={handlePageChange}
            showSizeChanger
            showQuickJumper
            showTotal={(total, range) =>
              `${range[0]}-${range[1]} of ${total} items`
            }
            pageSizeOptions={["10", "20", "50", "100"]}
          />
        </div>
      )}
    </div>
  );
};

export default HistoryData;