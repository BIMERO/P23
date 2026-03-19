import Dropdown from "../../components/dropdown";
import { meetings } from "../../data/data";

const WeeklyTasks = () => {
  const tasks = [
    {
      rate: 70,
      desc: "Task Completed",
    },
    {
      rate: 31,
      desc: "Better than previous month",
    },
  ];

  return (
    <section className="bg-[#021717] text-white shadow-[0px_1px_4px_0px_#0C0C0D0D] rounded-[20px] px-9.5 pt-6.75 pb-3.75 w-full flex items-baseline justify-between">
      <div className="pb-3.75 flex flex-col justify-content-between">
        <h2 className="text-sm font-medium mb-4">Weekly Tasks</h2>
        <div>
          <div className="flex items-center gap-8 mb-3.5">
            {tasks.map((task, index) => (
              <div key={index}>
                <h3 className="text-[50px] font-medium mb-1">{task.rate}%</h3>
                <p className="text-xs">{task.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 bg-[#F5F5F5] px-2.5 py-1.5 rounded-[30px]">
            <img
              src="/images/happy.png"
              alt="logo"
              width={24}
              height={24}
              className="w-6 h-6"
            />
            <p className="text-[10px] text-[#021717] font-medium">
              Your work balance this week. Awesome!
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-64.5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px]">Scheduled Meetings</p>
          <Dropdown title="Daily" icon={true} />
        </div>

        <div className="bg-[#113939] rounded-[20px] px-2.25 pt-3.75 pb-8 flex flex-col gap-2.5">
          {meetings.map((meeting, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-[#F9FFFF] px-3.75 py-2 rounded-[20px]"
            >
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
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/cancel.png"
                  alt="logo"
                  width={18}
                  height={18}
                  className="w-4.5 h-4.5"
                />
                <img
                  src="/images/video.png"
                  alt="logo"
                  width={18}
                  height={18}
                  className="w-4.5 h-4.5"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeeklyTasks;
