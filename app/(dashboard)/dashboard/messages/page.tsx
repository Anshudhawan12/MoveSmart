"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Chat } from "@/components/messages/chat"
import { Search, MessageSquare, Package, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface Conversation {
  _id: string
  shipmentId: string
  shipmentTitle: string
  participant: {
    _id: string
    name: string
    image?: string
    role: string
  }
  lastMessage?: {
    content: string
    createdAt: string
    senderId: string
  }
  unreadCount: number
}

export default function MessagesPage() {
  const { data: session } = useSession()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for demonstration
    setConversations([
      {
        _id: "conv1",
        shipmentId: "ship1",
        shipmentTitle: "Furniture Delivery - NYC to Boston",
        participant: {
          _id: "user1",
          name: "Express Logistics",
          role: "carrier"
        },
        lastMessage: {
          content: "I can pick up tomorrow morning at 9 AM. Does that work for you?",
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          senderId: "user1"
        },
        unreadCount: 2
      },
      {
        _id: "conv2",
        shipmentId: "ship2",
        shipmentTitle: "Vehicle Transport - LA to Phoenix",
        participant: {
          _id: "user2",
          name: "Auto Movers Inc",
          role: "carrier"
        },
        lastMessage: {
          content: "Vehicle has been loaded safely. Starting the journey now.",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          senderId: "user2"
        },
        unreadCount: 0
      },
      {
        _id: "conv3",
        shipmentId: "ship3",
        shipmentTitle: "Office Equipment - Chicago to Detroit",
        participant: {
          _id: "user3",
          name: "Swift Carriers",
          role: "carrier"
        },
        lastMessage: {
          content: "Thanks for the quick delivery! Left you a 5-star review.",
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          senderId: session?.user?.id || ""
        },
        unreadCount: 0
      }
    ])
    setLoading(false)
  }, [session])

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.shipmentTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">
          Communicate with shippers and carriers about your shipments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-220px)] min-h-125">
        {/* Conversations List */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Conversations</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-380px)] min-h-75">
              {filteredConversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    No conversations yet
                  </p>
                </div>
              ) : (
                <div className="space-y-1 p-2">
                  {filteredConversations.map((conv) => (
                    <button
                      key={conv._id}
                      onClick={() => setSelectedConversation(conv)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedConversation?._id === conv._id
                          ? "bg-primary/10"
                          : "hover:bg-muted"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conv.participant.image} />
                          <AvatarFallback>
                            {conv.participant.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-medium truncate">
                              {conv.participant.name}
                            </p>
                            {conv.unreadCount > 0 && (
                              <Badge className="bg-primary text-primary-foreground h-5 w-5 p-0 flex items-center justify-center text-xs">
                                {conv.unreadCount}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                            <Package className="h-3 w-3" />
                            {conv.shipmentTitle}
                          </p>
                          {conv.lastMessage && (
                            <p className="text-sm text-muted-foreground truncate mt-1">
                              {conv.lastMessage.senderId === session?.user?.id && "You: "}
                              {conv.lastMessage.content}
                            </p>
                          )}
                          {conv.lastMessage && (
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDistanceToNow(new Date(conv.lastMessage.createdAt), { addSuffix: true })}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="md:col-span-2">
          {selectedConversation ? (
            <>
              <CardHeader className="pb-3 border-b">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={selectedConversation.participant.image} />
                    <AvatarFallback>
                      {selectedConversation.participant.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">
                      {selectedConversation.participant.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      {selectedConversation.shipmentTitle}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 h-[calc(100vh-380px)] min-h-75">
                <Chat
                  conversationId={selectedConversation._id}
                  currentUserId={session?.user?.id || ""}
                  otherParticipant={selectedConversation.participant}
                  shipmentTitle={selectedConversation.shipmentTitle}
                />
              </CardContent>
            </>
          ) : (
            <CardContent className="flex flex-col items-center justify-center h-full">
              <MessageSquare className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Select a conversation</h3>
              <p className="text-muted-foreground text-center max-w-sm">
                Choose a conversation from the list to start messaging
              </p>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
