

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Users, Video, ImageIcon, Key, TrendingUp, Star, HelpCircle, Award, RefreshCw, Coins } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Badge } from "../../../components/ui/badge"
import { Progress } from "../../../components/ui/progress"
import StatCard from "./stat-card"
import LeaderboardCard from "./leaderboard-card"
import RecentUsers from "./recent-users"
import SupportTable from "./support-table"
import KeysGrid from "./keys-grid"
// import KeysChart from "./keys-chart"
import TopPerformerCard from "./top-performer-card"
import OverviewStats from "./overview-stats"
import TopPerformersList from "./top-performers-list"
import HeroAnimation from "./hero-animation"
import { GetCounts, GetUserAnalyticsLeaderboard1, GetUserAnalyticsLeaderboard2, GetUserAnalyticsTotal } from "app/common/api"
import { useNavigate } from "react-router-dom"

export default function DashboardPage() {

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [countList, setCountList] = useState([]);
  const [leaderData, setLeaderData] = useState();
  const [leaderTotals, setLeaderTotals] = useState();
  const [totalData, setTotalData] = useState();

  useEffect(() => {
    const loadCountList = async () => {
      const response = await GetCounts();
      setCountList(response);
    }

    const loadLeaderboard = async () => {
      const response1 = await GetUserAnalyticsLeaderboard1();
      const response2 = await GetUserAnalyticsLeaderboard2();
      setLeaderData(response1);
      setLeaderTotals(response2);
    }

    const loadTotals = async () => {
      const response = await GetUserAnalyticsTotal();
      setTotalData(response);
    }

    loadCountList();
    loadLeaderboard();
    loadTotals();
  }, [])


  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simulate a page refresh with a loading state
    setTimeout(() => {
      window.location.reload()
    }, 500)
  }

  if (countList.length === 0 || !leaderData || !leaderTotals) return <></>

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">

      <HeroAnimation />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Event Dashboard</h1>
            <Button onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh Page
            </Button>
          </div>
          <p className="text-muted-foreground">Monitor your event statistics, leaderboard, and support requests.</p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-6">
              <StatCard title="Users" total={countList[0].amount} deleted={countList[0].delCount} flagged={countList[0].fraudCount} icon={<Users />} color="blue" />
              <StatCard title="Videos" total={countList[1].amount} deleted={countList[1].videoDeletedCount} locked={countList[1].videoLockedCount} icon={<Video />} color="purple" />
              <StatCard title="Images" total={countList[2].amount} deleted={countList[2].imageDeletedCount} locked={countList[2].imageLockedCount} icon={<ImageIcon />} color="amber" />
              <StatCard title="Keys" total={countList[3].amount} deleted={countList[3].onSaleKeys} flagged={countList[3].fraudKeysCount} icon={<Key />} color="emerald" />
            </div>

            <OverviewStats data={totalData} allusers={countList[0].amount} />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="col-span-2 space-y-6">
                {/* <KeysChart /> */}

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <div className="space-y-1">
                      <CardTitle className="text-base font-medium">
                        <TrendingUp className="mr-2 h-4 w-4 inline-block" />
                        Recently sold keys
                      </CardTitle>
                      <CardDescription>Top selling keys in the last 7 days</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <KeysGrid />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">
                    <Star className="mr-2 h-4 w-4 inline-block" />
                    New Users
                  </CardTitle>
                  <CardDescription>Filter users by join date</CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentUsers />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="leaderboard">
            <div className="mt-6 space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <TopPerformerCard
                  title="Most Keys Sold"
                  description="User with highest sales volume"
                  user={{
                    name: leaderData.mostKeysSold5[0].creator.name || '-',
                    avatar: leaderData.mostKeysSold5[0].creator.avatar,
                    stat: leaderData.mostKeysSold5[0].count,
                    statLabel: "keys sold",
                    change: "+24%",
                    changeType: "increase",
                  }}
                  onGoUserPage={() => navigate(`/contents/users/${leaderData.mostKeysSold5[0].creator.account}`)}
                  percent={24}
                />
                <TopPerformerCard
                  title="Most Videos Created"
                  description="User with highest video uploads"
                  user={{
                    name: leaderData.mostVideos5[0].creator.name || '-',
                    avatar: leaderData.mostVideos5[0].creator.avatar,
                    stat: leaderData.mostVideos5[0].count,
                    statLabel: "videos uploaded",
                    change: "+15%",
                    changeType: "increase",
                    percent: 15
                  }}
                  onGoUserPage={() => navigate(`/contents/users/${leaderData.mostVideos5[0].creator.account}`)}
                  percent={15}
                />
              </div>

              <TopPerformersList data={leaderData} />

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <LeaderboardCard
                  users={leaderData.topReferrals3}
                  title="Top Referrals"
                  icon={<Award className="h-5 w-5 text-amber-500" />}
                  color="amber"
                />
                <LeaderboardCard
                  users={leaderTotals.topCoinOwners}
                  title="Top Coin Owners"
                  icon={<Coins className="h-5 w-5 text-emerald-500" />}
                  color="emerald"
                />
                <LeaderboardCard
                  users={leaderTotals.topLikers}
                  title="Top Followers"
                  icon={<Star className="h-5 w-5 text-blue-500" />}
                  color="blue"
                />
                <LeaderboardCard
                  users={leaderTotals.topfollowings}
                  title="Top Followings"
                  icon={<Star className="h-5 w-5 text-purple-500" />}
                  color="purple"
                />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Event Leaderboard</CardTitle>
                  <CardDescription>Top performers ranked by points and engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {leaderTotals.topCreditsOwners.map((user, index) => (
                      <motion.div
                        key={user.email}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="flex items-center gap-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 cursor-pointer" onClick={()=>navigate(`/contents/users/${user.account}`)}>
                          <span className="font-bold text-primary">{index + 1}</span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{user.name}</p>
                            {index < 3 && (
                              <Badge variant={index === 0 ? "default" : index === 1 ? "secondary" : "outline"}>
                                {index === 0 ? "Gold" : index === 1 ? "Silver" : "Bronze"}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                            <p className="text-sm font-medium">{user.credit || 0} credits</p>
                          </div>
                          <Progress value={user.credit / totalData.totalCredits * 100} className="h-2" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="support">
            <div className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    <HelpCircle className="mr-2 h-5 w-5 inline-block" />
                    Support Requests
                  </CardTitle>
                  <CardDescription>Manage and respond to user support tickets</CardDescription>
                </CardHeader>
                <CardContent>
                  <SupportTable />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
