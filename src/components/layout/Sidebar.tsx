import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Users,
  Calendar,
  CreditCard,
  Package,
  BarChart,
  UserCheck,
  Home,
  X,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Patients", href: "/patients", icon: Users },
  { name: "Appointments", href: "/appointments", icon: Calendar },
  { name: "Staff", href: "/staff", icon: UserCheck },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Reports", href: "/reports", icon: BarChart },
  { name: "AI Assistant", href: "/ai-assistant", icon: MessageSquare },
];

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const Sidebar = ({ open, setOpen }: SidebarProps) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile sidebar */}
      <div className={cn(
        "fixed inset-0 z-50 lg:hidden",
        open ? "block" : "hidden"
      )}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setOpen(false)} />
        <div className="fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border">
          <SidebarContent location={location} />
          <div className="absolute top-4 right-4 lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-card border-r border-border px-6 pb-4">
          <SidebarContent location={location} />
        </div>
      </div>
    </>
  );
};

const SidebarContent = ({ location }: { location: any }) => (
  <>
    <div className="flex h-16 shrink-0 items-center">
      <div className="flex items-center space-x-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <UserCheck className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">HMS</h1>
          <p className="text-sm text-muted-foreground">Hospital Management</p>
        </div>
      </div>
    </div>
    <nav className="flex flex-1 flex-col">
      <ul role="list" className="flex flex-1 flex-col gap-y-7">
        <li>
          <ul role="list" className="-mx-2 space-y-1">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={cn(
                    location.pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                    "group flex gap-x-3 rounded-md p-2 text-sm font-medium leading-6 transition-colors"
                  )}
                >
                  <item.icon
                    className={cn(
                      location.pathname === item.href ? "text-accent-foreground" : "text-muted-foreground group-hover:text-foreground",
                      "h-5 w-5 shrink-0"
                    )}
                  />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  </>
);