import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PrivacyPolicy = () => {
  const axiosPublic = useAxiosPublic();

  // ✅ Fetch dynamic privacy policy data
  const {
    data: privacyPolicy,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["privacy-policy"],
    queryFn: () =>
      axiosPublic.get("/dynamic-pages/single/privacy-policy").then((res) => res.data?.data),
    staleTime: 1000 * 60 * 10, // 10 mins cache
  });

  // ✅ Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-gray-600">
        Loading Privacy Policy...
      </div>
    );
  }

  // ✅ Error State
  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-red-600">
        Failed to load privacy policy: {error.message}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <ScrollRestoration />
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* ✅ Page Title */}
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          {privacyPolicy?.page_title || "Privacy Policy"}
        </h1>

        {/* ✅ Last Updated */}
        <p className="text-center text-gray-600 mb-12">
          Last updated:{" "}
          <span className="font-medium">
            {new Date(privacyPolicy?.updated_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </p>

        {/* ✅ Dynamic HTML Content */}
        <div
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: privacyPolicy?.page_content }}
        ></div>

        {/* ✅ Footer */}
        <div className="mt-16 border-t pt-6 text-center text-gray-600 text-sm">
          © {new Date().getFullYear()} YourCompany. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
    