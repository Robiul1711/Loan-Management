import React from "react";
import { GoArrowUpRight } from "react-icons/go";

const expenses = [
  { category: "Family", amount: "$1.300" },
  { category: "Home", amount: "$1.300" },
  { category: "Gas", amount: "$1.300" },
  { category: "Family", amount: "$1.300" },
];

const MyTotalLoans = ({ data }) => {
  console.log(data)
  return (
    <div className="border p-6 rounded-2xl w-full bg-white shadow-sm">
      <div className="flex items-center justify-between text-Primary">
        <p className="text-lg font-bold">My Total Loans</p>
        <h1 className="text-xl md:text-3xl font-bold">${data?.total_loans}</h1>
      </div>

      <div className="mt-6">
        {data?.loans_list?.map((expense, index) => (
          <div
            key={index}
            className="flex justify-between items-center py-4 border-b text-Secondary 
                         hover:bg-gray-50 hover:shadow-sm hover:-mx-2 hover:px-2 
                         transition-all duration-200 ease-in-out cursor-pointer
                         group"
          >
            <span className="font-medium group-hover:text-Primary transition-colors">
              {expense.loan_purpose}
            </span>
            <span className="font-semibold group-hover:text-green-600 transition-colors">
              {expense.total_amount}
            </span>
            <span>
              <GoArrowUpRight
                className="text-3xl p-1 rounded-full border 
                                     group-hover:bg-Primary group-hover:text-white 
                                     transition-colors duration-200"
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTotalLoans;
