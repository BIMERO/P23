import React from "react";

interface DropdownProps {
  title: string;
  icon: boolean;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ title, icon, className }) => {
  return (
    <div className="flex items-center justify-between gap-1 rounded bg-[#5E5D5D] px-1.5 py-1">
      <p className={`text-[9px] ${className}`}>{title}</p>
      {icon && (
        <img
          src="/images/arrow-down.png"
          alt="logo"
          width={12}
          height={12}
          className="w-3 h-3"
        />
      )}
    </div>
  );
};

export default Dropdown;
