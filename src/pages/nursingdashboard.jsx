import React, { useContext, useEffect, useState } from "react";
import { Layout, DashboardCard, MiniDonutChart, MiniBarChart, ICSpinner, ActivityLogTable } from "@components";
import { SignInContext } from "@context";
import {
  getNTTodaySchedule,
  getNTPatientGrowth,
  getNTServiceTypePercentage,
  getNTProviderAvailability,
  getNTAttendanceRecords,
} from "@services";

export const NursingTherapyDashboard = () => {
  const { signInData } = useContext(SignInContext);
  const spId = signInData?.sp?.id;
  const spName = signInData?.sp?.name;

  const [todayData, setTodayData] = useState({
    totalAppointments: 0,
    completed: 0,
    yetToStart: 0,
    ongoing: 0,
    cancellations: 0,
    pendingLabResults: 0,
    overdueFollowups: 0,
    expiredPrescriptions: 0,
    unassignedAppointments: 0
  });

  const [growthData, setGrowthData] = useState({
    totalWeek: 0,
    totalAll: 0,
    upcoming: 0,
    appointments: []
  });

  const [serviceData, setServiceData] = useState([]);
  const [providerData, setProviderData] = useState({
    available: 0,
    inSession: 0,
    upcoming: 0,
    onLeave: 0
  });

  const [attendanceData, setAttendanceData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (spId) fetchDashboardData();
  }, [spId]);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [today, growth, services, provider, attendance] = await Promise.all([
        getNTTodaySchedule(spId),
        getNTPatientGrowth(spId),
        getNTServiceTypePercentage(spId),
        getNTProviderAvailability(spId),
        getNTAttendanceRecords(spId),
      ]);

      setTodayData({
        totalAppointments: today?.totalAppointments || 0,
        completed: today?.completed || 0,
        yetToStart: today?.yetToStart || 0,
        ongoing: today?.ongoing || 0,
        cancellations: today?.cancellations || 0, // Ensure these are properly sourced or default to 0
        pendingLabResults: today?.pendingLabResults || 0,
        overdueFollowups: today?.overdueFollowups || 0,
        expiredPrescriptions: today?.expiredPrescriptions || 0,
        unassignedAppointments: today?.unassignedAppointments || 0
      });

      setGrowthData({
        totalWeek: growth?.totalWeek || 0,
        totalAll: growth?.totalAll || 0,
        upcoming: growth?.upcoming || 0,
        appointments: growth?.appointments || []
      });

      setServiceData(() => {
        const summary = services?.summary || {};
        return Object.entries(summary).map(([service_type_name, percentage]) => ({
          service_type_name,
          percentage,
        }));
      });

      setProviderData({
        available: provider?.available || 0,
        inSession: provider?.inSession || 0,
        upcoming: provider?.upcoming || 0,
        onLeave: provider?.onLeave || 0 // Ensure this is handled if it comes from API
      });

      setAttendanceData(attendance || []);
    } catch (error) {
      console.error("Error fetching Nursing/Therapy dashboard data:", error);
      // Set to default empty states on error to prevent breaking
      setTodayData({ totalAppointments: 0, completed: 0, yetToStart: 0, ongoing: 0, cancellations: 0, pendingLabResults: 0, overdueFollowups: 0, expiredPrescriptions: 0, unassignedAppointments: 0 });
      setGrowthData({ totalWeek: 0, totalAll: 0, upcoming: 0, appointments: [] });
      setServiceData([]);
      setProviderData({ available: 0, inSession: 0, upcoming: 0, onLeave: 0 });
      setAttendanceData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getServiceChartData = () => {
    if (!serviceData || serviceData.length === 0) {
      return [{ name: 'No Data', value: 1 }]; // Use 1 for a single segment to show "No Data" clearly
    }
    return serviceData.slice(0, 4).map(service => ({
      name: service.service_type_name,
      value: service.percentage
    }));
  };

  const getPatientGrowthChartData = () => {
    if (growthData.appointments?.length > 0) {
      const weeklyData = {
        Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0
      };
      growthData.appointments.forEach(appt => {
        const date = new Date(appt.start_date);
        const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        if (weeklyData.hasOwnProperty(day)) {
          weeklyData[day]++;
        }
      });
      return Object.entries(weeklyData).map(([day, count]) => ({
        name: day,
        value: count
      }));
    }
    return [ // Default to all zeros for consistent chart appearance
      { name: 'Mon', value: 0 }, { name: 'Tue', value: 0 }, { name: 'Wed', value: 0 },
      { name: 'Thu', value: 0 }, { name: 'Fri', value: 0 }, { name: 'Sat', value: 0 }, { name: 'Sun', value: 0 }
    ];
  };

  const getProviderChartData = () => {
    const data = [
      { name: 'Available', value: providerData.available || 0 },
      { name: 'In Session', value: providerData.inSession || 0 },
      { name: 'Upcoming', value: providerData.upcoming || 0 },
      { name: 'On Leave', value: providerData.onLeave || 0 }
    ];
    const total = data.reduce((sum, item) => sum + item.value, 0);
    return total === 0
      ? [{ name: 'No Providers', value: 1 }] // Placeholder for no data
      : data;
  };

  const getRevenueChartData = () => {
    // This is a placeholder for future API integration.
    // For now, it will always show 0s, fulfilling the "coming soon" requirement.
    return [
      { name: 'Mon', value: 0 }, { name: 'Tue', value: 0 }, { name: 'Wed', value: 0 },
      { name: 'Thu', value: 0 }, { name: 'Fri', value: 0 }
    ];
  };

  const serviceColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981'];
  const providerColors = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
  const revenueColor = '#8b5cf6';

  const completionPercentage = todayData.totalAppointments > 0
    ? Math.round((todayData.completed / todayData.totalAppointments) * 100)
    : 0;

  const attendanceTableColumns = [
    { header: "Patient Name", key: "patient" },
    { header: "Provider", key: "provider" },
    { header: "Service", key: "service" },
    { header: "Scheduled", key: "scheduled" },
    { header: "Check-In", key: "checkIn" },
    { header: "Check-Out", key: "checkOut" },
    {
      header: "Status",
      key: "status",
      render: (status) => (
        <span className={`font-semibold ${
          status === "Completed" ? "text-green-600" :
          status === "In Progress" ? "text-blue-600" :
          "text-orange-600"
        }`}>
          {status}
        </span>
      ),
    },
  ];

const formatAttendanceData = () => {
  return attendanceData.map(record => ({
    patient: record.subscriber_name || 'N/A',
    provider: record.employee_name || 'N/A',
    service: record.service_subtype_name || 'N/A',
    scheduled: `${record.schedule_start || 'N/A'} - ${record.schedule_end || 'N/A'}`,
    checkIn: record.punch_in || 'N/A',
    checkOut: record.punch_out || 'N/A',
    status: getStatus(record)
  }));
};


  const getStatus = (record) => {
    if (record.status === 'completed') return 'Completed';
    if (record.punch_in && !record.punch_out) return 'In Progress';
    if (record.punch_in && record.punch_out) return 'Completed'; // This might be redundant with the first check depending on API `status` field
    return 'Scheduled';
  };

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
        {/* Header Section */}
        <header className="flex justify-between items-center">
          <div>
            <h4 className="font-page-title">Welcome back, {spName || 'User'}</h4>
            <p className="text-gray-600 mt-1">
              Here's your operational overview for today.
            </p>
          </div>
          <div className="text-gray-700 font-medium">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* Section A: At-a-Glance Operational Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Today's Schedule */}
          <DashboardCard
            title="Today's Schedule"
            buttonText="View Full Schedule"
            onButtonClick={() => console.log("View Full Schedule clicked")}
            buttonColor="bg-blue-500"
            buttonHoverColor="hover:bg-blue-600"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl font-bold text-blue-600">
                {todayData.totalAppointments}
              </div>
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 text-sm font-bold">
                {completionPercentage}%
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
              <div>Completed: <span className="font-medium text-gray-800">{todayData.completed}</span></div>
              <div>Ongoing: <span className="font-medium text-gray-800">{todayData.ongoing}</span></div>
              <div>Yet To Start: <span className="font-medium text-gray-800">{todayData.yetToStart}</span></div>
            </div>
          </DashboardCard>

          {/* Card 2: Urgent Alerts (Coming Soon...) - STATIC & ALWAYS SHOWN */}
          <DashboardCard
            title="Urgent Alerts (Coming Soon...)"
            buttonText="Coming Soon..."
            onButtonClick={() => console.log("Urgent Alerts - Coming Soon clicked")}
            buttonColor="bg-red-500"
            buttonHoverColor="hover:bg-red-600"
            disabled={true} // Disable the button as it's coming soon
          >
            <ul className="space-y-3 text-sm text-gray-700 mb-4">
              <li className="flex items-center">
                <i className="fas fa-exclamation-circle text-red-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayData.pendingLabResults}</span> Pending Lab Results Review
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-user-clock text-orange-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayData.overdueFollowups}</span> subscribers to Follow-up (Overdue)
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-prescription-bottle-alt text-yellow-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayData.expiredPrescriptions}</span> Expired Prescriptions to Renew
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-calendar-times text-purple-500 mr-2"></i>
                <span>
                  <span className="font-semibold">{todayData.unassignedAppointments}</span> Unassigned Appointments
                </span>
              </li>
            </ul>
          </DashboardCard>

          {/* Card 3: Subscribers Growth */}
          <DashboardCard
            title="Subscriber Growth"
            buttonText="View Subscriber Analytics"
            onButtonClick={() => console.log("View Subscriber Analytics clicked")}
            buttonColor="bg-green-500"
            buttonHoverColor="hover:bg-green-600"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl font-bold text-green-600">
                {growthData.totalWeek}
              </div>
              <span className="text-sm text-gray-500">New this week</span>
            </div>
            <div className="text-sm text-gray-600 mb-4">
              <p>Total Active Subscribers: <span className="font-medium text-gray-800">{growthData.totalAll}</span></p>
              <p>Subscribers with Upcoming Appointments: <span className="font-medium text-gray-800">{growthData.upcoming}</span></p>
              <div className="h-[80px]"> {/* Added a height to contain the MiniBarChart */}
                <MiniBarChart data={getPatientGrowthChartData()} barColor="#10b981" />
              </div>
            </div>
          </DashboardCard>
        </section>

        {/* Section B: Performance & Utilization */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 4: Service Utilization */}
          <DashboardCard
            title="Service Utilization"
            buttonText="View Service Analytics"
            onButtonClick={() => console.log("View Service Analytics clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
          >
            <div className="flex justify-center items-center h-32 mb-4">
              <MiniDonutChart data={getServiceChartData()} colors={serviceColors} />
            </div>
            <ul className="text-sm text-gray-700 space-y-1">
              {getServiceChartData().map((service, index) => (
                <li key={index} className="flex items-center">
                  <span
                    className="inline-block w-3 h-3 rounded-full mr-2"
                    style={{
                      backgroundColor: service.value > 0
                        ? serviceColors[index % serviceColors.length]
                        : '#e5e7eb' // Light grey for 0 values in chart legend
                    }}
                  ></span>
                  {service.name}: {service.value}%
                </li>
              ))}
              {/* Ensure a minimum number of list items for consistent layout if needed */}
              {getServiceChartData().length < 4 && Array.from({ length: 4 - getServiceChartData().length }).map((_, i) => (
                <li key={`placeholder-${i}`} className="flex items-center text-gray-400">
                  <span className="inline-block w-3 h-3 rounded-full mr-2 bg-gray-200"></span>
                  N/A: 0%
                </li>
              ))}
            </ul>
          </DashboardCard>

          {/* Card 5: Provider Availability */}
          <DashboardCard
            title="Provider Availability Today"
            buttonText="Manage Staff Schedule"
            onButtonClick={() => console.log("Manage Staff Schedule clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
          >
            <div className="flex justify-center items-center h-32 mb-4">
              <MiniDonutChart data={getProviderChartData()} colors={providerColors} />
            </div>
            <ul className="text-sm text-gray-700 space-y-1">
              {getProviderChartData().map((provider, index) => (
                <li key={index} className="flex items-center">
                  <span
                    className="inline-block w-3 h-3 rounded-full mr-2"
                    style={{
                      backgroundColor: provider.value > 0
                        ? providerColors[index % providerColors.length]
                        : '#e5e7eb'
                    }}
                  ></span>
                  {provider.name}: {provider.value}
                </li>
              ))}
               {/* Ensure a minimum number of list items for consistent layout if needed */}
               {getProviderChartData().length < 4 && Array.from({ length: 4 - getProviderChartData().length }).map((_, i) => (
                <li key={`placeholder-provider-${i}`} className="flex items-center text-gray-400">
                  <span className="inline-block w-3 h-3 rounded-full mr-2 bg-gray-200"></span>
                  N/A: 0
                </li>
              ))}
            </ul>
          </DashboardCard>

          {/* Card 6: Revenue Snapshot (Coming Soon...) - STATIC & ALWAYS SHOWN */}
          <DashboardCard
            title="Revenue Snapshot (Coming Soon...)"
            buttonText="Coming Soon..."
            onButtonClick={() => console.log("Revenue Snapshot - Coming Soon clicked")}
            buttonColor="bg-gray-200"
            buttonTextColor="text-gray-800"
            buttonHoverColor="hover:bg-gray-300"
            disabled={true} // Disable the button
          >
            <div className="text-4xl font-bold text-purple-600 mb-4">
              ₹ 0 {/* Changed to 0 as it's coming soon */}
            </div>
            <p className="text-sm text-gray-600 mb-4">Revenue Today</p>
            <div className="text-sm text-gray-700 space-y-1 mb-4">
              <p>Pending Payments: <span className="font-medium text-gray-800">₹0</span></p> {/* Placeholder */}
              <p>Recent Payments Received: <span className="font-medium text-gray-800">₹0</span></p> {/* Placeholder */}
              <div className="h-[80px]">
                <MiniBarChart data={getRevenueChartData()} barColor={revenueColor} />
              </div>
            </div>
          </DashboardCard>
        </section>

        {/* Section C: Recent Activity Log */}
        <section className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity & Provider Log</h3>
          <ActivityLogTable records={formatAttendanceData()} columns={attendanceTableColumns} />
          <div className="text-right mt-4">
            <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200">
              View All
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
};