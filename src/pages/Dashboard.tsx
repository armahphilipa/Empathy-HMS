import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Clock, CreditCard, TrendingUp, AlertTriangle } from "lucide-react";

const stats = [
  {
    name: "Total Patients",
    value: "2,847",
    change: "+12%",
    changeType: "positive",
    icon: Users,
  },
  {
    name: "Today's Appointments",
    value: "24",
    change: "+3",
    changeType: "positive",
    icon: Calendar,
  },
  {
    name: "Pending Bills",
    value: "$12,450",
    change: "-8%",
    changeType: "negative",
    icon: CreditCard,
  },
  {
    name: "Staff on Duty",
    value: "18",
    change: "Normal",
    changeType: "neutral",
    icon: Clock,
  },
];

const recentAppointments = [
  { id: 1, patient: "John Smith", doctor: "Dr. Johnson", time: "09:00 AM", status: "Confirmed" },
  { id: 2, patient: "Mary Wilson", doctor: "Dr. Brown", time: "10:30 AM", status: "In Progress" },
  { id: 3, patient: "Robert Davis", doctor: "Dr. Miller", time: "11:00 AM", status: "Waiting" },
  { id: 4, patient: "Sarah Johnson", doctor: "Dr. Wilson", time: "02:00 PM", status: "Confirmed" },
];

const alerts = [
  { id: 1, message: "Low stock: Paracetamol (5 units left)", type: "warning" },
  { id: 2, message: "System backup completed successfully", type: "info" },
  { id: 3, message: "Dr. Smith's schedule updated", type: "info" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening at your hospital today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${
                stat.changeType === "positive" 
                  ? "text-green-600" 
                  : stat.changeType === "negative" 
                  ? "text-red-600" 
                  : "text-muted-foreground"
              }`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
            <CardDescription>Recent and upcoming appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{appointment.time}</p>
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                      appointment.status === "Confirmed" 
                        ? "bg-green-100 text-green-800" 
                        : appointment.status === "In Progress"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Alerts & Notifications</CardTitle>
            <CardDescription>Important updates and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                    alert.type === "warning" ? "text-yellow-500" : "text-blue-500"
                  }`} />
                  <p className="text-sm">{alert.message}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-accent transition-colors">
              <Users className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Add Patient</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-accent transition-colors">
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Book Appointment</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-accent transition-colors">
              <CreditCard className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Generate Bill</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-accent transition-colors">
              <TrendingUp className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">View Reports</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}