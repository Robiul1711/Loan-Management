import React from 'react'
import { CheckIcon } from '../common/adminIcon/DashboardIcons'
import Title from '../common/Title'
import { useParams } from 'react-router-dom'
import { useSingleHistoryDataHook } from '@/hooks/CMSHooks'

const LoanDetails = () => {
  const { id } = useParams();
  const { data: loanDetails } = useSingleHistoryDataHook(id);

  if (!loanDetails) {
    return (
      <div className="p-6 bg-[#F9FCF8] h-screen rounded-2xl w-full">
        <Title level="title32">Details</Title>
        <div className="mt-4 flex items-center justify-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Parse income sources if it's a string
  const incomeSources = typeof loanDetails.income_sources === 'string' 
    ? JSON.parse(loanDetails.income_sources) 
    : loanDetails.income_sources;

  // Find main applicant
  const mainApplicant = loanDetails.applicant_informations?.find(
    applicant => applicant.information_type === 'main'
  );

  // Format date function
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <div className="p-6 bg-[#F9FCF8] h-screen rounded-2xl w-full">
      <Title level="title32">Details</Title>
      <div className="mt-4 flex gap-4 w-full justify-between rounded-2xl">
        <div className="p-6 bg-white border rounded-2xl w-[50%]">
          <div className="bg-white rounded-xl text-lg text-Secondary">
            {/* Applicant Information */}
            <div className="mb-6 pb-4 border-b">
              <h3 className="font-semibold text-xl mb-3">Applicant Information</h3>
              {mainApplicant && (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Name:</span>
                    <span>{mainApplicant.first_name} {mainApplicant.last_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email:</span>
                    <span>{mainApplicant.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone:</span>
                    <span>{mainApplicant.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Address:</span>
                    <span>{mainApplicant.street_address}, {mainApplicant.city}, {mainApplicant.state} {mainApplicant.zip}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Loan Details */}
            <div className="space-y-1.5 mb-6">
              <h3 className="font-semibold text-xl mb-3">Loan Details</h3>
              <div className="flex justify-between font-semibold">
                <span>Category:</span>
                <span>{loanDetails.loan_purpose}</span>
              </div>
              <div className="flex justify-between">
                <span>Loan Amount:</span>
                <span>{formatDate(loanDetails.loan_issue_date)}</span>
                <span>${loanDetails.principal_amount}</span>
              </div>
              
              {/* Installments */}
              {loanDetails.loan_repayment_schedules?.map((installment) => (
                <div key={installment.id} className="flex justify-between">
                  <span>Installment {installment.installment_no}:</span>
                  <span>{formatDate(installment.due_date)}</span>
                  <span>${installment.amount}</span>
                </div>
              ))}
              
              <div className="flex justify-between font-medium pt-1">
                <span>Total payment:</span>
                <span>${loanDetails.total_amount}</span>
              </div>
            </div>

            {/* Fees Breakdown */}
            <div className="mt-6 bg-[#f0f8f2] p-4 rounded-xl space-y-2 text-lg">
              <div className="flex justify-between">
                <span>Origination fee</span>
                <span>${loanDetails.origination_fee_amount}</span>
              </div>
              <div className="flex justify-between">
                <span>Service fee</span>
                <span>${loanDetails.service_fee_amount}</span>
              </div>
              <hr className="border-t border-gray-200" />
              <div className="flex justify-between font-medium">
                <span>Total fees:</span>
                <span>${(parseFloat(loanDetails.origination_fee_amount) + parseFloat(loanDetails.service_fee_amount)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Original amount</span>
                <span>${loanDetails.principal_amount}</span>
              </div>
              <div className="flex justify-between font-semibold pt-1">
                <span>Total payment:</span>
                <span>${loanDetails.total_amount}</span>
              </div>
            </div>

            {/* Income Sources */}
            {incomeSources && incomeSources.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-xl mb-3">Income Sources</h3>
                {incomeSources.map((income, index) => (
                  <div key={index} className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between">
                      <span className="font-medium">{income.type}</span>
                      <span>${income.annual_income.toLocaleString()}/year</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {income.job_title} at {income.company}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Loan Package Terms */}
        <div className="rounded-2xl w-[50%]">
          <div className="bg-[#F0F6EE] text-Primary p-8 rounded-2xl space-y-5">
            {loanDetails.loan_package?.descriptions?.split('\n').map((line, index) => (
              <p key={index} className="text-lg flex items-center gap-2">
                <CheckIcon />{line.trim()}
              </p>
            ))}
            <p className="text-lg flex items-center gap-2">
              <CheckIcon />Repayment Frequency: {loanDetails.frequency}
            </p>
            <p className="text-lg flex items-center gap-2">
              <CheckIcon />Status: {loanDetails.status}
            </p>
          </div>

          {/* Documents Section */}
          {loanDetails.loan_documents && loanDetails.loan_documents.length > 0 && (
            <div className="mt-6 bg-white p-6 rounded-2xl border">
              <h3 className="font-semibold text-xl mb-4">Loan Documents</h3>
              <div className="space-y-3">
                {loanDetails.loan_documents.map((doc) => (
                  <div key={doc.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-black">Document {doc.id}</span>
                    <a 
                      href={doc.file_path} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      View Document
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LoanDetails