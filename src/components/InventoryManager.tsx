'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { products } from '@/lib/data';
import { Package, Edit, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  price: number;
  lastUpdated: string;
}

export default function InventoryManager() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');

  // Initialize inventory from products data
  useEffect(() => {
    const initialInventory: InventoryItem[] = products.map((product, index) => ({
      id: `inv-${product.id}`,
      productId: product.id,
      productName: product.name,
      sku: `SKU-${product.id.toUpperCase()}`,
      currentStock: Math.floor(Math.random() * 100) + 10,
      minStock: 10,
      maxStock: 200,
      price: product.price,
      lastUpdated: new Date().toISOString().split('T')[0]
    }));
    setInventory(initialInventory);
  }, []);

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = stockFilter === 'all' ||
                         (stockFilter === 'low' && item.currentStock <= item.minStock) ||
                         (stockFilter === 'out' && item.currentStock === 0);
    
    return matchesSearch && matchesFilter;
  });

  const lowStockItems = inventory.filter(item => item.currentStock <= item.minStock && item.currentStock > 0);
  const outOfStockItems = inventory.filter(item => item.currentStock === 0);

  const handleEditStock = (item: InventoryItem) => {
    setEditingItem({ ...item });
    setIsEditDialogOpen(true);
  };

  const handleSaveStock = () => {
    if (!editingItem) return;

    setInventory(prev => prev.map(item => 
      item.id === editingItem.id 
        ? { ...editingItem, lastUpdated: new Date().toISOString().split('T')[0] }
        : item
    ));
    setIsEditDialogOpen(false);
    setEditingItem(null);
  };

  const handleBulkUpdate = (adjustment: number) => {
    setInventory(prev => prev.map(item => ({
      ...item,
      currentStock: Math.max(0, item.currentStock + adjustment),
      lastUpdated: new Date().toISOString().split('T')[0]
    })));
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.currentStock === 0) return { status: 'Out of Stock', variant: 'destructive' as const };
    if (item.currentStock <= item.minStock) return { status: 'Low Stock', variant: 'secondary' as const };
    return { status: 'In Stock', variant: 'default' as const };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Manage product stock levels and inventory</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => handleBulkUpdate(10)}
            className="flex items-center gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            Bulk +10
          </Button>
          <Button 
            variant="outline" 
            onClick={() => handleBulkUpdate(-10)}
            className="flex items-center gap-2"
          >
            <TrendingDown className="h-4 w-4" />
            Bulk -10
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">
              Products in inventory
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground">
              Items need restocking
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{outOfStockItems.length}</div>
            <p className="text-xs text-muted-foreground">
              Items unavailable
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Filters</CardTitle>
          <CardDescription>Search and filter inventory items</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by product name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={stockFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setStockFilter('all')}
              >
                All Items
              </Button>
              <Button
                variant={stockFilter === 'low' ? 'default' : 'outline'}
                onClick={() => setStockFilter('low')}
              >
                Low Stock
              </Button>
              <Button
                variant={stockFilter === 'out' ? 'default' : 'outline'}
                onClick={() => setStockFilter('out')}
              >
                Out of Stock
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
          <CardDescription>
            Showing {filteredInventory.length} of {inventory.length} items
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Min Stock</TableHead>
                  <TableHead>Max Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const stockStatus = getStockStatus(item);
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.productName}</TableCell>
                      <TableCell>{item.sku}</TableCell>
                      <TableCell>
                        <span className={`font-medium ${
                          item.currentStock === 0 ? 'text-red-600' :
                          item.currentStock <= item.minStock ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {item.currentStock}
                        </span>
                      </TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>{item.maxStock}</TableCell>
                      <TableCell>
                        <Badge variant={stockStatus.variant}>
                          {stockStatus.status}
                        </Badge>
                      </TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                      <TableCell>{item.lastUpdated}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditStock(item)}
                          className="flex items-center gap-1"
                        >
                          <Edit className="h-3 w-3" />
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Stock Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Stock Levels</DialogTitle>
            <DialogDescription>
              Update stock levels for {editingItem?.productName}
            </DialogDescription>
          </DialogHeader>
          {editingItem && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="currentStock" className="text-right">
                  Current Stock
                </Label>
                <Input
                  id="currentStock"
                  type="number"
                  min="0"
                  value={editingItem.currentStock}
                  onChange={(e) => setEditingItem({
                    ...editingItem,
                    currentStock: parseInt(e.target.value) || 0
                  })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="minStock" className="text-right">
                  Min Stock
                </Label>
                <Input
                  id="minStock"
                  type="number"
                  min="0"
                  value={editingItem.minStock}
                  onChange={(e) => setEditingItem({
                    ...editingItem,
                    minStock: parseInt(e.target.value) || 0
                  })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="maxStock" className="text-right">
                  Max Stock
                </Label>
                <Input
                  id="maxStock"
                  type="number"
                  min="0"
                  value={editingItem.maxStock}
                  onChange={(e) => setEditingItem({
                    ...editingItem,
                    maxStock: parseInt(e.target.value) || 0
                  })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">
                  Price
                </Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={editingItem.price}
                  onChange={(e) => setEditingItem({
                    ...editingItem,
                    price: parseFloat(e.target.value) || 0
                  })}
                  className="col-span-3"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveStock}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}