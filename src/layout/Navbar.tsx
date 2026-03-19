import React from "react";

const Navbar = () => {
  return (
    <section>
      <nav className="flex items-center justify-between">
        <h1 className="text-[32px] font-bold">Dashboard</h1>
        <div className="flex items-center gap-5.5">
          <div className="flex items-center gap-2">
            <img
              src="/images/notification.png"
              alt="logo"
              width={24}
              height={24}
              className="w-6 h-6"
            />
            <img
              src="/images/settings.png"
              alt="logo"
              width={24}
              height={24}
              className="w-6 h-6"
            />
          </div>
          <div className="flex items-center gap-3">
            <img
              src="/images/profile.png"
              alt="logo"
              width={38}
              height={38}
              className="w-9.5 h-9.5"
            />
            <div>
              <p className="font-semibold">Full Name</p>
              <p className="text-xs font-light">username@gmail.com</p>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
