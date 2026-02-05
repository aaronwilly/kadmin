

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "../../../components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { ArrowUpRight, TrendingUp } from "lucide-react"

// Generate sample data for the chart
const generateChartData = (days, trend = "up") => {
  const data = []
  const now = new Date()

  let baseValue = 100

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)

    // Generate a value based on the trend
    const randomFactor = Math.random() * 30 - 15 // Random value between -15 and 15

    if (trend === "up") {
      baseValue += Math.random() * 15 + randomFactor
    } else if (trend === "down") {
      baseValue -= Math.random() * 15 + randomFactor
      baseValue = Math.max(baseValue, 20) // Ensure it doesn't go too low
    } else {
      baseValue += randomFactor
      baseValue = Math.max(baseValue, 50) // Ensure it doesn't go too low
    }

    data.push({
      date: date.toISOString().split("T")[0],
      sales: Math.round(baseValue),
      revenue: Math.round(baseValue * (Math.random() * 5 + 5)), // Revenue is sales * random price between 5-10
    })
  }

  return data
}

// Sample data for different time periods
const chartData = {
  "7d": generateChartData(7, "up"),
  "14d": generateChartData(14, "stable"),
  "30d": generateChartData(30, "up"),
}

export default function KeysChart() {
  const [activeTab, setActiveTab] = useState("7d")

  // Calculate percentage change
  const calculateChange = (data) => {
    if (data.length < 2) return { value: 0, isPositive: true }

    const firstValue = data[0].sales
    const lastValue = data[data.length - 1].sales
    const change = ((lastValue - firstValue) / firstValue) * 100

    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change >= 0,
    }
  }

  const currentData = chartData[activeTab]
  const change = calculateChange(currentData)

  // Format date for x-axis
  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base font-medium flex items-center">
              <TrendingUp className="mr-2 h-4 w-4" />
              Keys Sales Trend
            </CardTitle>
            <CardDescription>Sales performance over time</CardDescription>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-[180px]">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="7d">7d</TabsTrigger>
              <TabsTrigger value="14d">14d</TabsTrigger>
              <TabsTrigger value="30d">30d</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Total Sales</p>
            <p className="text-2xl font-bold">
              {currentData.reduce((sum, item) => sum + item.sales, 0).toLocaleString()} keys
            </p>
          </div>
          <div className={`flex items-center ${change.isPositive ? "text-emerald-500" : "text-red-500"}`}>
            <ArrowUpRight className={`h-4 w-4 mr-1 ${!change.isPositive && "rotate-180"}`} />
            <span className="font-medium">{change.value}%</span>
          </div>
        </div>

        <motion.div
          className="h-[300px] w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          key={activeTab} // Re-render animation when tab changes
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 12 }}
                tickMargin={10}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 12 }} tickMargin={10} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => [value.toLocaleString(), ""]}
                labelFormatter={(label) => formatDate(label)}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="sales"
                name="Keys Sold"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#salesGradient)"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue ($)"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#revenueGradient)"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </CardContent>
    </Card>
  )
}
