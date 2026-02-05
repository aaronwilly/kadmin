import { motion } from "framer-motion"
import { DollarSign, ArrowRightLeft, Users, FileText, TrendingUp, TrendingDown, Coins, Container } from "lucide-react"
import { Card, CardContent } from "../../../components/ui/card"

export default function TransactionStats({ data, allusers }) {
  
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-emerald-500 to-emerald-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20">
                  <DollarSign className="h-5 w-5 text-emerald-500" />
                </div>
                <h3 className="font-medium text-sm">Total Sales</h3>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-medium">+12.5%</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">${data.sales}</div>
              <p className="text-sm text-muted-foreground mt-1">From {data.transactions} transactions</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20">
                  <ArrowRightLeft className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="font-medium text-sm">Total Transfers</h3>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-medium">+8.2%</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">{data.transfers}</div>
              <p className="text-sm text-muted-foreground mt-1">Between {allusers} users</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-purple-500 to-purple-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-purple-50 dark:bg-purple-900/20">
                  <Users className="h-5 w-5 text-purple-500" />
                </div>
                <h3 className="font-medium text-sm">Total Referrals</h3>
              </div>
              <div className="flex items-center gap-1 text-red-500">
                <TrendingDown className="h-4 w-4" />
                <span className="text-xs font-medium">-3.1%</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">{data.referrals}</div>
              <p className="text-sm text-muted-foreground mt-1">Resulting in 312 new users</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-amber-500 to-amber-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-amber-50 dark:bg-amber-900/20">
                  <FileText className="h-5 w-5 text-amber-500" />
                </div>
                <h3 className="font-medium text-sm">Total Blogs</h3>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-medium">+5.7%</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">{data.blogs}</div>
              <p className="text-sm text-muted-foreground mt-1">With 18.5K total views</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-cyan-500 to-cyan-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-cyan-50 dark:bg-cyan-900/20">
                  <Coins className="h-5 w-5 text-cyan-500" />
                </div>
                <h3 className="font-medium text-sm">Total Coins</h3>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <span className="text-xs font-medium"></span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">{data.totalBalance?.toFixed(0)}</div>
              <p className="text-sm text-muted-foreground mt-1">Between {allusers} users</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
      >
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-red-500 to-red-300" />
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-red-50 dark:bg-red-900/20">
                  <Container className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="font-medium text-sm">Total Credits</h3>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                <span className="text-xs font-medium"></span>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold">{data.totalCredits?.toFixed(0)}</div>
              <p className="text-sm text-muted-foreground mt-1">Between {allusers} users</p>
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
