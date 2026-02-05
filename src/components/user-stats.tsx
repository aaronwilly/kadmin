import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserMinus, Shield, Apple, Clock } from "lucide-react"

interface StatCardProps {
  title: string
  value: number
  description: string
  icon: React.ReactNode
  className?: string
  accentColor: string
}

function StatCard({ title, value, description, icon, accentColor }: StatCardProps) {
  return (
    <Card className="border-0 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.05)]">
      <div className={`h-[3px] ${accentColor}`} />
      <CardHeader className="flex flex-row items-center justify-between pb-2 pt-4">
        <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-xl font-bold">{value.toLocaleString()}</div>
        <p className="text-xs text-gray-500">{description}</p>
      </CardContent>
    </Card>
  )
}

export default function UserStats() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <StatCard
        title="Total Users"
        value={1409}
        description="Active accounts"
        icon={<Users className="h-4 w-4 text-emerald-500" />}
        accentColor="bg-emerald-500"
      />
      <StatCard
        title="Deleted"
        value={139}
        description="Removed accounts"
        icon={<UserMinus className="h-4 w-4 text-slate-500" />}
        accentColor="bg-slate-400"
      />
      <StatCard
        title="Non-Email"
        value={76}
        description="Phone verified"
        icon={<Users className="h-4 w-4 text-amber-500" />}
        accentColor="bg-amber-500"
      />
      <StatCard
        title="Fraud"
        value={79}
        description="Flagged accounts"
        icon={<Shield className="h-4 w-4 text-red-500" />}
        accentColor="bg-red-500"
      />
      <StatCard
        title="Apple"
        value={216}
        description="Apple ID users"
        icon={<Apple className="h-4 w-4 text-sky-500" />}
        accentColor="bg-sky-500"
      />
      <StatCard
        title="Temporary"
        value={67}
        description="Trial accounts"
        icon={<Clock className="h-4 w-4 text-purple-500" />}
        accentColor="bg-purple-500"
      />
    </div>
  )
}
