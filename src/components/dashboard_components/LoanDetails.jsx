import React from 'react'
import { CheckIcon } from '../common/adminIcon/DashboardIcons'
import Title from '../common/Title'

const LoanDetails = () => {
  return (
    <div className="p-6 bg-[#F9FCF8] h-screen rounded-2xl w-full">
      <Title level="title32">Details</Title>
      <div className="mt-4 flex gap-4 w-full justify-between rounded-2xl ">
        <div className="p-6 bg-white border rounded-2xl w-[50%]">
    <div className="bg-white rounded-xl text-lg text-Secondary">
      <div className="space-y-1.5">
        <div className="flex justify-between font-semibold">
          <span>Category:</span>
          <span>Home Loan</span>
        </div>
        <div className="flex justify-between">
          <span>Loan Amount:</span>
          <span>05.22.2025</span>
          <span>$100</span>
        </div>
        <div className="flex justify-between">
          <span>1st Installment:</span>
          <span>06.31.2025</span>
          <span>$100</span>
        </div>
        <div className="flex justify-between">
          <span>2nd Installment:</span>
          <span>06.31.2025</span>
          <span>$100</span>
        </div>
        <div className="flex justify-between">
          <span>3rd Installment:</span>
          <span>06.31.2025</span>
          <span>$100</span>
        </div>
        <div className="flex justify-between font-medium pt-1">
          <span>Total payment:</span>
          <span>$150</span>
        </div>
      </div>

      <div className="mt-6 bg-[#f0f8f2] p-4 rounded-xl space-y-2 text-lg">
        <div className="flex justify-between">
          <span>Origination fee</span>
          <span>$10</span>
        </div>
        <div className="flex justify-between">
          <span>Service fee</span>
          <span>$12</span>
        </div>
        <hr className="border-t border-gray-200" />
        <div className="flex justify-between font-medium">
          <span>Total fees:</span>
          <span>$22</span>
        </div>
        <div className="flex justify-between">
          <span>Original amount</span>
          <span>$50</span>
        </div>
        <div className="flex justify-between font-semibold pt-1">
          <span>Total payment:</span>
          <span>$72</span>
        </div>
      </div>
    </div>

        </div>
        <div className=" rounded-2xl w-[50%] ">
          <div className="bg-[#F0F6EE] text-Primary p-8 rounded-2xl space-y-5">
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>All loans have a $10 origination fee.</p>
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>No interest EVER.</p>
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>Fees don’t change after approval.</p>
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>For the $50 loan choice, there is a $12 service fee for all loans.</p>
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>For the $100 loan choice, there is a $35 service fee for all loans.</p>
            <p className="text-lg  flex items-center gap-2"> <CheckIcon/>Upon Approval</p>
           
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoanDetails
