import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, DollarSign, FileText, Download, Calendar } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const bills = [
  {
    id: "INV-001",
    patient: "John Smith",
    date: "2024-01-15",
    amount: 250.00,
    status: "Paid",
    services: ["Consultation", "Blood Test"],
    paymentMethod: "Insurance",
    dueDate: "2024-01-30"
  },
  {
    id: "INV-002",
    patient: "Mary Wilson",
    date: "2024-01-18",
    amount: 450.00,
    status: "Pending",
    services: ["X-Ray", "Consultation", "Medication"],
    paymentMethod: "Cash",
    dueDate: "2024-02-02"
  },
  {
    id: "INV-003",
    patient: "Robert Davis",
    date: "2024-01-20",
    amount: 150.00,
    status: "Overdue",
    services: ["Follow-up"],
    paymentMethod: "Credit Card",
    dueDate: "2024-01-25"
  },
  {
    id: "INV-004",
    patient: "Sarah Johnson",
    date: "2024-01-22",
    amount: 800.00,
    status: "Paid",
    services: ["Surgery", "Room Charges", "Medication"],
    paymentMethod: "Insurance",
    dueDate: "2024-02-05"
  },
  {
    id: "INV-005",
    patient: "Michael Brown",
    date: "2024-01-23",
    amount: 320.00,
    status: "Pending",
    services: ["MRI Scan", "Consultation"],
    paymentMethod: "Cash",
    dueDate: "2024-02-07"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Paid":
      return "bg-green-100 text-green-800";
    case "Pending":
      return "bg-yellow-100 text-yellow-800";
    case "Overdue":
      return "bg-red-100 text-red-800";
    case "Cancelled":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function Billing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || bill.status.toLowerCase() === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = bills.filter(bill => bill.status === "Paid").reduce((sum, bill) => sum + bill.amount, 0);
  const pendingAmount = bills.filter(bill => bill.status === "Pending").reduce((sum, bill) => sum + bill.amount, 0);
  const overdueAmount = bills.filter(bill => bill.status === "Overdue").reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Payments</h1>
          <p className="text-muted-foreground">
            Manage invoices, payments, and financial records
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </div>

      {/* Financial Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">From paid invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">${pendingAmount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${overdueAmount.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Past due date</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter Bills</CardTitle>
          <CardDescription>Find invoices by patient name or invoice ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search bills..."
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
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bills List */}
      <div className="space-y-4">
        {filteredBills.map((bill) => (
          <Card key={bill.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary/10 rounded-lg">
                    <FileText className="h-6 w-6 text-primary mb-1" />
                    <span className="text-xs font-medium text-primary">
                      {bill.id.split('-')[1]}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{bill.patient}</h3>
                    <p className="text-muted-foreground">Invoice: {bill.id}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Date: {bill.date}</span>
                      <span>•</span>
                      <span>Due: {bill.dueDate}</span>
                      <span>•</span>
                      <span>{bill.paymentMethod}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {bill.services.map((service, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-2xl font-bold">${bill.amount.toFixed(2)}</div>
                    <Badge className={getStatusColor(bill.status)}>
                      {bill.status}
                    </Badge>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    {bill.status !== "Paid" && (
                      <Button size="sm">
                        Mark Paid
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBills.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No bills found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your search criteria or create a new invoice</p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Invoice
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}