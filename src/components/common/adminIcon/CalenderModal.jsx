import React, { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";

const CalendarModal = ({
  selectedDate,
  setSelectedDate,
  placeholder = "Select Date",
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef();

  const handleSelect = (date) => {
    setSelectedDate(date);
    setIsOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={modalRef}>
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-3.5 border border-[#9292924D] rounded-lg w-full flex justify-between items-center cursor-pointer bg-white"
      >
        <span className="text-gray-700">
          {selectedDate ? format(selectedDate, "dd/MM/yyyy") : placeholder}
        </span>
        <span className="text-gray-400 text-sm">DD / MM / YYYY</span>
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-white shadow-lg border rounded-xl w-[320px]">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={handleSelect}
          />
        </div>
      )}
    </div>
  );
};

export default CalendarModal;
