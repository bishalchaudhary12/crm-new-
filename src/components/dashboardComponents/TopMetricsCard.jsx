import React from "react";
import {
  ArrowUp,
  ArrowDown,
  Users,
  DollarSign,
  CheckCircle,
  Clock,
} from "lucide-react";

const TopMetrics = () => {
  const metrics = [
    {
      id: 1,
      title: "Total Leads",
      value: 120,
      icon: <Users className="w-6 h-6 text-white" />,
      trend: "up",
      trendValue: "15%",
    },
    {
      id: 2,
      title: "Revenue",
      value: "$5,200",
      icon: <DollarSign className="w-6 h-6 text-white" />,
      trend: "down",
      trendValue: "3%",
    },
    {
      id: 3,
      title: "Completed Tasks",
      value: 75,
      icon: <CheckCircle className="w-6 h-6 text-white" />,
      trend: "up",
      trendValue: "10%",
    },
    {
      id: 4,
      title: "Pending Activities",
      value: 23,
      icon: <Clock className="w-6 h-6 text-white" />,
      trend: "down",
      trendValue: "5%",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="bg-blue-500 text-white rounded-lg shadow p-4 flex items-center justify-between"
        >
          <div>
            <h2 className="text-sm font-medium">{metric.title}</h2>
            <p className="text-xl font-bold">{metric.value}</p>
          </div>
          <div className="flex flex-col items-end">
            <div className="bg-blue-700 p-2 rounded-full">{metric.icon}</div>
            <span
              className={`text-sm mt-1 ${metric.trend === "up" ? "text-green-300" : "text-red-300"}`}
            >
              {metric.trend === "up" ? (
                <ArrowUp className="inline w-4 h-4" />
              ) : (
                <ArrowDown className="inline w-4 h-4" />
              )}{" "}
              {metric.trendValue}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopMetrics;
