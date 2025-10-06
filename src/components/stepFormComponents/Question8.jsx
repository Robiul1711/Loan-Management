import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import { useFormContext } from "react-hook-form";
import Title from "../common/Title";
import { ImageProvider } from "../common/ImageProvider";

const Question8 = ({ onNext, onPrevious }) => {
  const { watch, setValue } = useFormContext();

  // ✅ Watch form values
  const loanAmount = watch("loanAmount") || "$50";
  const loanPurpose = watch("loan_purpose") || "Gas";
  const name = watch("first_name") || "Esther Howard";
  const birthDay = watch("birthday") || "01/01/1990";
  const address = watch("street_address") || "123 Main St";
  const phone = watch("phone") || "+8801XXXXXXXXX";
  const documents = watch("documents") || [];

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // ✅ Fields with dynamic data
  const fields = [
    { id: "loanAmount", label: "Loan Amount", value: loanAmount },
    { id: "loanPurpose", label: "Loan Purpose", value: loanPurpose },
    { id: "name", label: "Name", value: name },
    { id: "birthDay", label: "Birth Day", value: birthDay },
    { id: "address", label: "Address", value: address },
    { id: "phoneNumber", label: "Phone Number", value: phone },
  ];

  // ✅ Edit handlers
  const handleEditClick = (index, value) => {
    setEditIndex(index);
    setEditValue(value);
  };

  const handleBlur = (fieldId) => {
    setValue(fieldId, editValue, { shouldValidate: true });
    setEditIndex(null);
  };

  // ✅ Add new document
  const handleAddDocument = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const updatedDocs = [...documents, ...files];
      setValue("documents", updatedDocs, { shouldValidate: true });
    }
    e.target.value = ""; // reset input
  };

  // ✅ Remove document
  const handleRemoveDocument = (index) => {
    const updatedDocs = documents.filter((_, i) => i !== index);
    setValue("documents", updatedDocs, { shouldValidate: true });
  };

  // ✅ Format file size helper
  const formatFileSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="section-padding-x section-padding-y h-auto">
      <ScrollRestoration />

      {/* Progress */}
      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        8/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">Please review your information</Title>
      </div>

      {/* Editable fields */}
      <form className="my-6 space-y-4 pt-4 md:pt-12">
        {fields.map((field, index) => (
          <div key={field.id} className="relative">
            <div className="w-full px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg flex justify-between items-center">
              <div className="flex flex-col text-left">
                <span className="text-sm text-gray-400 pb-1">{field.label}</span>

                {editIndex === index ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => handleBlur(field.id)}
                    autoFocus
                    className="text-base md:text-lg text-Primary font-medium bg-transparent border-b border-Primary outline-none"
                  />
                ) : (
                  <span className="text-base md:text-lg text-Primary font-medium">
                    {field.value}
                  </span>
                )}
              </div>

              <img
                src={ImageProvider.edit}
                alt="Edit"
                className="w-6 h-6 cursor-pointer"
                onClick={() => handleEditClick(index, field.value)}
              />
            </div>
          </div>
        ))}
      </form>

      {/* ✅ Uploaded Documents Section */}
      <div className="mt-10">
        <Title level="title32">Uploaded Documents</Title>

        {/* Add Document Button */}
        <div className="mt-4">
          <label className="cursor-pointer bg-Primary text-white px-5 py-2 rounded-lg hover:bg-[#2d4e28] transition-all">
            + Add Document
            <input
              type="file"
              multiple
              onChange={handleAddDocument}
              className="hidden"
            />
          </label>
        </div>

        {documents.length > 0 ? (
          <div className="mt-4 space-y-3">
            {documents.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-8 h-8 text-[#3F6534]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                {/* ✅ Remove Button */}
                <button
                  type="button"
                  onClick={() => handleRemoveDocument(i)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium ml-3"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mt-4">No documents uploaded</p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-6 w-full mt-8">
        <button
          onClick={onPrevious}
          type="button"
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>

        <button
          onClick={onNext}
          type="button"
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 rounded-4xl text-white w-full cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question8;
