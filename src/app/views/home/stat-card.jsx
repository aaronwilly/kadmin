

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
import { ShieldAlert, Trash2, Lock, Home } from "lucide-react"
// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "../../../components/ui/chart"

export default function StatCard({ title, total, deleted, flagged, icon, color, locked }) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    purple: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  }

  const chartColors = {
    blue: ["#3b82f6", "#93c5fd", "#dbeafe"],
    purple: ["#8b5cf6", "#c4b5fd", "#ede9fe"],
    amber: ["#f59e0b", "#fcd34d", "#fef3c7"],
    emerald: ["#10b981", "#6ee7b7", "#d1fae5"],
  }

  // Calculate the active (not deleted or flagged) count
  const active = total - deleted - (flagged || locked)

  // Prepare data for the donut chart
  // const data = [
  //   { name: "Active", value: active },
  //   { name: "Deleted", value: deleted },
  //   { name: "Flagged", value: flagged },
  // ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className={`rounded-full p-2 ${colorClasses[color]}`}>{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{total.toLocaleString()}</div>

          {/* <div className="mt-4 h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  animationDuration={1000}
                  animationBegin={300}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartColors[color][index]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} ${title}`, ""]}
                  contentStyle={{
                    borderRadius: "0.5rem",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div> */}

          <div className="mt-2 space-y-2">
            <div className="flex items-center text-sm text-muted-foreground">
              <div className="h-3 w-3 rounded-full mr-2" style={{ backgroundColor: chartColors[color][0] }}></div>
              <Home className="mr-1 h-4 w-4" />
              <span className="flex-1">Active</span>
              <span>{active.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <div className="h-3 w-3 rounded-full mr-2" style={{ backgroundColor: chartColors[color][1] }}></div>
              <Trash2 className="mr-1 h-4 w-4" />
              <span className="flex-1">Deleted</span>
              <span>{deleted.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <div className="h-3 w-3 rounded-full mr-2" style={{ backgroundColor: chartColors[color][2] }}></div>
              {flagged ? <ShieldAlert className="mr-1 h-4 w-4" /> : <Lock className="mr-1 h-4 w-4" />}
              <span className="flex-1">{flagged ? 'Flagged' : 'Locked'}</span>
              <span>{(flagged || locked).toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
