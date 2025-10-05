import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import { useFormContext } from "react-hook-form"; // ✅ for form context

const Title = ({ level, children }) => {
  const Tag = level === "title44" ? "h1" : "h2";
  const className =
    level === "title44"
      ? "text-3xl md:text-4xl font-bold"
      : "text-2xl font-bold";
  return <Tag className={className}>{children}</Tag>;
};

const Question7 = ({ onNext, onPrevious }) => {
  const { setValue, watch } = useFormContext(); // ✅ access form
  const [dragActive, setDragActive] = useState(false);

  const files = watch("documents") || []; // ✅ track documents[]

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    const updatedFiles = [...files, ...newFiles];
    setValue("documents", updatedFiles, { shouldValidate: true });
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      const updatedFiles = [...files, ...newFiles];
      setValue("documents", updatedFiles, { shouldValidate: true });
    }
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setValue("documents", updated, { shouldValidate: true });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="section-padding-x section-padding-y h-auto lg:h-[100vh]">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        7/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">Upload your valid document</Title>
      </div>

      <div className="mt-8">
        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            dragActive
              ? "border-[#3F6534] bg-[#DFECDA]"
              : "border-gray-300 bg-gray-50"
          }`}
        >
          <div className="flex flex-col items-center gap-4">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>

            <div>
              <label
                htmlFor="file-upload"
                className="text-[#3F6534] font-semibold cursor-pointer hover:underline"
              >
                Click to upload
              </label>
              <span className="text-gray-600"> or drag and drop</span>
            </div>

            <p className="text-sm text-gray-500">PNG, JPG, PDF up to 10MB</p>

            <input
              id="file-upload"
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              accept=".png,.jpg,.jpeg,.pdf"
            />
          </div>
        </div>

        {/* Uploaded Files List */}
        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="font-semibold text-lg">
              Uploaded Files ({files.length})
            </h3>
            {files.map((file, index) => (
              <div
                key={index}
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
                <button
                  onClick={() => removeFile(index)}
                  className="flex-shrink-0 ml-4 text-red-600 hover:text-red-800"
                  aria-label="Remove file"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center gap-6 w-full mt-8">
        <button
          onClick={onPrevious}
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={files.length === 0}
          className={`text-base md:text-lg font-semibold px-2 py-2 md:py-4 rounded-4xl w-full ${
            files.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-Secondary text-white cursor-pointer"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question7;
