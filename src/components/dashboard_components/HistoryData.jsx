import React, { useState, useEffect } from "react";
import { Radio, Table, Pagination } from "antd";
import { useHistoryDataHook } from "@/hooks/CMSHooks";
import { Link } from "react-router-dom";

// Define table columns
const columns = [
  {
    title: "Type",
    dataIndex: "loan_purpose",
    render: (text) => <span>{text}</span>,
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
        className={`px-2 py-1 rounded text-xs font-medium ${
          status === "completed"
            ? "bg-green-100 text-green-800"
            : status === "repayment"
            ? "bg-blue-100 text-blue-800"
            : status === "review"
            ? "bg-yellow-100 text-yellow-800"
            : status === "pending"
            ? "bg-orange-100 text-orange-700"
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
          View
        </span>
      </Link>
    ),
  },
];

const rowSelection = {
  onChange: (selectedRowKeys, selectedRows) => {
    console.log("selectedRowKeys:", selectedRowKeys, "selectedRows:", selectedRows);
  },
};

const HistoryData = () => {
  const [selectionType, setSelectionType] = useState("checkbox");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  // Pass page parameter to hook (modify your hook to accept it)
  const { data: historyData, isLoading, isError, refetch } = useHistoryDataHook(currentPage);

  // Handle pagination changes
  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  // Re-fetch data when page changes
  useEffect(() => {
    refetch?.();
  }, [currentPage, pageSize]);

  // Transform API data
  const transformedData =
    historyData?.data?.map((item) => ({
      key: item.id.toString(),
      id: item.id,
      loan_purpose: item.loan_purpose,
      total_amount: item.total_amount,
      loan_issue_date: item.loan_issue_date,
      payment_close_date: item.payment_close_date,
      status: item.status,
      created_at: item.created_at,
    })) || [];

  const pagination = historyData?.pagination || {};
  const totalItems = pagination.total || 0;

  if (isLoading) {
    return (
      <div className="border py-6 px-2 sm:px-6 rounded-2xl w-full bg-white shadow-sm text-center">
        Loading history data...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="border py-6 px-2 sm:px-6 rounded-2xl w-full bg-white shadow-sm text-center text-red-500">
        Error loading history data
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
        />
      </div>

      <Table
        rowSelection={{ type: selectionType, ...rowSelection }}
        columns={columns}
        dataSource={transformedData}
        pagination={false}
        scroll={{ x: "max-content" }}
        loading={isLoading}
      />

      {/* Pagination */}
      {totalItems > 0 && (
        <div className="mt-4 flex justify-end">
          <Pagination
            current={pagination.current_page || currentPage}
            pageSize={pagination.per_page || pageSize}
            total={pagination.total}
            onChange={handlePageChange}
            showSizeChanger={false}
            showQuickJumper
            showTotal={(total, range) =>
              `${range[0]}-${range[1]} of ${total} items`
            }
          />
        </div>
      )}
    </div>
  );
};

export default HistoryData;
