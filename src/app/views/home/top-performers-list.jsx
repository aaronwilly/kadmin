

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Badge } from "../../../components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Trophy, Medal, Video, ChevronRight } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { useNavigate } from "react-router-dom"

const categoryIcons = {
  "most-sales": <Trophy className="h-5 w-5 text-amber-500" />,
  "most-created": <Medal className="h-5 w-5 text-blue-500" />,
  "most-videos": <Video className="h-5 w-5 text-purple-500" />,
}

const categoryColors = {
  "most-sales": "from-amber-500 to-amber-300",
  "most-created": "from-blue-500 to-blue-300",
  "most-videos": "from-purple-500 to-purple-300",
}

const categoryTitles = {
  "most-sales": "Most Keys Sold",
  "most-created": "Most Keys Created",
  "most-videos": "Most Videos Created",
}

const categoryDescriptions = {
  "most-sales": "Users with the highest sales volume",
  "most-created": "Users who created the most keys",
  "most-videos": "Users who uploaded the most videos",
}

export default function TopPerformersList({ data }) {
  
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("mostKeysSold5")
  if(!data) return

  return (
    <Card>
      <div className={`h-1 bg-gradient-to-r ${categoryColors[activeTab]}`} />
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              {categoryIcons[activeTab]}
              <span>{categoryTitles[activeTab]}</span>
            </CardTitle>
            <CardDescription>{categoryDescriptions[activeTab]}</CardDescription>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-[400px]">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mostKeysSold5">Most Sales</TabsTrigger>
              <TabsTrigger value="mostKeysBought5">Most Bought</TabsTrigger>
              <TabsTrigger value="mostVideos5">Most Videos</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {data[activeTab].map((performer, index) => (
              <motion.div
                key={performer.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-accent/10 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <span className="font-bold text-primary">{index + 1}</span>
                </div>
                <Avatar className="h-12 w-12 border-2 border-background shadow-sm cursor-pointer" onClick={() => navigate(`/contents/users/${performer.creator.account}`)}>
                  <AvatarImage
                    src={performer.creator.avatar}
                    alt={performer.creator.name}
                  />
                  <AvatarFallback>{(performer.creator.name || performer.creator.email).charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center">
                    <p className="font-medium">{performer.creator.name || performer.creator.email}</p>
                    {index === 0 && (
                      <Badge className="ml-2 bg-amber-500 hover:bg-amber-600">
                        <Trophy className="mr-1 h-3 w-3" />
                        Top
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">
                      {performer.count}{" "}
                      <span className="text-muted-foreground font-normal">
                        {activeTab === "mostKeysSold5"
                          ? "keys sold"
                          : activeTab === "mostKeysBought5"
                            ? "keys bought"
                            : "videos uploaded"}
                      </span>
                    </p>
                    {/* <span className="text-xs text-emerald-500 font-medium">{performer.change}</span> */}
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
