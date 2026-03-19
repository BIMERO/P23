import React from "react";
import Dropdown from "./dropdown";

interface CardProps {
  title: string;
  dropdownName: string;
  dropdown: boolean;
  className?: string;
  icon: boolean;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  title,
  dropdownName,
  dropdown,
  className,
  icon,
  children,
}) => {
  return (
    <div
      className={`shadow-[0px_1px_4px_0px_#0C0C0D0D,0px_1px_4px_0px_#0C0C0D1A] py-5 px-9.5 rounded-[20px] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-sm font-medium">{title}</h2>
        {dropdown && (
          <Dropdown title={dropdownName} icon={icon} className="text-white" />
        )}
      </div>

      {children}
    </div>
  );
};

export default Card;
