const Sidebar = () => {
  const sidebarLinks = [
    {
      name: "Overview",
      logo: "/images/overview.png",
      path: "/",
    },
    {
      name: "CRM",
      logo: "/images/crm.png",
      path: "/crm",
    },
  ];

  const subLinks = [
    {
      name: "Projects",
      logo: "/images/project.png",
    },
    {
      name: "Attendance",
      logo: "/images/attendance.png",
    },
    {
      name: "Users",
      logo: "/images/users.png",
    },
  ];
  return (
    <div
      className="w-full max-w-66.75 fixed bg-[#021717] px-3 py-20 h-full overflow-hidden overflow-y-auto transition-all ease-in flex flex-col justify-between"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      <div className="">
        <div className="flex items-center justify-center mb-16">
          <img src="/images/logo.png" alt="logo" className="w-fit h-auto" />
        </div>

        <div className="flex flex-col gap-3 border-b border-[#6E8788] pb-4">
          {sidebarLinks.map((link, index) => {
            const active = window.location.pathname === link.path;
            return (
              <div
                key={index}
                className={`flex items-center gap-4 px-8 py-2 rounded-[20px] ${active ? "bg-[#356364]" : "bg-none"}`}
              >
                <img src={link.logo} alt="logo" className="w-fit h-auto" />
                <p className="text-white font-medium">{link.name}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4.5 pt-4 w-full max-w-30 ml-20">
          {subLinks.map((sub, index) => (
            <div key={index} className="flex items-center gap-4">
              <img
                src={sub.logo}
                alt="logo"
                width={20}
                height={20}
                className="w-5 h-5 object-contain"
              />
              <p className="text-white text-xs font-medium">{sub.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[20px] py-5 px-7">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Customer metric</p>
            <img
              src="/images/arrow.png"
              alt="logo"
              width={24}
              height={24}
              className="w-fit h-auto"
            />
          </div>
          <p className="text-[10px] text-[#616263]">Overall Insight</p>
        </div>
        <img
          src="/images/promise.png"
          width={149}
          height={149}
          className="w-fit h-auto"
        />

        <p className="text-[10px] text-[#616263] font-medium text-center">
          Promising Customer
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
