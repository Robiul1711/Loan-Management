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
  const [month, setMonth] = useState(selectedDate || new Date());

  const handleSelect = (date) => {
    setSelectedDate(date);
    setIsOpen(false);
  };

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Custom caption with month + year dropdowns
  const CustomCaption = ({ displayMonth }) => {
    const currentYear = displayMonth.getFullYear();
    const years = Array.from({ length: 80 }, (_, i) => currentYear - 60 + i); // 60 years back to 20 ahead
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const handleMonthChange = (e) => {
      const newMonth = months.indexOf(e.target.value);
      const newDate = new Date(displayMonth);
      newDate.setMonth(newMonth);
      setMonth(newDate);
    };

    const handleYearChange = (e) => {
      const newYear = Number(e.target.value);
      const newDate = new Date(displayMonth);
      newDate.setFullYear(newYear);
      setMonth(newDate);
    };

    return (
      <div className="flex justify-between items-center px-4 py-2 border-b">
        <select
          className="border rounded px-2 py-1 text-sm"
          value={months[displayMonth.getMonth()]}
          onChange={handleMonthChange}
        >
          {months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          className="border rounded px-2 py-1 text-sm"
          value={currentYear}
          onChange={handleYearChange}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
    );
  };

  return (
    <div className="relative" ref={modalRef}>
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Input box */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-3.5 border border-[#9292924D] rounded-lg w-full flex justify-between items-center cursor-pointer bg-white"
      >
        <span className="text-gray-700">
          {selectedDate ? format(selectedDate, "MM/dd/yyyy") : placeholder}
        </span>
        <span className="text-gray-400 text-sm">MM / DD / YYYY</span>
      </div>

      {/* Calendar popup */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-white shadow-lg border rounded-xl w-[320px]">
          <DayPicker
            mode="single"
            month={month}
            onMonthChange={setMonth}
            selected={selectedDate}
            onSelect={handleSelect}
            captionLayout="buttons"
            components={{
              Caption: CustomCaption,
            }}
          />
        </div>
      )}
    </div>
  );
};

export default CalendarModal;
