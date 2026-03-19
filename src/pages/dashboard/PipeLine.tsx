import Card from "../../components/Card";

const PipeLine = () => {
  return (
    <Card
      title="Leads Pipeline"
      dropdown={true}
      dropdownName="View"
      icon={false}
      className="bg-[#F9FFFF] flex flex-col justify-between"
    >
      <div className="relative mb-6">
        <div className="absolute -top-4 left-[0%] flex flex-col items-center">
          <span className="bg-[#021717] text-white px-2 py-1 text-[9px] font-medium rounded-md mb-1 -mr-6">
            30%
          </span>

          <div className="flex flex-col items-center justify-content-center">
            <span className="w-2 h-2 bg-[#9E9FA1] rounded-full"></span>
            <span className="w-[0.8px] h-10 bg-[#9E9FA1]"></span>
          </div>
        </div>

        <div className="absolute -top-4 left-[34%] flex flex-col items-center">
          <span className="bg-[#FD46E8] text-white px-2 py-1 text-[9px] font-medium rounded-md mb-1 -mr-6">
            57%
          </span>
          <div className="flex flex-col items-center justify-content-center">
            <span className="w-2 h-2 bg-[#9E9FA1] rounded-full"></span>
            <span className="w-[0.8px] h-10 bg-[#9E9FA1]"></span>
          </div>
        </div>
      </div>

      <div className="z-100">
        <div className="w-full h-4 p-1 bg-[#F5F5F5] rounded-[20px] flex items-center gap-2 z-100">
          <div
            className="h-full bg-[#021717] rounded-full"
            style={{ width: "30%" }}
          />

          <div
            className="h-full bg-[#FD46E8] rounded-full"
            style={{ width: "40%" }}
          />
        </div>

        <div className="text-[#616263] text-[10px] mb-4 flex items-center gap-2">
          <p className="ml-2" style={{ width: "30%" }}>
            Contacted
          </p>
          <p style={{ width: "40%" }}>Qualify</p>
        </div>
      </div>
    </Card>
  );
};

export default PipeLine;
