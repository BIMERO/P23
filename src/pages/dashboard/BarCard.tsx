import Card from "../../components/Card";

const BarCard = () => {
  const data = [
    { value: 28 },
    { value: 45 },
    { value: 45 },
    { value: 52 },
    { value: 31 },
    { value: 42 },
    { value: 28 },
    { value: 49 },
    { value: 38 },
    { value: 56 },
    { value: 28 },
    { value: 56 },
  ];

  return (
    <Card title="Total Leads" dropdown={true} dropdownName="View" icon={false}>
      <p className="text-[50px] font-medium mb-2">
        4,100 <span className="text-[15px] font-semibold">Leads</span>
      </p>

      <div className="flex items-end justify-between gap-2">
        {data.map((val, i) => (
          <span
            key={i}
            style={{ height: `${val.value}px` }}
            className={`w-full min-w-3.75 rounded-[10px] ${
              i % 2 === 0 ? "bg-[#021717]" : "bg-[#FD46E8]"
            }`}
          />
        ))}
      </div>
    </Card>
  );
};

export default BarCard;
