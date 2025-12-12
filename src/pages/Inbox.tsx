import { useState, useEffect } from "react";
import { ConversationList } from "@/components/inbox/ConversationList";
import { ChatArea } from "@/components/inbox/ChatArea";
import { ContextSidebar } from "@/components/inbox/ContextSidebar";
import { EmailComposer } from "@/components/inbox/EmailComposer";
import { EmailThread } from "@/components/inbox/EmailThread";
import type {
  Conversation,
  Message,
  ConversationStatus,
  Channel,
  EmailMetadata,
} from "@/types/inbox";
import {
  Mail,
  MessageCircle,
  Bot,
  BotOff,
  Search,
  MoreVertical,
} from "lucide-react";
import { useSebas } from "@/contexts/SebasContext";
import { useLocation } from "react-router-dom";

// Mock Data with Email Conversations
const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    contactId: "c1",
    contact: {
      id: "c1",
      name: "Hanno Engelmann",
      avatar:
        "https://ui-avatars.com/api/?name=Hanno+Engelmann&background=random",
      phone: "(025) 014-2029",
      email: "hanno.engelmann@techcorp.com",
      company: "TechCorp Solutions",
    },
    status: "in_progress",
    priority: "high",
    department: "Marketing",
    unreadCount: 0,
    channel: "whatsapp",
    lastMessage: {
      id: "m1",
      conversationId: "1",
      content: "Thanks for the demo! Looking forward to the proposal.",
      sender: "contact",
      timestamp: new Date(Date.now() - 20 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    workspaceId: "ws-default",
  },
  {
    id: "2",
    contactId: "c2",
    contact: {
      id: "c2",
      name: "Sarah Chen",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Chen&background=random",
      email: "sarah.chen@innovate.io",
      company: "Innovate Labs",
    },
    status: "new",
    priority: "high",
    unreadCount: 1,
    channel: "email",
    lastMessage: {
      id: "e1",
      conversationId: "2",
      content:
        "We are interested in your AI Development services. Could you send more information about pricing and timeline?",
      sender: "contact",
      timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
      channel: "email",
      status: "delivered",
      emailMetadata: {
        subject: "Inquiry about AI Development Services",
        threadId: "thread-e1",
      },
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    workspaceId: "ws-default",
  },
  {
    id: "3",
    contactId: "c3",
    contact: {
      id: "c3",
      name: "Michael Thompson",
      avatar:
        "https://ui-avatars.com/api/?name=Michael+Thompson&background=random",
      email: "michael.t@globaltech.com",
      company: "Global Tech Inc",
    },
    status: "in_progress",
    priority: "medium",
    unreadCount: 0,
    channel: "email",
    lastMessage: {
      id: "e2",
      conversationId: "3",
      content:
        "Perfect! I will review the proposal and get back to you by Friday.",
      sender: "contact",
      timestamp: new Date(Date.now() - 24 * 60 * 60000).toISOString(),
      channel: "email",
      status: "read",
      emailMetadata: {
        subject: "Re: IoT Development Proposal",
        threadId: "thread-e2",
      },
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    workspaceId: "ws-default",
  },
  {
    id: "4",
    contactId: "c4",
    contact: {
      id: "c4",
      name: "Lisa Wang",
      avatar: "https://ui-avatars.com/api/?name=Lisa+Wang&background=random",
      phone: "+62 812 3456 7890",
      email: "lisa.wang@datamax.com",
      company: "DataMax Analytics",
    },
    status: "new",
    priority: "medium",
    unreadCount: 2,
    channel: "whatsapp",
    lastMessage: {
      id: "w1",
      conversationId: "4",
      content: "Can we schedule a call tomorrow?",
      sender: "contact",
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      channel: "whatsapp",
      status: "delivered",
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    workspaceId: "ws-default",
  },
];

const MOCK_MESSAGES: Record<string, Message[]> = {
  "1": [
    {
      id: "msg1",
      conversationId: "1",
      content: "Hi! I saw your ad about Software Development services.",
      sender: "contact",
      timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    {
      id: "msg2",
      conversationId: "1",
      content:
        "Hello Hanno! Thanks for reaching out. We'd love to help with your project. What kind of software are you looking to build?",
      sender: "user",
      timestamp: new Date(Date.now() - 50 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    {
      id: "msg3",
      conversationId: "1",
      content: "We need a customer portal with analytics dashboard.",
      sender: "contact",
      timestamp: new Date(Date.now() - 40 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    {
      id: "msg4",
      conversationId: "1",
      content:
        "Great! That's one of our specialties. I can schedule a demo for you. Are you available this week?",
      sender: "user",
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    {
      id: "msg5",
      conversationId: "1",
      content: "Thanks for the demo! Looking forward to the proposal.",
      sender: "contact",
      timestamp: new Date(Date.now() - 20 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
  ],
  "2": [
    {
      id: "email1",
      conversationId: "2",
      content: `Dear Sales Team,

We are interested in your AI Development services. Could you send more information about pricing and timeline?

We're particularly interested in:
- Machine Learning model development
- Natural Language Processing
- Computer Vision solutions

Our budget is around $50,000 - $100,000.

Best regards,
Sarah Chen
CTO, Innovate Labs`,
      sender: "contact",
      timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
      channel: "email",
      status: "delivered",
      emailMetadata: {
        subject: "Inquiry about AI Development Services",
        threadId: "thread-e1",
      },
    },
  ],
  "3": [
    {
      id: "email3-1",
      conversationId: "3",
      content: `Hi,

I'm interested in your IoT Development services for our smart building project.

Can you provide a proposal?

Thanks,
Michael`,
      sender: "contact",
      timestamp: new Date(Date.now() - 72 * 60 * 60000).toISOString(),
      channel: "email",
      status: "read",
      emailMetadata: {
        subject: "IoT Development Proposal Request",
        threadId: "thread-e2",
      },
    },
    {
      id: "email3-2",
      conversationId: "3",
      content: `Hi Michael,

Thank you for your interest in our IoT Development services!

I've attached a comprehensive proposal for your smart building project including:
- Technical architecture
- Timeline (12 weeks)
- Pricing: $85,000
- Support & maintenance options

Please review and let me know if you have any questions.

Best regards,
Sales Team`,
      sender: "user",
      timestamp: new Date(Date.now() - 48 * 60 * 60000).toISOString(),
      channel: "email",
      status: "read",
      emailMetadata: {
        subject: "Re: IoT Development Proposal",
        threadId: "thread-e2",
      },
      attachments: [
        {
          id: "att1",
          type: "file",
          url: "#",
          name: "IoT_Proposal_GlobalTech.pdf",
          size: "2.4 MB",
        },
      ],
    },
    {
      id: "email3-3",
      conversationId: "3",
      content:
        "Perfect! I will review the proposal and get back to you by Friday.",
      sender: "contact",
      timestamp: new Date(Date.now() - 24 * 60 * 60000).toISOString(),
      channel: "email",
      status: "read",
      emailMetadata: {
        subject: "Re: IoT Development Proposal",
        threadId: "thread-e2",
      },
    },
  ],
  "4": [
    {
      id: "wa1",
      conversationId: "4",
      content: "Hello! I need help with data analytics.",
      sender: "contact",
      timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
      channel: "whatsapp",
      status: "read",
    },
    {
      id: "wa2",
      conversationId: "4",
      content: "Can we schedule a call tomorrow?",
      sender: "contact",
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      channel: "whatsapp",
      status: "delivered",
    },
  ],
};

export function Inbox() {
  const { config, isTakeoverEnabled, enableTakeover, disableTakeover } =
    useSebas();
  const location = useLocation();
  const [conversations, setConversations] =
    useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(conversations[0] || null);
  const [messages, setMessages] = useState<Message[]>(
    selectedConversation ? MOCK_MESSAGES[selectedConversation.id] || [] : []
  );
  const [statusFilter, setStatusFilter] = useState<ConversationStatus | "all">(
    "all"
  );
  const [channelFilter, setChannelFilter] = useState<Channel | "all">("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isComposingEmail, setIsComposingEmail] = useState(false);
  const [, setEmailTemplate] = useState("");

  // Handle navigation from Lead Detail
  useEffect(() => {
    if (location.state) {
      const {
        contactId,
        contactName,
        contactEmail,
        contactPhone,
        contactCompany,
        channel,
        template,
      } = location.state as any;

      if (contactId && channel) {
        // Find existing conversation or create new one
        let conversation = conversations.find(
          (c) =>
            c.contact.email === contactEmail || c.contact.phone === contactPhone
        );

        if (!conversation) {
          // Create new conversation
          conversation = {
            id: `conv-${Date.now()}`,
            contactId: contactId,
            contact: {
              id: contactId,
              name: contactName,
              email: contactEmail,
              phone: contactPhone,
              company: contactCompany,
              avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
                contactName
              )}&background=random`,
            },
            channel: channel,
            lastMessage: {
              id: `lm-${Date.now()}`,
              conversationId: `conv-${Date.now()}`,
              content: "", // Placeholder
              sender: "user",
              timestamp: new Date().toISOString(),
              channel: channel,
              status: "sent",
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            unreadCount: 0,
            status: "new", // Default status for new conversations
            priority: "medium", // Default priority
            workspaceId: "ws-default", // Default workspace
          };
          setConversations((prevConversations) => [
            conversation!,
            ...prevConversations,
          ]);
          // Also add an empty message array for this new conversation
          MOCK_MESSAGES[conversation.id] = [];
        }

        // Select the conversation
        setSelectedConversation(conversation);
        setMessages(MOCK_MESSAGES[conversation.id] || []);

        // Pre-fill template
        if (channel === "email") {
          setIsComposingEmail(true);
          setEmailTemplate(template || "");
        } else if (channel === "whatsapp") {
          // For WhatsApp, we'll set the input value after component renders
          // This will be handled by the ChatArea component
        }

        // Clear location state
        window.history.replaceState({}, document.title);
      }
    }
  }, [location.state, conversations]); // Added conversations to dependency array

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setMessages(MOCK_MESSAGES[conversation.id] || []);
    setIsComposingEmail(false);
  };

  const handleSendMessage = (content: string) => {
    if (!selectedConversation) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId: selectedConversation.id,
      content,
      sender: "user",
      timestamp: new Date().toISOString(),
      channel: selectedConversation.channel,
      status: "sent",
    };

    setMessages([...messages, newMessage]);
  };

  const handleSendEmail = (content: string, metadata: EmailMetadata) => {
    if (!selectedConversation) return;

    const newMessage: Message = {
      id: `email-${Date.now()}`,
      conversationId: selectedConversation.id,
      content,
      sender: "user",
      timestamp: new Date().toISOString(),
      channel: "email",
      status: "sent",
      emailMetadata: metadata,
    };

    setMessages([...messages, newMessage]);
    setIsComposingEmail(false); // Close composer after sending
  };

  const handleToggleTakeover = () => {
    if (!selectedConversation) return;

    if (isTakeoverEnabled(selectedConversation.id)) {
      disableTakeover(selectedConversation.id);
    } else {
      enableTakeover(selectedConversation.id);
      // Show notification
      alert(
        `Sebas AI is now handling this conversation with ${selectedConversation.contact.name}!`
      );
    }
  };

  // Auto-response simulation when Sebas takeover is enabled
  useEffect(() => {
    if (!selectedConversation || !config.autoResponse.enabled) return;
    if (!isTakeoverEnabled(selectedConversation.id)) return;

    // Check if last message is from contact
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.sender !== "contact") return;

    // Determine delay in milliseconds
    const delayMap = {
      instant: 100,
      "1min": 2000,
      "5min": 3000,
      "30min": 5000,
    };
    const delay = delayMap[config.autoResponse.delay] || 2000;

    const timer = setTimeout(() => {
      // Personalize template
      const template = config.templates.greeting;
      const personalizedMessage = template
        .replace(/\{\{name\}\}/g, selectedConversation.contact.name)
        .replace(
          /\{\{company\}\}/g,
          selectedConversation.contact.company || "our team"
        );

      const sebasResponse: Message = {
        id: `sebas-${Date.now()}`,
        conversationId: selectedConversation.id,
        content: personalizedMessage,
        sender: "user",
        timestamp: new Date().toISOString(),
        channel: selectedConversation.channel,
        status: "sent",
      };

      setMessages((prev) => [...prev, sebasResponse]);
    }, delay);

    return () => clearTimeout(timer);
  }, [messages, selectedConversation, config, isTakeoverEnabled]);

  const filteredConversations = conversations.filter((conv) => {
    const matchesStatus =
      statusFilter === "all" || conv.status === statusFilter;
    const matchesChannel =
      channelFilter === "all" || conv.channel === channelFilter;
    return matchesStatus && matchesChannel;
  });

  const isSebasTakeover = selectedConversation
    ? isTakeoverEnabled(selectedConversation.id)
    : false;

  return (
    <div className="h-screen flex flex-col bg-[#0d0d0d]">
      {/* Channel Filter Tabs */}
      <div className="flex items-center gap-1 px-4 py-3 border-b border-[#222] bg-[#111]">
        <button
          onClick={() => setChannelFilter("all")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            channelFilter === "all"
              ? "bg-blue-500 text-white"
              : "bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]"
          }`}
        >
          All Channels
        </button>
        <button
          onClick={() => setChannelFilter("whatsapp")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            channelFilter === "whatsapp"
              ? "bg-green-500 text-white"
              : "bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]"
          }`}
        >
          <MessageCircle size={16} />
          WhatsApp
        </button>
        <button
          onClick={() => setChannelFilter("email")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            channelFilter === "email"
              ? "bg-blue-500 text-white"
              : "bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]"
          }`}
        >
          <Mail size={16} />
          Email
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden bg-[#0d0d0d]">
        {/* Conversation List */}
        <ConversationList
          conversations={filteredConversations}
          selectedConversation={selectedConversation}
          onSelectConversation={handleSelectConversation}
          onStatusFilterChange={setStatusFilter}
          statusFilter={statusFilter}
        />

        {/* Chat/Email Area */}
        {selectedConversation && (
          <div className="flex-1 flex flex-col min-w-0 bg-[#0d0d0d]">
            {selectedConversation.channel === "email" ? (
              <>
                {/* Email Header */}
                <div className="px-6 py-4 border-b border-[#222] bg-[#111] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-white font-bold">
                      {selectedConversation.contact.avatar ? (
                        <img
                          src={selectedConversation.contact.avatar}
                          alt={selectedConversation.contact.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        selectedConversation.contact.name.charAt(0)
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-semibold text-white">
                          {selectedConversation.contact.name}
                        </h2>
                        {isSebasTakeover && (
                          <span className="px-2 py-0.5 bg-blue-500/20 border border-blue-500/30 rounded text-xs text-blue-400 flex items-center gap-1">
                            <Bot size={12} />
                            Sebas
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">
                        {selectedConversation.contact.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleToggleTakeover}
                      className={`p-2 rounded-lg transition-colors ${
                        isSebasTakeover
                          ? "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
                          : "text-gray-400 hover:text-white hover:bg-[#1a1a1a]"
                      }`}
                      title={
                        isSebasTakeover ? "Stop Sebas" : "Let Sebas Handle"
                      }
                    >
                      {isSebasTakeover ? (
                        <BotOff size={20} />
                      ) : (
                        <Bot size={20} />
                      )}
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors">
                      <Search size={20} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>

                {/* Email Content Area */}
                {isComposingEmail ? (
                  /* Composer Mode */
                  <EmailComposer
                    to={selectedConversation.contact.email || ""}
                    onSend={handleSendEmail}
                    onCancel={() => setIsComposingEmail(false)}
                  />
                ) : (
                  /* Thread View Mode */
                  <div className="flex-1 overflow-y-auto p-6 bg-[#0d0d0d]">
                    <EmailThread
                      messages={messages}
                      onReply={() => setIsComposingEmail(true)}
                      onForward={() => setIsComposingEmail(true)}
                    />
                  </div>
                )}
              </>
            ) : (
              /* WhatsApp Chat */
              <ChatArea
                conversation={selectedConversation}
                messages={messages}
                onSendMessage={handleSendMessage}
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                isSidebarOpen={isSidebarOpen}
              />
            )}
          </div>
        )}

        {/* Context Sidebar */}
        {selectedConversation && isSidebarOpen && (
          <ContextSidebar
            conversation={selectedConversation}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
