

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { useNavigate } from "react-router-dom"

export default function LeaderboardCard({ title, icon, color, users }) {

  const navigate = useNavigate();

  const colorClasses = {
    blue: "from-blue-500 to-blue-700",
    purple: "from-purple-500 to-purple-700",
    amber: "from-amber-500 to-amber-700",
    emerald: "from-emerald-500 to-emerald-700",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${colorClasses[color]}`} />
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium flex items-center">
            {icon}
            <span className="ml-2">{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {users?.map((user, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center">
                  <Avatar onClick={() => navigate(`/contents/users/${user?.creator?.account || user?.account}`)} className='cursor-pointer'>
                    <AvatarImage src={user?.creator?.avatar || user?.avatar} />
                    <AvatarFallback>{user?.creator?.name?.charAt(0) || user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.name || user?.creator?.name || user?.email}</p>
                  <p className="text-xs text-muted-foreground">{user?.count || user?.creator?.credit || user?.balance} </p>
                </div>
                <div className="font-medium">{index + 1}</div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
