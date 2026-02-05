import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "../../../components/ui/badge"
import { Key, Clock } from "lucide-react"
import { format } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"
import { GetKeysTransfer } from "app/common/api"

// Format the sold time in a user-friendly way
const formatSoldTime = (x) => {
  const date = new Date(x)
  const now = new Date()
  const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)

  if (diffHours < 1) {
    return "Just now"
  } else if (diffHours < 24) {
    return `${diffHours}h ago`
  } else if (diffDays === 1) {
    return "Yesterday"
  } else if (diffDays < 7) {
    return `${diffDays}d ago`
  } else {
    return format(date, "MMM d")
  }
}

// Image component with loading and error states
const KeyImage = ({ src, alt, className }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  return (
    <div className={`relative ${className}`}>
      {/* Loading state */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
            <div className="absolute inset-1 rounded-full border-2 border-t-transparent border-r-primary border-b-transparent border-l-transparent animate-spin animation-delay-150"></div>
            <div className="absolute inset-2 rounded-full border-2 border-t-transparent border-r-transparent border-b-primary border-l-transparent animate-spin animation-delay-300"></div>
          </div>
        </div>
      )}

      {/* Error state - show fallback image */}
      {hasError ? (
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
          <Key className="h-10 w-10 text-gray-600" />
        </div>
      ) : (
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className="h-full w-full object-cover transition-all duration-300"
          onLoad={handleLoad}
          onError={handleError}
          style={{ opacity: isLoading ? 0 : 1 }}
        />
      )}
    </div>
  )
}

export default function KeysGrid() {
  const [hoveredId, setHoveredId] = useState(null)
  const [displayCount, setDisplayCount] = useState("10")
  const [keyItems, setKeyItems] = useState([])

  useEffect(() => {
    // setKeyItems(generateKeys(50))
    loadKlikPasses(displayCount)
  }, [displayCount])

  const loadKlikPasses = async (x) => {
    const response = await GetKeysTransfer({ limits: x });
    response && setKeyItems(response)
  }

  // Determine grid columns based on display count
  const getGridClass = () => {
    switch (displayCount) {
      case "10":
        return "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
      case "25":
        return "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
      case "50":
        return "grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10"
      default:
        return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
    }
  }

  // Determine item size based on display count
  const getItemClass = () => {
    switch (displayCount) {
      case "10":
        return "aspect-square"
      case "25":
        return "aspect-[4/3]"
      case "50":
        return "aspect-[3/2]"
      default:
        return "aspect-square"
    }
  }

  // Get the appropriate number of keys to display
  const displayedKeys = keyItems.slice(0, Number.parseInt(displayCount))

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Select value={displayCount} onValueChange={setDisplayCount}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Display count" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">Display 10 (Large)</SelectItem>
            <SelectItem value="25">Display 25 (Medium)</SelectItem>
            <SelectItem value="50">Display 50 (Small)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className={`grid ${getGridClass()} gap-3`}>
        {displayedKeys.map((item, index) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.02 }}
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.2 },
            }}
            onHoverStart={() => setHoveredId(item._id)}
            onHoverEnd={() => setHoveredId(null)}
            className="relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow"
          >
            <div className={`${getItemClass()} relative overflow-hidden`}>
              <KeyImage src={item.klikpass.thumbnail || "/placeholder.svg"} alt={item.name} className="h-full w-full" />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredId === item._id ? 1 : 0 }}
                className="absolute inset-0 bg-black/60 flex items-center justify-center"
              >
                <Key className="h-8 w-8 text-white" />
              </motion.div>

              {/* Sold time badge */}
              <div className="absolute top-2 right-2">
                <Badge
                  variant="secondary"
                  className="bg-black/70 text-white text-xs px-2 py-0.5 flex items-center gap-1"
                >
                  <Clock className="h-3 w-3" />
                  {formatSoldTime(item.createdAt)}
                </Badge>
              </div>
            </div>
            <div className="p-2">
              <div className="flex items-center justify-between">
                <div className="font-medium text-sm truncate">{item.name}</div>
                <Badge variant="outline" className="text-xs">
                  ${item.price / 100}
                </Badge>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
