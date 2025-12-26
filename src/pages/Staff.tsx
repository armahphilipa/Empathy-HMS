import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreHorizontal, UserCheck, Phone, Mail, Briefcase } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const staff = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Doctor",
    department: "Cardiology",
    specialization: "Interventional Cardiology",
    phone: "(555) 123-4567",
    email: "dr.johnson@hospital.com",
    status: "On Duty",
    experience: "15 years",
    shift: "Morning"
  },
  {
    id: 2,
    name: "Dr. Michael Brown",
    role: "Doctor",
    department: "Neurology",
    specialization: "Neurosurgery",
    phone: "(555) 987-6543",
    email: "dr.brown@hospital.com",
    status: "On Duty",
    experience: "12 years",
    shift: "Evening"
  },
  {
    id: 3,
    name: "Emily Wilson",
    role: "Nurse",
    department: "Emergency",
    specialization: "Critical Care",
    phone: "(555) 456-7890",
    email: "e.wilson@hospital.com",
    status: "On Leave",
    experience: "8 years",
    shift: "Night"
  },
  {
    id: 4,
    name: "Jennifer Davis",
    role: "Receptionist",
    department: "Administration",
    specialization: "Patient Relations",
    phone: "(555) 234-5678",
    email: "j.davis@hospital.com",
    status: "On Duty",
    experience: "5 years",
    shift: "Morning"
  },
  {
    id: 5,
    name: "Robert Miller",
    role: "Technician",
    department: "Radiology",
    specialization: "MRI/CT Scan",
    phone: "(555) 345-6789",
    email: "r.miller@hospital.com",
    status: "On Duty",
    experience: "10 years",
    shift: "Morning"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "On Duty":
      return "bg-green-100 text-green-800";
    case "Off Duty":
      return "bg-gray-100 text-gray-800";
    case "On Leave":
      return "bg-yellow-100 text-yellow-800";
    case "Unavailable":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getRoleColor = (role: string) => {
  switch (role) {
    case "Doctor":
      return "bg-blue-100 text-blue-800";
    case "Nurse":
      return "bg-purple-100 text-purple-800";
    case "Technician":
      return "bg-orange-100 text-orange-800";
    case "Receptionist":
      return "bg-teal-100 text-teal-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function Staff() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterDepartment, setFilterDepartment] = useState("all");

  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || member.role.toLowerCase() === filterRole;
    const matchesDepartment = filterDepartment === "all" || member.department.toLowerCase() === filterDepartment;
    
    return matchesSearch && matchesRole && matchesDepartment;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff Management</h1>
          <p className="text-muted-foreground">
            Manage hospital staff and their roles
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Staff Member
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter Staff</CardTitle>
          <CardDescription>Find staff members by name, department, or specialization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="doctor">Doctor</SelectItem>
                <SelectItem value="nurse">Nurse</SelectItem>
                <SelectItem value="technician">Technician</SelectItem>
                <SelectItem value="receptionist">Receptionist</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="neurology">Neurology</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
                <SelectItem value="administration">Administration</SelectItem>
                <SelectItem value="radiology">Radiology</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Staff Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStaff.map((member) => (
          <Card key={member.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription>{member.department}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                    <DropdownMenuItem>View Schedule</DropdownMenuItem>
                    <DropdownMenuItem>Performance</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className={getRoleColor(member.role)}>
                  {member.role}
                </Badge>
                <Badge className={getStatusColor(member.status)}>
                  {member.status}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>{member.specialization}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{member.email}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Experience:</span>
                  <span className="font-medium">{member.experience}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shift:</span>
                  <span className="font-medium">{member.shift}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No staff members found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your search criteria</p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add New Staff Member
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}