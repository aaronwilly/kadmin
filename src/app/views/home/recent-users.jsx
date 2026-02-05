import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Clock } from "lucide-react"
import { format } from "date-fns"
import { GetUserAnalyticsV1 } from "app/common/api"
import { useNavigate } from "react-router-dom"

// Format the date in a user-friendly way
const formatCreatedAt = (x) => {
  const date = new Date(x)
  const now = new Date()
  const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

  if (diffHours < 1) {
    return "Just now"
  } else if (diffHours < 24) {
    return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} ago`
  } else {
    return format(date, "MMM d, h:mm a")
  }
}

export default function RecentUsers() {

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("24h")
  const [visibleUsers, setVisibleUsers] = useState([])

  useEffect(() => {
    loadUsers(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  const loadUsers = async (type) => {
    const response = await GetUserAnalyticsV1({ type })
    setVisibleUsers(response.users)
  }

  return (
    <div className="space-y-4">
      <Tabs defaultValue="24h" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="24h">24 Hours</TabsTrigger>
          <TabsTrigger value="1w">1 Week</TabsTrigger>
          <TabsTrigger value="1m">1 Month</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-3">
          <AnimatePresence initial={false} mode="wait">
            {visibleUsers.map((user, index) => (
              <motion.div
                key={user.email}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-3 mb-3 p-2 rounded-lg hover:bg-accent/10 transition-colors"
              >
                <Avatar onClick={() => navigate(`/contents/users/${user.account}`)} className='cursor-pointer'>
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.email?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 truncate">
                  <p className="text-sm font-medium">{user.name || user.firstName || user.username || '-'}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email || user.phone}</p>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex h-2 w-2 rounded-full bg-green-500">
                    <span className="sr-only">Online</span>
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    <Clock className="h-3 w-3 mr-1" />
                    {formatCreatedAt(user.createdAt)}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </div>
  )
}
