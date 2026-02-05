

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Sparkles, Zap, Users, Calendar, Star, Trophy, Music, Ticket } from "lucide-react"
import { Badge } from "../../../components/ui/badge"

export default function HeroAnimation() {

  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  return (
    <div ref={ref} className="w-full h-[400px] relative overflow-hidden bg-gradient-to-r from-primary/90 to-primary">
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: Math.random() * 0.5 + 0.1,
              scale: Math.random() * 1 + 0.5,
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container relative z-10 h-full mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        
        <motion.div
          className="text-white space-y-4 md:w-1/2 pt-10 md:pt-0"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <motion.div
            className="flex items-center gap-2"
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <div className="bg-white/20 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <Badge className="bg-white/20 text-white hover:bg-white/30 px-3">LIVE NOW</Badge>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl font-bold tracking-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            KLIK
            <span className="text-white/80 ml-2">2025</span>
          </motion.h1>

          <motion.p
            className="text-white/80 text-lg max-w-md"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            The ultimate event experience platform connecting participants worldwide
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 pt-2"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Badge className="bg-white/20 text-white hover:bg-white/30">
              <Users className="h-3 w-3 mr-1" />
              5,000+ Attendees
            </Badge>
            <Badge className="bg-white/20 text-white hover:bg-white/30">
              <Calendar className="h-3 w-3 mr-1" />
              May 15-18
            </Badge>
            <Badge className="bg-white/20 text-white hover:bg-white/30">
              <Star className="h-3 w-3 mr-1" />
              4.9 Rating
            </Badge>
          </motion.div>
        </motion.div>

        {/* Right side - Visual elements */}
        <div className="relative h-full flex items-center justify-center md:w-1/2">
          {/* Central ticket */}
          <motion.div
            className="absolute z-20 bg-white rounded-2xl shadow-2xl w-64 h-80 overflow-hidden"
            initial={{ opacity: 0, y: 50, rotateZ: -5 }}
            animate={{ opacity: 1, y: 0, rotateZ: 0 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          >
            <div className="bg-gradient-to-br from-primary to-primary-foreground h-1/3 p-4 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-white/20 p-1.5 rounded-md">
                  <Ticket className="h-5 w-5 text-white" />
                </div>
                <Badge className="bg-white/20 text-white">VIP</Badge>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">KLIK Festival</h3>
                <p className="text-white/80 text-sm">Main Stage Access</p>
              </div>
            </div>
            <div className="p-4 flex flex-col justify-between h-2/3">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Name</span>
                  <span className="font-medium">Roger Hahn</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="font-medium">May 16, 2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Seat</span>
                  <span className="font-medium">Front Row</span>
                </div>
              </div>

              <div className="mt-4 border-t pt-4">
                <div className="bg-muted h-16 rounded-lg flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-primary mr-2" />
                  <span className="font-bold text-primary">SCAN TO ENTER</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating elements */}
          <motion.div
            className="absolute top-1/4 -left-4 bg-white p-3 rounded-2xl shadow-lg z-10"
            initial={{ opacity: 0, x: -50, rotateZ: -10 }}
            animate={{ opacity: 1, x: 0, rotateZ: -5 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Music className="h-8 w-8 text-primary" />
          </motion.div>

          <motion.div
            className="absolute bottom-1/4 -left-8 bg-white p-3 rounded-2xl shadow-lg z-10"
            initial={{ opacity: 0, x: -50, rotateZ: 10 }}
            animate={{ opacity: 1, x: 0, rotateZ: 5 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Trophy className="h-8 w-8 text-amber-500" />
          </motion.div>

          <motion.div
            className="absolute top-1/3 -right-4 bg-white p-3 rounded-2xl shadow-lg z-10"
            initial={{ opacity: 0, x: 50, rotateZ: 10 }}
            animate={{ opacity: 1, x: 0, rotateZ: 5 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Calendar className="h-8 w-8 text-emerald-500" />
          </motion.div>

          <motion.div
            className="absolute bottom-1/3 -right-8 bg-white p-3 rounded-2xl shadow-lg z-10"
            initial={{ opacity: 0, x: 50, rotateZ: -10 }}
            animate={{ opacity: 1, x: 0, rotateZ: -5 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <Users className="h-8 w-8 text-blue-500" />
          </motion.div>

          {/* Background tickets */}
          <motion.div
            className="absolute z-0 bg-white/10 backdrop-blur-sm rounded-2xl w-48 h-64 left-10"
            initial={{ opacity: 0, y: 100, rotateZ: -15 }}
            animate={{ opacity: 0.6, y: 20, rotateZ: -15 }}
            transition={{ delay: 0.4, duration: 1 }}
          />

          <motion.div
            className="absolute z-0 bg-white/10 backdrop-blur-sm rounded-2xl w-48 h-64 right-10"
            initial={{ opacity: 0, y: 100, rotateZ: 15 }}
            animate={{ opacity: 0.6, y: 20, rotateZ: 15 }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </div>
      </div>

      {/* Animated sparkles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute z-10"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 5,
          }}
        >
          <Sparkles className="h-3 w-3 text-white/80" />
        </motion.div>
      ))}
    </div>
  )
}
