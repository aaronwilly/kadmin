import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useNavigate, useParams } from "react-router-dom";
import {
  Mail,
  Wallet,
  Coins,
  CreditCard,
  Calendar,
  Clock,
  Video,
  ImageIcon,
  Users,
  Heart,
  MessageSquare,
  ArrowLeft,
  ChevronRight,
  // Activity,
  Key,
  MaximizeIcon as MoreIcon,
  UserX,
  MessageSquareX,
  VideoOff,
  ImageOff,
  KeySquare,
  Copy,
  Check,
  // PhoneOffIcon as ActivityOff,
} from "lucide-react"
import { Avatar, AvatarImage } from "../../../components/ui/avatar"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../../components/ui/dialog"
import { Badge } from "../../../components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../components/ui/tooltip"
import { ScrollArea } from "../../../components/ui/scroll-area"
import { GetUserAnalyticV2 } from "app/common/api";
import moment from "moment";

// const ActivityItem = ({ icon, text, time }) => {
//   return (
//     <div className="relative">
//       <div className="absolute -left-[25px] p-1 rounded-full bg-background border">{icon}</div>
//       <div className="bg-accent/10 p-4 rounded-lg">
//         <p className="font-medium">{text}</p>
//         <p className="text-sm text-muted-foreground mt-1">{time}</p>
//       </div>
//     </div>
//   )
// }
// Empty State Component
const EmptyState = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="bg-muted/30 rounded-full p-6 mb-4">{icon}</div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md">{description}</p>
    </div>
  )
}

const AppUserDetailPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("key")
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedKey, setSelectedKey] = useState(null)
  const [selectedComment, setSelectedComment] = useState(null)
  const [copiedWallet, setCopiedWallet] = useState(false)
  const [user, setUserData] = useState(null);
  // const [activities, setActivities] = useState([]);

  const loadData = async (x) => {
    const response1 = await GetUserAnalyticV2({ userAccount: x });
    // const response2 = await GetIndividualUserNotifications({ account: x, pageSize: 100 });
    setUserData(response1);
    // setActivities(response2);
  }

  useEffect(() => {
    // Re-fetch or re-render logic
    loadData(id);
  }, [id]);

  const goBack = () => {
    navigate('/contents/users');
  }

  // Display max 50 followers/followings, then show "more" indicator
  const MAX_DISPLAY = 50
  const displayFollowers = user?.followers?.slice(0, MAX_DISPLAY) || []
  const displayFollowings = user?.followings?.slice(0, MAX_DISPLAY) || []
  const hasMoreFollowers = user?.followers > MAX_DISPLAY
  const hasMoreFollowings = user?.followings > MAX_DISPLAY
  const moreFollowersCount = user?.followers - MAX_DISPLAY
  const moreFollowingsCount = user?.followings - MAX_DISPLAY

  // Add a function to copy text to clipboard inside the UserDetailPage component
  const copyToClipboard = (text) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedWallet(true)
        setTimeout(() => setCopiedWallet(false), 2000)
      })
      .catch((err) => {
        console.error("Failed to copy: ", err)
      })
  }

  if (!user) return null

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          {/* Back button and actions */}
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={goBack} className="flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              Back to Users
            </Button>

          </div>

          {/* User profile header */}
          <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative"
                >
                  <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                    <AvatarImage src={user.user?.avatar || "/placeholder.svg"} alt={user.user.name} />
                    {/* <AvatarFallback className="text-4xl">{user.user.name?.charAt(0)}</AvatarFallback> */}
                  </Avatar>
                </motion.div>

                <h1 className="text-2xl font-bold mt-4">{user.user.name}</h1>
                <p className="text-muted-foreground text-sm">Member since {moment(user.user.createdAt).fromNow()}</p>

                <div className="grid grid-cols-2 gap-4 w-full mt-6">
                  <div className="flex flex-col items-center p-3 rounded-lg bg-accent/10">
                    <p className="text-lg font-bold">{user.followersCount}</p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-lg bg-accent/10">
                    <p className="text-lg font-bold">{user.followingsCount}</p>
                    <p className="text-xs text-muted-foreground">Following</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Information</CardTitle>
                <CardDescription>Detailed information about {user.user.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{user.user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <Wallet className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-muted-foreground">Wallet</p>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm truncate max-w-[160px]">{id}</p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 rounded-full hover:bg-primary/10"
                          onClick={() => copyToClipboard(id)}
                          title="Copy to clipboard"
                        >
                          {copiedWallet ? (
                            <Check className="h-3.5 w-3.5 text-green-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <Coins className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">KlikCoins</p>
                      <p className="font-medium">{user.user.balance?.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Credits</p>
                      <p className="font-medium">{user.user.credit?.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Created Date</p>
                      <p className="font-medium">{moment(user.user.createdAt).fromNow()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Activity</p>
                      <p className="font-medium">{moment(user.user.updatedAt).fromNow()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Auction Dollar</p>
                      <p className="font-medium">{user.user.auctionDollar?.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for different sections */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-2">
            <TabsList className="grid grid-cols-5 w-full max-w-md">
              <TabsTrigger value="key">
                <Key className="h-4 w-4 mr-1" />
                Key
              </TabsTrigger>
              <TabsTrigger value="image">
                <ImageIcon className="h-4 w-4 mr-1" />
                Image
              </TabsTrigger>
              <TabsTrigger value="video">
                <Video className="h-4 w-4 mr-1" />
                Video
              </TabsTrigger>
              <TabsTrigger value="social">
                <Users className="h-4 w-4 mr-1" />
                Social
              </TabsTrigger>
              {/* <TabsTrigger value="activity">
                <Activity className="h-4 w-4 mr-1" />
                Activity
              </TabsTrigger> */}
            </TabsList>

            <TabsContent value="key" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <Key className="h-5 w-5 mr-2" />
                      Keys
                    </CardTitle>
                    <CardDescription>User's available keys</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {user.lazyMints?.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {user.lazyMints?.map((key, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="rounded-lg border overflow-hidden group cursor-pointer"
                          onClick={() => setSelectedKey(key)}
                        >
                          <div className="aspect-square overflow-hidden relative">
                            <img
                              src={key.thumbnail || "/placeholder.svg"}
                              alt={key._id}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Key className="h-8 w-8 text-white" />
                            </div>
                          </div>
                          <div className="p-3">
                            <h3 className="font-medium text-sm">{key.title}</h3>
                            <div className="flex items-center justify-between mt-1">
                              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                ${key.price}
                              </Badge>
                              <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                                <ChevronRight className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={<KeySquare className="h-12 w-12 text-muted-foreground" />}
                      title="No Keys Available"
                      description="This user hasn't created or purchased any keys yet."
                    />
                  )}

                  <Dialog open={!!selectedKey} onOpenChange={() => setSelectedKey(null)}>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{selectedKey?.title}</DialogTitle>
                        <DialogDescription>Key Price: ${selectedKey?.price}</DialogDescription>
                      </DialogHeader>
                      <div className="w-1/2 rounded-md overflow-hidden mx-auto">
                        <img
                          src={selectedKey?.thumbnail || "/placeholder.svg"}
                          alt={selectedKey?.title}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                      <div className="flex justify-end gap-2 mt-4">
                        <Button variant="outline" onClick={() => setSelectedKey(null)}>
                          Close
                        </Button>
                        {/* <Button>Purchase Key</Button> */}
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="image" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <ImageIcon className="h-5 w-5 mr-2" />
                      Images
                    </CardTitle>
                    <CardDescription>User's uploaded images</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {user.images && user.images.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {user.images.map((image, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="rounded-lg border overflow-hidden group cursor-pointer"
                          onClick={() => setSelectedImage(image)}
                        >
                          <div className="aspect-square overflow-hidden relative">
                            <img
                              src={image.imageUrl || "/placeholder.svg"}
                              alt={image.title}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <ImageIcon className="h-8 w-8 text-white" />
                            </div>
                          </div>
                          <div className="p-3">
                            <h3 className="font-medium text-sm truncate">{image.title}</h3>
                            <p className="text-xs text-muted-foreground line-clamp-1">{image.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={<ImageOff className="h-12 w-12 text-muted-foreground" />}
                      title="No Images Available"
                      description="This user hasn't uploaded any images yet."
                    />
                  )}

                  <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{selectedImage?.title}</DialogTitle>
                        <DialogDescription>{selectedImage?.description}</DialogDescription>
                      </DialogHeader>
                      <div className="w-1/2 mx-auto rounded-md overflow-hidden">
                        <img
                          src={selectedImage?.imageUrl || "/placeholder.svg"}
                          alt={selectedImage?.title}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="video" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <Video className="h-5 w-5 mr-2" />
                      Videos
                    </CardTitle>
                    <CardDescription>User's uploaded videos</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {user.videos && user.videos.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {user.videos.map((video, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="aspect-[9/16] rounded-lg border overflow-hidden relative group cursor-pointer"
                          onClick={() => setSelectedVideo(video)}
                        >
                          <img
                            src={video.uploadcare_thumbnail || "/placeholder.svg"}
                            alt={`Video ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Video className="h-8 w-8 text-white" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={<VideoOff className="h-12 w-12 text-muted-foreground" />}
                      title="No Videos Available"
                      description="This user hasn't uploaded any videos yet."
                    />
                  )}

                  <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Video Player</DialogTitle>
                        <DialogDescription>Watching video from {user.name}</DialogDescription>
                      </DialogHeader>

                      <div className="aspect-video w-full bg-black rounded-md overflow-hidden">
                        <video src={selectedVideo?.uploadcare_url} poster={selectedVideo?.uploadcare_thumbnail} controls className="w-full h-full object-contain">
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social" className="mt-4 grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Followers ({user.followersCount || 0})
                  </CardTitle>
                  <CardDescription>People who follow {user.user.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  {user.followers && user.followers.length > 0 ? (
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-4">
                        {displayFollowers.map((follower, index) => (
                          <TooltipProvider key={index}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex flex-col items-center gap-1 w-16 cursor-pointer" onClick={() => navigate(`/contents/users/${follower.liker.account}`)}>
                                  <Avatar className="h-12 w-12 border-2 border-background bg-green-800">
                                    <AvatarImage src={follower.liker?.avatar || "/placeholder.svg"} alt={follower.likerId} />
                                    {/* <AvatarFallback>{follower.name.charAt(0)}</AvatarFallback> */}
                                  </Avatar>
                                  <span className="text-xs font-medium text-center truncate w-full">
                                    {follower.name}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="font-medium">{follower.name}</p>
                                <p className="text-xs text-muted-foreground">Followed {follower.followedSince}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}

                        {hasMoreFollowers && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex flex-col items-center justify-center gap-1 w-16">
                                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                                    <MoreIcon className="h-5 w-5 text-muted-foreground" />
                                  </div>
                                  <span className="text-xs font-medium text-center">+{moreFollowersCount} more</span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{moreFollowersCount} more followers not shown</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </div>
                    </div>
                  ) : (
                    <EmptyState
                      icon={<UserX className="h-12 w-12 text-muted-foreground" />}
                      title="No Followers Yet"
                      description="This user doesn't have any followers yet."
                    />
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Following ({user.followingsCount || 0})
                  </CardTitle>
                  <CardDescription>People {user.user.name} follows</CardDescription>
                </CardHeader>
                <CardContent>
                  {user.followings && user.followings.length > 0 ? (
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-4">
                        {displayFollowings.map((following, index) => (
                          <TooltipProvider key={index}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex flex-col items-center gap-1 w-16 cursor-pointer" onClick={() => navigate(`/contents/users/${following.user.account}`)}>
                                  <Avatar className="h-12 w-12 border-2 border-background bg-green-800">
                                    <AvatarImage src={following.user?.avatar || "/placeholder.svg"} alt={following.userId} />
                                    {/* <AvatarFallback>{following.name.charAt(0)}</AvatarFallback> */}
                                  </Avatar>
                                  <span className="text-xs font-medium text-center truncate w-full">
                                    {following.name}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="font-medium">{following.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  Following for {following.followingSince}
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}

                        {hasMoreFollowings && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex flex-col items-center justify-center gap-1 w-16">
                                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                                    <MoreIcon className="h-5 w-5 text-muted-foreground" />
                                  </div>
                                  <span className="text-xs font-medium text-center">+{moreFollowingsCount} more</span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{moreFollowingsCount} more followings not shown</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </div>
                    </div>
                  ) : (
                    <EmptyState
                      icon={<UserX className="h-12 w-12 text-muted-foreground" />}
                      title="Not Following Anyone"
                      description="This user isn't following anyone yet."
                    />
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-500" />
                    Comments ({user.comments?.length || 0})
                  </CardTitle>
                  <CardDescription>Comments made by {user.name} on videos</CardDescription>
                </CardHeader>
                <CardContent>
                  {user.comments && user.comments.length > 0 ? (
                    <div className="space-y-4">
                      {user.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3 p-4 rounded-lg border">
                          <div className="hidden sm:block w-24 h-16 rounded-md overflow-hidden flex-shrink-0">
                            <img
                              src={comment.videoImage || "/placeholder.svg"}
                              alt={comment.videoTitle}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium text-sm truncate">{comment.videoTitle}</p>
                              <Badge variant="outline" className="text-xs">
                                {comment.likes} <Heart className="h-3 w-3 ml-1 inline" />
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">{comment.content}</p>
                            <p className="text-xs text-muted-foreground mt-1">{comment.createdAt}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-shrink-0 self-center"
                            onClick={() => setSelectedComment(comment)}
                          >
                            View
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={<MessageSquareX className="h-12 w-12 text-muted-foreground" />}
                      title="No Comments Yet"
                      description="This user hasn't made any comments yet."
                    />
                  )}

                  <Dialog open={!!selectedComment} onOpenChange={() => setSelectedComment(null)}>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>Comment on {selectedComment?.videoTitle}</DialogTitle>
                        <DialogDescription>{selectedComment?.createdAt}</DialogDescription>
                      </DialogHeader>

                      <div className="grid gap-4 py-4">
                        <div className="aspect-video w-full bg-black rounded-md overflow-hidden">
                          <img
                            src={selectedComment?.videoImage || "/placeholder.svg"}
                            alt={selectedComment?.videoTitle}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <ScrollArea className="h-[100px] rounded-md border p-4">
                          <p>{selectedComment?.content}</p>
                        </ScrollArea>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="text-sm">{selectedComment?.likes} likes</span>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => setSelectedComment(null)}>
                            Close
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </TabsContent>

            {/* <TabsContent value="activity" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {activities && activities.length > 0 ? (
                    <Tabs defaultValue="all" className="w-full">
                      <TabsList className="grid grid-cols-5 w-full">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="likes">Likes</TabsTrigger>
                        <TabsTrigger value="follows">Follows</TabsTrigger>
                        <TabsTrigger value="videos">Videos</TabsTrigger>
                        <TabsTrigger value="replies">Replies</TabsTrigger>
                      </TabsList>

                      <TabsContent value="all" className="mt-4">
                        <div className="relative pl-6 border-l space-y-4">
                          <ActivityItem
                            icon={<CreditCard className="h-4 w-4 text-amber-500" />}
                            text="Your klikPass was sold out"
                            time="2 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 17 likes to your video"
                            time="3 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="high tech votes 2.5 likes to your video"
                            time="4 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="high tech votes 1 likes to your video"
                            time="5 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 18 likes to your video"
                            time="6 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 14 likes to your video"
                            time="1 week ago"
                          />
                          <ActivityItem
                            icon={<MessageSquare className="h-4 w-4 text-blue-500" />}
                            text="Rhann replied to your video"
                            time="1 week ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="R H follows you"
                            time="2 weeks ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="Charles Greene follows you"
                            time="2 weeks ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-red-500" />}
                            text="R H unfollows you"
                            time="3 weeks ago"
                          />
                          <ActivityItem
                            icon={<Video className="h-4 w-4 text-purple-500" />}
                            text="Gotcha created a new Video"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Video className="h-4 w-4 text-purple-500" />}
                            text="Financial District created a new Video"
                            time="1 month ago"
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="likes" className="mt-4">
                        <div className="relative pl-6 border-l space-y-4">
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 17 likes to your video"
                            time="3 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="high tech votes 2.5 likes to your video"
                            time="4 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="high tech votes 1 likes to your video"
                            time="5 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 18 likes to your video"
                            time="6 days ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 14 likes to your video"
                            time="1 week ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 7 likes to your video"
                            time="2 weeks ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 9 likes to your video"
                            time="3 weeks ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 16 likes to your video"
                            time="3 weeks ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="R H votes 4 likes to your video"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Heart className="h-4 w-4 text-red-500" />}
                            text="Lillith Posmosa votes 3 likes to your video"
                            time="1 month ago"
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="follows" className="mt-4">
                        <div className="relative pl-6 border-l space-y-4">
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="R H follows you"
                            time="2 weeks ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="Charles Greene follows you"
                            time="2 weeks ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-red-500" />}
                            text="R H unfollows you"
                            time="3 weeks ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="R H follows you"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="R H unfollows you"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Users className="h-4 w-4 text-green-500" />}
                            text="Lillith Posmosa follows you"
                            time="2 months ago"
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="videos" className="mt-4">
                        <div className="relative pl-6 border-l space-y-4">
                          <ActivityItem
                            icon={<Video className="h-4 w-4 text-purple-500" />}
                            text="Gotcha created a new Video"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Video className="h-4 w-4 text-purple-500" />}
                            text="Financial District created a new Video"
                            time="1 month ago"
                          />
                          <ActivityItem
                            icon={<Video className="h-4 w-4 text-purple-500" />}
                            text="Daily Sports created a new Video"
                            time="1 month ago"
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="replies" className="mt-4">
                        <div className="relative pl-6 border-l space-y-4">
                          <ActivityItem
                            icon={<MessageSquare className="h-4 w-4 text-blue-500" />}
                            text="Rhann replied to your video"
                            time="1 week ago"
                          />
                          <ActivityItem
                            icon={<MessageSquare className="h-4 w-4 text-blue-500" />}
                            text="Rhann replied to your video"
                            time="3 weeks ago"
                          />
                          <ActivityItem
                            icon={<MessageSquare className="h-4 w-4 text-blue-500" />}
                            text="Lillith replied to your video"
                            time="1 month ago"
                          />
                        </div>
                      </TabsContent>
                    </Tabs>
                  ) : (
                    <EmptyState
                      icon={<ActivityOff className="h-12 w-12 text-muted-foreground" />}
                      title="No Activities Yet"
                      description="This user doesn't have any activities to display yet."
                    />
                  )}
                </CardContent>
              </Card>
            </TabsContent> */}
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}

export default AppUserDetailPage;