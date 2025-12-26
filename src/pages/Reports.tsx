import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Download, TrendingUp, Users, Calendar, DollarSign, FileText, Activity } from "lucide-react";

const reportCategories = [
  {
    title: "Patient Reports",
    description: "Patient statistics and demographics",
    icon: Users,
    reports: [
      { name: "Patient Demographics", lastGenerated: "2024-01-20", size: "2.3 MB" },
      { name: "Patient Visit History", lastGenerated: "2024-01-19", size: "1.8 MB" },
      { name: "Medical History Summary", lastGenerated: "2024-01-18", size: "3.1 MB" },
    ]
  },
  {
    title: "Financial Reports",
    description: "Revenue, billing, and payment analytics",
    icon: DollarSign,
    reports: [
      { name: "Monthly Revenue Report", lastGenerated: "2024-01-20", size: "1.5 MB" },
      { name: "Outstanding Bills", lastGenerated: "2024-01-20", size: "0.8 MB" },
      { name: "Insurance Claims", lastGenerated: "2024-01-19", size: "2.1 MB" },
    ]
  },
  {
    title: "Operational Reports",
    description: "Staff performance and hospital operations",
    icon: Activity,
    reports: [
      { name: "Staff Performance", lastGenerated: "2024-01-19", size: "1.2 MB" },
      { name: "Appointment Analytics", lastGenerated: "2024-01-20", size: "0.9 MB" },
      { name: "Department Efficiency", lastGenerated: "2024-01-18", size: "1.7 MB" },
    ]
  },
  {
    title: "Inventory Reports",
    description: "Stock levels and supply chain analytics",
    icon: FileText,
    reports: [
      { name: "Stock Level Report", lastGenerated: "2024-01-20", size: "1.1 MB" },
      { name: "Expiry Tracking", lastGenerated: "2024-01-19", size: "0.6 MB" },
      { name: "Supplier Performance", lastGenerated: "2024-01-17", size: "1.4 MB" },
    ]
  },
];

const quickStats = [
  {
    title: "Total Reports Generated",
    value: "247",
    change: "+12%",
    changeType: "positive",
    icon: FileText,
  },
  {
    title: "This Month",
    value: "23",
    change: "+8%",
    changeType: "positive",
    icon: Calendar,
  },
  {
    title: "Data Processing Time",
    value: "2.3s",
    change: "-15%",
    changeType: "positive",
    icon: Activity,
  },
  {
    title: "Report Downloads",
    value: "1,234",
    change: "+25%",
    changeType: "positive",
    icon: Download,
  },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Generate and view comprehensive hospital reports
          </p>
        </div>
        <Button>
          <BarChart className="mr-2 h-4 w-4" />
          Custom Report
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${
                stat.changeType === "positive" 
                  ? "text-green-600" 
                  : "text-red-600"
              }`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Categories */}
      <div className="space-y-6">
        {reportCategories.map((category) => (
          <Card key={category.title}>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <category.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle>{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.reports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{report.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Last generated: {report.lastGenerated} • {report.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">Ready</Badge>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button size="sm">
                        Generate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Custom Reports Section */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Report Builder</CardTitle>
          <CardDescription>Create custom reports with specific parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
              <Users className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-medium mb-2">Patient Analysis</h3>
              <p className="text-sm text-muted-foreground">Analyze patient data by demographics, conditions, and visits</p>
            </div>
            <div className="text-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
              <DollarSign className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-medium mb-2">Financial Analysis</h3>
              <p className="text-sm text-muted-foreground">Generate custom financial reports and revenue analysis</p>
            </div>
            <div className="text-center p-6 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
              <Activity className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-medium mb-2">Operations Analysis</h3>
              <p className="text-sm text-muted-foreground">Track operational metrics and performance indicators</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}