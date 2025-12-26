import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const appointments = [
  {
    id: 1,
    patient: "John Smith",
    doctor: "Dr. Johnson",
    date: "2024-01-20",
    time: "09:00 AM",
    duration: "30 min",
    status: "Confirmed",
    type: "Consultation",
    department: "Cardiology"
  },
  {
    id: 2,
    patient: "Mary Wilson",
    doctor: "Dr. Brown",
    date: "2024-01-20",
    time: "10:30 AM",
    duration: "45 min",
    status: "In Progress",
    type: "Follow-up",
    department: "Endocrinology"
  },
  {
    id: 3,
    patient: "Robert Davis",
    doctor: "Dr. Miller",
    date: "2024-01-20",
    time: "11:00 AM",
    duration: "30 min",
    status: "Waiting",
    type: "Check-up",
    department: "Orthopedics"
  },
  {
    id: 4,
    patient: "Sarah Johnson",
    doctor: "Dr. Wilson",
    date: "2024-01-20",
    time: "02:00 PM",
    duration: "60 min",
    status: "Confirmed",
    type: "Consultation",
    department: "Gynecology"
  },
  {
    id: 5,
    patient: "Michael Brown",
    doctor: "Dr. Davis",
    date: "2024-01-21",
    time: "09:30 AM",
    duration: "30 min",
    status: "Scheduled",
    type: "Consultation",
    department: "Neurology"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Confirmed":
      return "bg-green-100 text-green-800";
    case "In Progress":
      return "bg-blue-100 text-blue-800";
    case "Waiting":
      return "bg-yellow-100 text-yellow-800";
    case "Scheduled":
      return "bg-purple-100 text-purple-800";
    case "Completed":
      return "bg-gray-100 text-gray-800";
    case "Cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function Appointments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("all");

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || appointment.status.toLowerCase() === filterStatus;
    const matchesDate = filterDate === "all" || appointment.date === filterDate;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">
            Manage and schedule patient appointments
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
          <CardDescription>Find appointments by patient, doctor, or department</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="in progress">In Progress</SelectItem>
                <SelectItem value="waiting">Waiting</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterDate} onValueChange={setFilterDate}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="2024-01-20">Today</SelectItem>
                <SelectItem value="2024-01-21">Tomorrow</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary/10 rounded-lg">
                    <Calendar className="h-6 w-6 text-primary mb-1" />
                    <span className="text-xs font-medium text-primary">
                      {appointment.date.split('-')[2]}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{appointment.patient}</h3>
                    <p className="text-muted-foreground">{appointment.doctor} • {appointment.department}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{appointment.time}</span>
                      </div>
                      <span>•</span>
                      <span>{appointment.duration}</span>
                      <span>•</span>
                      <span>{appointment.type}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={getStatusColor(appointment.status)}>
                    {appointment.status}
                  </Badge>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No appointments found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your search criteria or book a new appointment</p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Book New Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}