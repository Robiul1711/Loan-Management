import React, { useState } from 'react'
import PersonalInfoForm from './PersonalInfoForm'
import Security from './Security'

const AccountSetting = () => {
    const [activeTab, setActiveTab] = useState("personal");
  return (
      <div className=" sm:p-6 sm:bg-[#F9FCF8] h-screen w-full rounded-2xl sm:shadow-md">
      {/* Tabs */}
      <div className="flex gap-10 items-center mb-6">
        <button
          className={`text-xl font-semibold cursor-pointer ${
            activeTab === "personal"
              ? "text-Primary border-b-2 border-Primary"
              : "text-gray-400"
          }`}
          onClick={() => setActiveTab("personal")}
        >
          Personal Info
        </button>

        <button
          className={`text-xl font-semibold cursor-pointer ${
            activeTab === "security"
              ? "text-Primary border-b-2 border-Primary"
              : "text-gray-400"
          }`}
          onClick={() => setActiveTab("security")}
        >
          Security
        </button>
      </div>

      {/* Conditional Rendering */}
      {activeTab === "personal" ? <PersonalInfoForm /> : <Security />}
    </div>
  )
}

export default AccountSetting
