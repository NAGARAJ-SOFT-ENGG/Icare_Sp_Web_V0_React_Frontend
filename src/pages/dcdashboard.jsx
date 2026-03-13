import React, { useContext, useEffect, useState } from "react";
import { Layout, DashboardCard, MiniDonutChart, MiniBarChart, ICSpinner, ActivityLogTable } from "@components";
import { SignInContext } from "@context";
import {
  getDcTodayAppointmentStatus,
  getDcSubscriberStats,
  getDcAppointmentItemUtilization,
  getDcEmployeeAvailability,
  getDcEmployeeAppointments,
} from "@services";

export const DcDashboard = () => {
  const { signInData } = useContext(SignInContext);
  const spId = signInData?.sp?.id;
  const spName = signInData?.sp?.name;

  const [todayDcData, setTodayDcData] = useState({
    listed: 0,
    ongoing: 0,
    completed: 0,
    assigned: 0,
    cancelled: 0,
    sampleCollectionPending: 0,
    reportDeliveryPending: 0,
    equipmentMaintenanceDue: 0,
  });

  const [subscriberDcData, setSubscriberDcData] = useState({
    totalAppointments: 0,
    newSubscribersThisWeek: 0,
    totalActiveSubscribers: 0,
    upcomingAppointmentSubscribers: 0,
  });

  const [utilizationDcData, setUtilizationDcData] = useState({
    item_type: {},
    test_type: {}
  });

  const [providerDcData, setProviderDcData] = useState({
    available: 0,
    inSession: 0,
    upcoming: 0,
    onLeave: 0
  });

  const [employeeAppointmentsData, setEmployeeAppointmentsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (spId) fetchDcDashboardData();
  }, [spId]);

  const fetchDcDashboardData = async () => {
    setIsLoading(true);
    try {
      const [
        todayStatus,
        subscriberStats,
        utilization,
        employeeAvailability,
        employeeAppointments
      ] = await Promise.all([
        getDcTodayAppointmentStatus(spId),
        getDcSubscriberStats(spId),
        getDcAppointmentItemUtilization(spId),
        getDcEmployeeAvailability(spId),
        getDcEmployeeAppointments(spId),
      ]);

      setTodayDcData({
        listed: todayStatus?.listed || 0,
        ongoing: todayStatus?.ongoing || 0,
        completed: todayStatus?.completed || 0,
        assigned: todayStatus?.assigned || 0,
        cancelled: todayStatus?.cancelled || 0,
        sampleCollectionPending: todayStatus?.sampleCollectionPending || 0,
        reportDeliveryPending: todayStatus?.reportDeliveryPending || 0,
        equipmentMaintenanceDue: todayStatus?.equipmentMaintenanceDue || 0,
      });

      setSubscriberDcData({
        totalAppointments: subscriberStats?.totalAppointments || 0,
        newSubscribersThisWeek: subscriberStats?.newSubscribersThisWeek || 0,
        totalActiveSubscribers: subscriberStats?.totalActiveSubscribers || 0,
        upcomingAppointmentSubscribers: subscriberStats?.upcomingAppointmentSubscribers || 0,
      });

      setUtilizationDcData(utilization || { item_type: {}, test_type: {} });

      setProviderDcData({
        available: employeeAvailability?.summary?.available || 0,
        inSession: employeeAvailability?.summary?.in_session || 0,
        upcoming: employeeAvailability?.summary?.upcoming || 0,
        onLeave: employeeAvailability?.summary?.on_leave || 0
      });

      setEmployeeAppointmentsData(employeeAppointments || []);
    } catch (error) {
      console.error("Error fetching Diagnostics dashboard data:", error);
      setTodayDcData({ listed: 0, ongoing: 0, completed: 0, assigned: 0, cancelled: 0, sampleCollectionPending: 0, reportDeliveryPending: 0, equipmentMaintenanceDue: 0 });
      setSubscriberDcData({ totalAppointments: 0, newSubscribersThisWeek: 0, totalActiveSubscribers: 0, upcomingAppointmentSubscribers: 0 });
      setUtilizationDcData({ item_type: {}, test_type: {} });
      setProviderDcData({ available: 0, inSession: 0, upcoming: 0, onLeave: 0 });
      setEmployeeAppointmentsData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const dcCompletionPercentage = todayDcData.listed > 0
    ? Math.round((todayDcData.completed / todayDcData.listed) * 100)
    : 0;

  // MODIFIED: Chart Data for Appointment Item Utilization to use test_type
  const getAppointmentItemUtilizationChartData = () => {
    const rawTestTypes = utilizationDcData.test_type || {};
    const itemTypeData = Object.entries(rawTestTypes).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1), // Capitalize first letter
      value: value || 0
    }));

    const totalValue = itemTypeData.reduce((sum, item) => sum + item.value, 0);

    // If no test type data, show 'No Data' in the donut
    return totalValue === 0
      ? [{ name: 'No Data', value: 100 }]
      : itemTypeData;
  };

  const getDcProviderChartData = () => {
    const data = [
      { name: 'Available', value: providerDcData.available || 0 },
      { name: 'In Session', value: providerDcData.inSession || 0 },
      { name: 'Upcoming', value: providerDcData.upcoming || 0 },
      { name: 'On Leave', value: providerDcData.onLeave || 0 }
    ];
    const total = data.reduce((sum, item) => sum + item.value, 0);

    return total === 0
      ? [{ name: 'No Providers', value: 100 }]
      : data;
  };

  const getDcSubscriberGrowthChartData = () => {
    const newThisWeek = subscriberDcData.newSubscribersThisWeek || 0;
    const basePerDay = Math.floor(newThisWeek / 5);
    const remainder = newThisWeek % 5;

    const data = [
      { name: 'Mon', value: basePerDay + (remainder > 0 ? 1 : 0) },
      { name: 'Tue', value: basePerDay + (remainder > 1 ? 1 : 0) },
      { name: 'Wed', value: basePerDay + (remainder > 2 ? 1 : 0) },
      { name: 'Thu', value: basePerDay + (remainder > 3 ? 1 : 0) },
      { name: 'Fri', value: basePerDay + (remainder > 4 ? 1 : 0) },
      { name: 'Sat', value: 0 },
      { name: 'Sun', value: 0 }
    ].slice(0, 5);

    if (newThisWeek === 0) {
      return data.map(day => ({ ...day, value: 0 }));
    }
    return data;
  };

  const getRevenueChartData = () => {
    return [
      { name: 'Mon', value: 0 }, { name: 'Tue', value: 0 }, { name: 'Wed', value: 0 },
      { name: 'Thu', value: 0 }, { name: 'Fri', value: 0 }
    ];
  };

  // Define colors for charts
  // More colors for more dynamic test types
  const dcUtilizationColors = ['#f59e0b', '#3b82f6', '#ec4899', '#10b981', '#8b5cf6', '#ef4444'];
  const dcProviderColors = ['#10b981', '#f59e0b', '#3b82f6', '#ef4444'];
  const dcGrowthColor = '#10b981';
  const dcRevenueColor = '#8b5cf6';

  const employeeAppointmentsTableColumns = [
    { header: "Employee Name", key: "employee_name" },
    { header: "Completed Appointments", key: "completed_count" },
    { header: "Upcoming Appointments", key: "upcoming_count" },
  ];

  if (isLoading) {
    return (
      <Layout>
        <ICSpinner />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h4 className="font-page-title">Welcome back, {spName || 'User'}</h4>
            <p className="text-gray-600 mt-1">
              Here's your Diagnostics Centre overview for today.
            </p>
          </div>
          <div className="text-gray-700 font-medium">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="Today's Appointment Status"
            buttonText="View All Appointments"
            onButtonClick={() => console.log("View All DC Appointments clicked")}
            buttonColor="bg-indigo-500"
            buttonHoverColor="hover:bg-indigo-600"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl font-bold text-indigo-600">
                {todayDcData.listed}
              </div>
              <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-800 text-sm font-bold">
                {dcCompletionPercentage}%
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
              <div>Completed: <span className="font-medium text-gray-800">{todayDcData.completed}</span></div>
              <div>Ongoing: <span className="font-medium text-gray-800">{todayDcData.ongoing}</span></div>
              <div>Assigned: <span className="font-medium text-gray-800">{todayDcData.assigned}</span></div>
              <div>Cancelled: <span className="font-medium text-gray-800">{todayDcData.cancelled}</span></div>
            </div>
          </DashboardCard>

          <DashboardCard
            title="Urgent Alerts (Coming Soon...)"
            buttonText="Coming Soon..."
            onButtonClick={() => console.log("Urgent Alerts - Coming Soon clicked")}
            buttonColor="bg-red-500"
            buttonHoverColor="hover:bg-red-600"
            disabled={true}
          >
            <ul className="space-y-3 text-sm text-gray-700 mb-4">
              <li className="flex items-center">
                <i className="fas fa-flask text-red-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayDcData.sampleCollectionPending}</span> Sample Collection Pending
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-file-medical-alt text-orange-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayDcData.reportDeliveryPending}</span> Report Deliveries Pending
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-tools text-yellow-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayDcData.equipmentMaintenanceDue}</span> Equipment Maintenance Due
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-ban text-purple-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayDcData.cancelled}</span> Cancellations Today
                </span>
              </li>
            </ul>
          </DashboardCard>

          <DashboardCard
            title="Subscriber Statistics"
            buttonText="View Subscriber Details"
            onButtonClick={() => console.log("View Subscriber Details clicked")}
            buttonColor="bg-green-500"
            buttonHoverColor="hover:bg-green-600"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl font-bold text-green-600">
                {subscriberDcData.newSubscribersThisWeek}
              </div>
              <span className="text-sm text-gray-500">New this week</span>
            </div>
            <div className="text-sm text-gray-600 mb-4">
              <p>Total Active Subscribers: <span className="font-medium text-gray-800">{subscriberDcData.totalActiveSubscribers}</span></p>
              <p>Subscribers with Upcoming Appointments: <span className="font-medium text-gray-800">{subscriberDcData.upcomingAppointmentSubscribers}</span></p>
              <div className="h-[80px]">
                <MiniBarChart data={getDcSubscriberGrowthChartData()} barColor={dcGrowthColor} />
              </div>
            </div>
          </DashboardCard>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 4: Appointment Item Utilization (MODIFIED to use test_type) */}
          <DashboardCard
            title="Appointment Item Utilization"
            buttonText="View Utilization Details"
            onButtonClick={() => console.log("View DC Utilization Details clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
          >
            <div className="flex justify-center items-center h-32 mb-4">
              <MiniDonutChart
                data={getAppointmentItemUtilizationChartData()}
                colors={dcUtilizationColors}
              />
            </div>

            {/* Test Type Utilization Legend (Now the primary legend) */}
            <ul className="text-sm text-gray-700 space-y-1">
              {Object.keys(utilizationDcData.test_type || {}).length > 0 ? (
                Object.entries(utilizationDcData.test_type || {}).map(([name, value], index) => {
                  const color = dcUtilizationColors[index % dcUtilizationColors.length];
                  return (
                    <li key={name} className="flex items-center">
                      <span
                        className="inline-block w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: color }}
                      ></span>
                      {name.charAt(0).toUpperCase() + name.slice(1)}: {value}%
                    </li>
                  );
                })
              ) : (
                <li className="text-gray-400">No test type data available.</li>
              )}
            </ul>
          </DashboardCard>

          <DashboardCard
            title="Employee Availability Today"
            buttonText="Manage Employee Shifts"
            onButtonClick={() => console.log("Manage DC Employee Shifts clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
          >
            <div className="flex justify-center items-center h-32 mb-4">
              <MiniDonutChart data={getDcProviderChartData()} colors={dcProviderColors} />
            </div>
            <ul className="text-sm text-gray-700 space-y-1">
              {getDcProviderChartData().map((provider, index) => (
                <li key={index} className="flex items-center">
                  <span
                    className="inline-block w-3 h-3 rounded-full mr-2"
                    style={{
                      backgroundColor: provider.value > 0
                        ? dcProviderColors[index % dcProviderColors.length]
                        : '#e5e7eb'
                    }}
                  ></span>
                  {provider.name}: {provider.value}
                </li>
              ))}
              {getDcProviderChartData().length < 4 && (
                Array.from({ length: 4 - getDcProviderChartData().length }).map((_, i) => (
                  <li key={`placeholder-provider-${i}`} className="flex items-center text-gray-400">
                    <span className="inline-block w-3 h-3 rounded-full mr-2 bg-gray-200"></span>
                    N/A: 0
                  </li>
                ))
              )}
            </ul>
          </DashboardCard>

          <DashboardCard
            title="Revenue Snapshot (Coming Soon...)"
            buttonText="Coming Soon..."
            onButtonClick={() => console.log("Revenue Snapshot - Coming Soon clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
            disabled={true}
          >
            <div className="text-4xl font-bold text-purple-600 mb-4">
              ₹ 0
            </div>
            <p className="text-sm text-gray-600 mb-4">Revenue Today</p>
            <div className="text-sm text-gray-700 space-y-1 mb-4">
              <p>Pending Payments: <span className="font-medium text-gray-800">₹0</span></p>
              <p>Recent Payments Received: <span className="font-medium text-gray-800">₹0</span></p>
              <div className="h-[80px]">
                <MiniBarChart data={getRevenueChartData()} barColor={dcRevenueColor} />
              </div>
            </div>
          </DashboardCard>
        </section>

        <section className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Employee Appointment Log</h3>
          <ActivityLogTable records={employeeAppointmentsData} columns={employeeAppointmentsTableColumns} />
          <div className="text-right mt-4">
            <button className="bg-indigo-500 text-white py-2 px-4 rounded-md hover:bg-indigo-600 transition duration-200">
              View All
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
};