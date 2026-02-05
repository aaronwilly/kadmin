

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"

export default function TopPerformerCard({ title, description, user, percent = 50, onGoUserPage }) {

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary to-primary/60" />
        <CardHeader className="pb-2">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.2,
              }}
              className="cursor-pointer"
              onClick={onGoUserPage}
            >
              <Avatar className="h-20 w-20 border-4 border-background shadow-md">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="text-2xl">{user.name?.charAt(0)}</AvatarFallback>
              </Avatar>
            </motion.div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold">{(user.name)}</h3>

              <div className="flex items-baseline gap-2">
                <motion.span
                  className="text-3xl font-bold"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {user.stat}
                </motion.span>
                <span className="text-muted-foreground">{user.statLabel}</span>
              </div>

              <div className="flex items-center gap-1">
                {user.changeType === "increase" ? (
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                ) : user.changeType === "decrease" ? (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                ) : null}
                <span
                  className={
                    user.changeType === "increase"
                      ? "text-emerald-500"
                      : user.changeType === "decrease"
                        ? "text-red-500"
                        : "text-muted-foreground"
                  }
                >
                  {user.change} 
                   &nbsp;from last month
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <motion.div
              className="h-2 rounded-full bg-primary/20"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ delay: 0.8, duration: 0.5 }}
              />
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
