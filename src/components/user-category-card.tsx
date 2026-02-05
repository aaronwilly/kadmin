import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface UserCategoryCardProps {
  title: string
  count: number
  users: string[]
  accentColor?: string
}

export default function UserCategoryCard({
  title,
  count,
  users,
  accentColor = "bg-primary/10",
}: UserCategoryCardProps) {
  return (
    <Card className="h-full overflow-hidden border-0 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.05)]">
      <div className={`h-[3px] ${accentColor}`} />
      <CardHeader className="pb-2 pt-4">
        <div className="flex justify-between items-center">
          <CardTitle className="text-base font-medium text-gray-700">{title}</CardTitle>
          <span className="text-xl font-semibold">{count}</span>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="px-4 pb-4">
          <div className="rounded-md overflow-hidden">
            <div className="max-h-[180px] overflow-auto">
              {users.map((user, index) => (
                <div
                  key={index}
                  className="py-2 px-3 text-sm border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  {user}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
