import WeeklyTasks from "./WeeklyTasks";
import BarCard from "./BarCard";
import PipeLine from "./PipeLine";
import TotalSales from "./TotalSales";
import RevenueCard from "./RevenueCard";
import RententionCard from "./RententionCard";
import TopCustomers from "./TopCustomers";

const Dashboard = () => {
  return (
    <div className="mt-6.5">
      <div className="grid grid-cols-3 gap-3.75">
        <BarCard />
        <PipeLine />
        <TotalSales />
        <RevenueCard />
        <RententionCard />
        <div className="row-span-2">
          <TopCustomers />
        </div>

        <div className="col-span-2">
          <WeeklyTasks />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
