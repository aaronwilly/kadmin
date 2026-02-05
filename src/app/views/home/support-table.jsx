import React, { useEffect } from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "../../../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table"
import { Badge } from "../../../components/ui/badge"
import { ChevronDown, ChevronUp, MessageSquare, Clock, ImageIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog"
import { formatDistanceToNow } from "date-fns"
import { GetSupportRequests, UpdateSupportRequest } from "app/common/api"
import { useNavigate } from "react-router-dom"

const agoTime = (x) => {
  const date = new Date(x)
  return formatDistanceToNow(date, { addSuffix: true });
}

export default function SupportTable() {
  const navigate = useNavigate();
  const [expandedRows, setExpandedRows] = useState([])
  const [viewingImage, setViewingImage] = useState(null)
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false)
  const [currentRequestId, setCurrentRequestId] = useState(null)
  const [supportRequests, setSupportRequests] = useState([]);

  useEffect(() => {
    (async () => {
      const response = await GetSupportRequests(0 + 1, 10);
      if (response) {
        setSupportRequests(response.data ?? []);
      }
    })();
  }, []);

  const toggleRowExpansion = (id) => {
    setExpandedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]))
  }

  const openImageViewer = (imageUrl) => {
    setViewingImage(imageUrl)
    setIsImageViewerOpen(true)
  }

  const closeImageViewer = () => {
    setIsImageViewerOpen(false)
    setViewingImage(null)
  }

  const handleResolve = async (item) => {
    const response = await UpdateSupportRequest(item?._id, { resolved: true });
    response && updateReports({ ...item, resolved: true });
  };

  const updateReports = (report) => {
    let newReports = supportRequests.map((item) => {
      if (item?._id === report?._id) {
        return { ...item, resolved: true };
      }
      return item;
    });
    setSupportRequests(newReports);
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[60px]">No</TableHead>
            <TableHead className="w-[160px]">Topic</TableHead>
            <TableHead>Content</TableHead>
            <TableHead className="w-[180px]">Reporter</TableHead>
            <TableHead className="w-[140px]">Reported</TableHead>
            <TableHead className="text-right w-[100px]">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {supportRequests.map((request, index) => {
            const isExpanded = expandedRows.includes(request._id)

            return (
              <React.Fragment key={request._id}>
                <motion.tr
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={(request.resolved) ? "bg-muted/50" : ""}
                >
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>{request.topic.title}</TableCell>
                  <TableCell>
                    <div className="flex items-start gap-2">
                      <div className={isExpanded ? "" : "line-clamp-2"}>{request.content}</div>
                      {request.content.length > 100 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 ml-1"
                          onClick={() => toggleRowExpansion(request._id)}
                        >
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          <span className="sr-only">{isExpanded ? "Show less" : "Show more"}</span>
                        </Button>
                      )}

                      {/* Image badge that opens the image viewer directly */}
                      {request.files && request.files.length > 0 && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 px-2 flex items-center gap-1"
                          onClick={() => {
                            openImageViewer(request.files[0])
                            setCurrentRequestId(request._id)
                          }}
                        >
                          <ImageIcon className="h-3 w-3" />
                          {request.files.length}
                        </Button>
                      )}

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="h-6 px-2">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Support Request #{index}</DialogTitle>
                            <DialogDescription>
                              {request.content} from {request.reporter.firstName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="mt-4 space-y-4">
                            <div className="flex items-start gap-4">
                              <Avatar>
                                <AvatarImage
                                  src={request.reporter.avatar || "/placeholder.svg"}
                                  alt={request.reporter.firstName}
                                />
                                <AvatarFallback>{request.reporter.firstName.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">{request.reporter.firstName}</p>
                                <p className="text-sm text-muted-foreground">User</p>
                              </div>
                              <div className="text-sm text-muted-foreground flex items-center">
                                <Clock className="h-3.5 w-3.5 mr-1" />
                                {agoTime(request.createdAt)}
                              </div>
                            </div>
                            <div className="rounded-lg border p-4 text-sm">{request.content}</div>

                            {/* Display screenshots if available */}
                            {request.files && request.files.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="text-sm font-medium flex items-center gap-2">
                                  <ImageIcon className="h-4 w-4" />
                                  Screenshots ({request.files.length})
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  {request.files.map((screenshot, index) => (
                                    <div
                                      key={index}
                                      className="border rounded-md overflow-hidden "
                                    // onClick={() => {
                                    //   openImageViewer(screenshot)
                                    //   setCurrentRequestId(request._id)
                                    // }}
                                    >
                                      <img
                                        src={screenshot || "/placeholder.svg"}
                                        alt={`Screenshot ${index + 1}`}
                                        className="w-full h-auto object-contain"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* <div className="flex justify-end gap-2">
                              <Button variant="outline">Reply</Button>
                              {request.resolved && (
                                <Button onClick={() => handleResolve(request)}>Mark as Resolved</Button>
                              )}
                            </div> */}
                            
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8 cursor-pointer" onClick={() => navigate(`/contents/users/${request.reporterAccount}`)}>
                        <AvatarImage src={request.reporter.avatar || "/placeholder.svg"} alt={request.reporter.firstName} />
                        <AvatarFallback>{request.reporter.firstName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{request.reporter.firstName || request.reporter.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 mr-1.5" />
                      {/* {formatReportedTime(request.reportedAt)} */}
                      {agoTime(request.createdAt)}

                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {(request.resolved) ? (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Resolved
                      </Badge>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleResolve(request)}>
                        Resolve
                      </Button>
                    )}
                  </TableCell>
                </motion.tr>
              </React.Fragment>
            )
          })}
        </TableBody>
      </Table>

      {isImageViewerOpen && viewingImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={closeImageViewer}>
          <div className="relative max-w-5xl w-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70 z-10"
              onClick={(e) => {
                e.stopPropagation()
                closeImageViewer()
              }}
            >
              <ChevronUp className="h-6 w-6 rotate-45" />
            </Button>

            <div className="overflow-auto max-h-[90vh] bg-white/10 backdrop-blur-sm rounded-lg p-1 flex justify-center align-center">
              <img
                src={viewingImage || "/placeholder.svg"}
                alt="Full size screenshot"
                className="w-1/3 h-auto object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {/* If the current request has multiple screenshots, show navigation */}
            {currentRequestId && supportRequests.find((req) => req.id === currentRequestId)?.files.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {supportRequests
                  .find((req) => req.id === currentRequestId)
                  ?.files.map((screenshot, idx) => (
                    <Button
                      key={idx}
                      variant={screenshot === viewingImage ? "default" : "outline"}
                      size="sm"
                      className={`w-8 h-8 p-0 ${screenshot === viewingImage ? "bg-primary" : "bg-black/50 text-white border-white/20"}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setViewingImage(screenshot)
                      }}
                    >
                      {idx + 1}
                    </Button>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
