import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const CookiesPolicy = () => {
  const axiosPublic = useAxiosPublic();

  const { data: cookiesData } = useQuery({
    queryKey: ["cookies-policy"],
    queryFn: () => axiosPublic.get("/dynamic-pages/single/cookies-policy"),
  });

  const cookiesPolicy = cookiesData?.data?.data;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <ScrollRestoration />
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          {cookiesPolicy?.page_title || "Cookies Policy"}
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Last updated:{" "}
          <span className="font-medium">
            {new Date(cookiesPolicy?.updated_at).toLocaleDateString() || "N/A"}
          </span>
        </p>

        {/* Content */}
        <div
          className="prose max-w-full"
          dangerouslySetInnerHTML={{ __html: cookiesPolicy?.page_content || "" }}
        />

        {/* Footer */}
        <div className="mt-16 border-t pt-6 text-center text-gray-600 text-sm">
          © {new Date().getFullYear()} YourCompany. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default CookiesPolicy;
