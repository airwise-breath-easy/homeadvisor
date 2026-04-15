import { expenses, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Receipt, FileDown, CreditCard, Building2 } from "lucide-react";

export default function ExpensesPage() {
  const totalAll = expenses.reduce((s, e) => s + e.amount, 0);
  const maintenanceTotal = expenses.filter((e) => e.category === "Maintenance").reduce((s, e) => s + e.amount, 0);
  const improvementTotal = expenses.filter((e) => e.category === "Improvement").reduce((s, e) => s + e.amount, 0);
  const taxDeductible = expenses.filter((e) => e.taxDeductible).reduce((s, e) => s + e.amount, 0);

  const byCategory: Record<string, number> = {};
  expenses.forEach((e) => {
    byCategory[e.subCategory] = (byCategory[e.subCategory] || 0) + e.amount;
  });
  const sortedCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expense Ledger</h1>
          <p className="text-sm text-gray-500 mt-1">{expenses.length} expenses across {properties.length} properties</p>
        </div>
        <div className="flex gap-2">
          <button className="border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
            <FileDown className="w-4 h-4" /> Export CSV
          </button>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
            + Add Expense
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">${totalAll.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Maintenance</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">${maintenanceTotal.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">{expenses.filter((e) => e.category === "Maintenance").length} expenses</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Improvements</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">${improvementTotal.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">Capital improvements</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Tax Deductible</p>
            <p className="text-2xl font-bold text-purple-600 mt-1">${taxDeductible.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">{expenses.filter((e) => e.taxDeductible).length} deductible items</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Spending by Category */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedCategories.map(([cat, amount]) => (
                <div key={cat} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-sm text-gray-700">{cat}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">${amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* By Property */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Spending by Property</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {properties.map((prop) => {
                const propTotal = expenses.filter((e) => e.propertyId === prop.id).reduce((s, e) => s + e.amount, 0);
                const propCount = expenses.filter((e) => e.propertyId === prop.id).length;
                return (
                  <div key={prop.id} className="p-4 border border-gray-100 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{prop.name}</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">${propTotal.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">{propCount} expenses</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction List */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {sorted.map((expense) => {
              const property = properties.find((p) => p.id === expense.propertyId);
              return (
                <div key={expense.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${expense.category === "Improvement" ? "bg-emerald-50" : "bg-blue-50"}`}>
                      {expense.category === "Improvement" ? (
                        <TrendingUp className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Receipt className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{expense.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <span>{expense.vendor}</span>
                        <span className="text-gray-300">|</span>
                        <span>{property?.name}</span>
                        <span className="text-gray-300">|</span>
                        <span>{new Date(expense.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      {expense.taxDeductible && (
                        <Badge variant="outline" className="text-[10px] py-0 border-purple-200 text-purple-600">Tax Ded.</Badge>
                      )}
                      <Badge variant="secondary" className="text-[10px] py-0">{expense.subCategory}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">${expense.amount.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1 justify-end">
                        <CreditCard className="w-2.5 h-2.5" /> {expense.paymentMethod}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
