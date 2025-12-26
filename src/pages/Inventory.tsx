import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Package, AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const inventory = [
  {
    id: 1,
    name: "Paracetamol",
    category: "Medicine",
    brand: "Generic",
    currentStock: 5,
    minStock: 50,
    maxStock: 500,
    unit: "Tablets",
    price: 0.50,
    supplier: "PharmaCorp",
    lastRestocked: "2024-01-10",
    expiryDate: "2025-06-15"
  },
  {
    id: 2,
    name: "Surgical Gloves",
    category: "Medical Supplies",
    brand: "MedSafe",
    currentStock: 250,
    minStock: 100,
    maxStock: 1000,
    unit: "Pairs",
    price: 2.50,
    supplier: "MedSupply Co.",
    lastRestocked: "2024-01-20",
    expiryDate: "2026-01-20"
  },
  {
    id: 3,
    name: "Insulin",
    category: "Medicine",
    brand: "DiabetesPlus",
    currentStock: 15,
    minStock: 20,
    maxStock: 100,
    unit: "Vials",
    price: 25.00,
    supplier: "BioPharma",
    lastRestocked: "2024-01-15",
    expiryDate: "2024-12-31"
  },
  {
    id: 4,
    name: "X-Ray Films",
    category: "Equipment",
    brand: "ImageTech",
    currentStock: 75,
    minStock: 25,
    maxStock: 200,
    unit: "Sheets",
    price: 15.00,
    supplier: "TechMed",
    lastRestocked: "2024-01-18",
    expiryDate: "2027-01-18"
  },
  {
    id: 5,
    name: "Bandages",
    category: "Medical Supplies",
    brand: "WoundCare",
    currentStock: 200,
    minStock: 50,
    maxStock: 500,
    unit: "Rolls",
    price: 3.00,
    supplier: "HealthSupply",
    lastRestocked: "2024-01-22",
    expiryDate: "2026-01-22"
  },
];

const getStockStatus = (current: number, min: number) => {
  if (current <= min * 0.5) return { status: "Critical", color: "bg-red-100 text-red-800" };
  if (current <= min) return { status: "Low", color: "bg-yellow-100 text-yellow-800" };
  return { status: "Good", color: "bg-green-100 text-green-800" };
};

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    
    const stockStatus = getStockStatus(item.currentStock, item.minStock).status.toLowerCase();
    const matchesStatus = filterStatus === "all" || stockStatus === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => getStockStatus(item.currentStock, item.minStock).status !== "Good").length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.price), 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">
            Track medical supplies, medicines, and equipment
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      {/* Inventory Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems}</div>
            <p className="text-xs text-muted-foreground">Items in inventory</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Items need restocking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Current inventory value</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter Inventory</CardTitle>
          <CardDescription>Find items by name, brand, or supplier</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="medicine">Medicine</SelectItem>
                <SelectItem value="medical supplies">Medical Supplies</SelectItem>
                <SelectItem value="equipment">Equipment</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stock Levels</SelectItem>
                <SelectItem value="good">Good Stock</SelectItem>
                <SelectItem value="low">Low Stock</SelectItem>
                <SelectItem value="critical">Critical Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredInventory.map((item) => {
          const stockStatus = getStockStatus(item.currentStock, item.minStock);
          const stockPercentage = (item.currentStock / item.maxStock) * 100;
          
          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription>{item.brand} • {item.category}</CardDescription>
                  </div>
                  <Badge className={stockStatus.color}>
                    {stockStatus.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current Stock:</span>
                    <span className="font-medium">{item.currentStock} {item.unit}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        stockStatus.status === "Critical" ? "bg-red-500" :
                        stockStatus.status === "Low" ? "bg-yellow-500" : "bg-green-500"
                      }`}
                      style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Min: {item.minStock}</span>
                    <span>Max: {item.maxStock}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price per unit:</span>
                    <span className="font-medium">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total value:</span>
                    <span className="font-medium">${(item.currentStock * item.price).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Supplier:</span>
                    <span className="font-medium">{item.supplier}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last restocked:</span>
                    <span className="font-medium">{item.lastRestocked}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expiry:</span>
                    <span className="font-medium">{item.expiryDate}</span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" className="flex-1">
                    Restock
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredInventory.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No items found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your search criteria or add new items</p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add New Item
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}