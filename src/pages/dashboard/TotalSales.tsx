import React from "react";
import Card from "../../components/Card";

const TotalSales = () => {
  return (
    <Card
      title="Total Sales"
      dropdown={false}
      className="bg-[#F9FFFF]"
      dropdownName={""}
      icon={false}
    >
      <p className="text-[50px] font-medium mb-2">
        2,100K <span className="text-[15px] font-semibold">$</span>
      </p>

      <div className="flex items-center justify-between gap-4 bg-[#021717] py-3.5 px-4.5 rounded-[40px]">
        <p className="text-[10px] text-white">View Chart</p>
        <img
          src="/images/union.png"
          alt="logo"
          width={12}
          height={16}
          className="w-fit h-auto"
        />
      </div>
    </Card>
  );
};

export default TotalSales;
