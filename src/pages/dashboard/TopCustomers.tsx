import Card from "../../components/Card";
import { topCustomers } from "../../data/data";

const data = [
  { title: "Customer 1", color: "#021717" },
  { title: "Customer 2", color: "#146AFA" },
  { title: "Customer 3", color: "#FD46E8" },
];

const TopCustomers = () => {
  const blackRadius = (206 - 16) / 2;
  const blackCircle = 2 * Math.PI * blackRadius;

  const blueRadius = blackRadius - 16 - 4;
  const blueCircle = 2 * Math.PI * blueRadius;

  const pinkRadius = blueRadius - 16 - 4;
  const pinkCircle = 2 * Math.PI * pinkRadius;

  const getOffset = (percent: number, circumference: number) =>
    circumference - (percent / 100) * circumference;

  return (
    <Card
      title={"Top Customers"}
      dropdownName={"Weekly"}
      dropdown={true}
      icon={true}
      className="h-full flex flex-col justify-between"
    >
      <div className="flex items-center justify-center">
        <svg width={206} height={206}>
          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={blackRadius}
            stroke="#F5F5F5"
            strokeWidth={16}
            fill="none"
          />

          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={blackRadius}
            stroke="#021717"
            strokeWidth={16}
            fill="none"
            strokeDasharray={blackCircle}
            strokeDashoffset={getOffset(85, blackCircle)}
            strokeLinecap="round"
            transform={`rotate(-90 ${206 / 2} ${206 / 2})`}
          />

          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={blueRadius}
            stroke="#F5F5F5"
            strokeWidth={16}
            fill="none"
          />

          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={blueRadius}
            stroke="#146AFA"
            strokeWidth={16}
            fill="none"
            strokeDasharray={blueCircle}
            strokeDashoffset={getOffset(75, blueCircle)}
            strokeLinecap="round"
            transform={`rotate(-90 ${206 / 2} ${206 / 2})`}
          />

          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={pinkRadius}
            stroke="#F5F5F5"
            strokeWidth={16}
            fill="none"
          />

          <circle
            cx={206 / 2}
            cy={206 / 2}
            r={pinkRadius}
            stroke="#FD46E8"
            strokeWidth={16}
            fill="none"
            strokeDasharray={pinkCircle}
            strokeDashoffset={getOffset(50, pinkCircle)}
            strokeLinecap="round"
            transform={`rotate(-90 ${206 / 2} ${206 / 2})`}
          />

          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="24"
            fontWeight="bold"
            color="black"
          >
            99%
          </text>
        </svg>
      </div>

      <div className="flex items-center gap-3 my-5">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2.5">
            <span
              className="w-3.25 h-3.25 rounded-full"
              style={{ background: `${item.color}` }}
            ></span>{" "}
            <span className="text-[10px] text-black font-light">
              {item.title}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.25">
        {topCustomers.map((meeting, index) => {
          const active = index === 1;
          return (
            <div
              key={index}
              className={`flex items-center gap-3 justify-between px-1.75 py-1.25 rounded-[20px] ${active ? "bg-[#ECECEC]" : "bg-none"}`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={meeting.profile}
                  alt="logo"
                  width={38}
                  height={38}
                  className="w-9.5 h-9.5"
                />
                <div className="text-[#021717]">
                  <p className="font-semibold">{meeting.name}</p>
                  <p className="text-xs font-light">{meeting.dept}</p>
                </div>
              </div>

              <img
                src="/images/dots.png"
                alt="logo"
                width={24}
                height={24}
                className="w-fit h-auto"
              />
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default TopCustomers;
