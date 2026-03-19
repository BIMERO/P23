import Card from "../../components/Card";

const RevenueCard = () => {
  const data = [
    {
      day: "Mon",
      value: 200,
    },
    {
      day: "Tue",
      value: 300,
    },
    {
      day: "Wed",
      value: 150,
    },
    {
      day: "Thu",
      value: 340,
    },
    {
      day: "Fri",
      value: 300,
    },
    {
      day: "Sat",
      value: 200,
    },
    {
      day: "Sun",
      value: 150,
    },
  ];

  const maxValue = Math.max(...data.map((d) => d.value));
  const getHeight = (value: number) => {
    return (value / maxValue) * 100;
  };

  return (
    <Card
      title="Revenue"
      dropdown={true}
      dropdownName="Weekly"
      icon={true}
      className=" pl-3! pr-12.5! flex flex-col justify-between gap-4 h-full"
    >
      <div className="flex mt-9">
        <ul className="flex flex-col justify-between h-25 mr-1 pb-3.75 text-xs text-[#616263]">
          <li>300$</li>
          <li>200$</li>
          <li>100$</li>
        </ul>

        <div className="flex items-end justify-between gap-1 h-25 w-full">
          {data.map((bar, index) => {
            const active = bar.day === "Thu";
            const height = getHeight(bar.value);

            return (
              <div key={index} className="flex flex-col items-center relative">
                {active && (
                  <span className="text-[#616263] text-[10px] bg-[#F7DCFE] px-2.5 py-1 rounded-[20px] mb-2">
                    ${bar.value}
                  </span>
                )}
                <div
                  className={`w-7.5 rounded-[10px] ${
                    active ? "bg-[#021717]" : "bg-[#F5F5F5]"
                  }`}
                  style={{
                    height: `${height}px`,
                  }}
                />

                <span className="text-[9px] mt-2">{bar.day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default RevenueCard;
