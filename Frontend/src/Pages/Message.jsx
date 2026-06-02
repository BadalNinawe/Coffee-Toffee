import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { FaArrowLeft, FaPaperPlane } from "react-icons/fa";

const BASE_URL = "http://localhost:5000";

let socket;

function Message() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [currentUserId, setCurrentUserId] = useState("");
  const messagesEndRef = useRef(null);


  const getProfilePic = (path) => {
    if (!path) return "https://i.pravatar.cc/150";
    if (path.startsWith("http")) return path;
    return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

 

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    setCurrentUserId(user._id);

    // Connect socket once
    socket = io(BASE_URL, { withCredentials: true });

    // Tell the server which user this socket belongs to
    socket.emit("addUser", user._id);

    // Listen for incoming messages
    socket.on("getMessage", (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: data.text,
          sender: "other",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Scroll whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);



  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/chat/my-connections`, {
        withCredentials: true,
      });

      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      setCurrentUserId(user._id);

      const formatted = res.data.data.map((connection) => {
        const otherUser =
          connection.sender._id === user._id
            ? connection.receiver
            : connection.sender;
        return {
          _id: otherUser._id,
          username: otherUser.username,
          profilePic: otherUser.profilePic,
          connectionId: connection._id,
        };
      });

      setChats(formatted);
    } catch (error) {
      console.error("fetchConnections:", error);
    }
  };

  const openChat = async (chat) => {
    try {
      setSelectedChat(chat);

      const res = await axios.get(
        `${BASE_URL}/api/chat/getMessage/${chat._id}`,
        { withCredentials: true }
      );

      const user = JSON.parse(localStorage.getItem("user"));

      const formattedMessages = res.data.data.map((msg) => ({
        id: msg._id,
        text: msg.text,
        sender: msg.sender?.toString() === user._id ? "me" : "other",
        time: new Date(msg.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));

      setMessages(formattedMessages);
    } catch (error) {
      console.error("openChat:", error);
    }
  };

  // ─── Send message ────────────────────────────────────────────────────────────

  const sendMessage = async () => {
    if (!input.trim() || !selectedChat) return;

    const text = input.trim();
    setInput("");

    try {
      const res = await axios.post(
        `${BASE_URL}/api/chat/sendMessage`,
        { receiver: selectedChat._id, text },
        { withCredentials: true }
      );

      // Optimistic UI update
      const newMessage = {
        id: res.data.data._id,
        text,
        sender: "me",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, newMessage]);

      // Emit to socket so the receiver gets it in real time
      socket.emit("sendMessage", {
        senderId: currentUserId,
        receiverId: selectedChat._id,
        text,
      });
    } catch (error) {
      console.error("sendMessage:", error);
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="h-screen bg-[#111b21] flex overflow-hidden">

      {/* ── SIDEBAR ── */}
      <div
        className={`
          ${selectedChat ? "hidden md:flex" : "flex"}
          flex-col w-full md:w-[380px]
          bg-[#202c33] border-r border-[#313d45]
        `}
      >
        {/* Header */}
        <div className="h-16 px-4 flex items-center border-b border-[#313d45]">
          <h2 className="text-white text-xl font-semibold">Messages</h2>
        </div>

        {/* Search */}
        <div className="p-3">
          <input
            type="text"
            placeholder="Search chats..."
            className="w-full bg-[#2a3942] text-white px-4 py-2 rounded-lg outline-none placeholder-gray-500"
          />
        </div>

        {/* Connection list */}
        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 ? (
            <div className="text-center text-gray-400 mt-10">
              No Connections Found
            </div>
          ) : (
            chats.map((chat) => (
              <div
                key={chat._id}
                onClick={() => openChat(chat)}
                className={`flex items-center gap-3 px-4 py-3 cursor-pointer border-b border-[#313d45] transition-colors ${
                  selectedChat?._id === chat._id
                    ? "bg-[#2a3942]"
                    : "hover:bg-[#2a3942]"
                }`}
              >
                <img
                  src={getProfilePic(chat.profilePic)}
                  alt={chat.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate">
                    {chat.username}
                  </h3>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── CHAT AREA ── */}
      <div
        className={`
          ${selectedChat ? "flex" : "hidden md:flex"}
          flex-1 flex-col bg-[#0b141a]
        `}
      >
        {selectedChat ? (
          <>
            {/* Chat header */}
            <div className="h-16 bg-[#202c33] px-4 flex items-center gap-3 border-b border-[#313d45]">
              <button
                className="md:hidden text-white mr-1"
                onClick={() => setSelectedChat(null)}
              >
                <FaArrowLeft />
              </button>

              <img
                src={getProfilePic(selectedChat.profilePic)}
                alt={selectedChat.username}
                className="w-10 h-10 rounded-full object-cover"
              />

              <div>
                <h3 className="text-white font-medium">
                  {selectedChat.username}
                </h3>
                <p className="text-xs text-green-400">Connected</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                  Start chatting 👋
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex mb-2 ${
                      msg.sender === "me" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] md:max-w-md px-4 py-2 rounded-lg ${
                        msg.sender === "me"
                          ? "bg-[#005c4b] text-white"
                          : "bg-[#202c33] text-white"
                      }`}
                    >
                      <p className="break-words">{msg.text}</p>
                      <div className="text-[10px] text-right mt-1 opacity-60">
                        {msg.time}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {/* Invisible anchor to scroll to */}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-[#202c33] p-3 flex items-center gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-[#2a3942] text-white px-4 py-3 rounded-full outline-none placeholder-gray-500"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="w-12 h-12 rounded-full bg-[#00a884] flex items-center justify-center text-white hover:bg-[#00c298] disabled:opacity-40 transition-colors"
              >
                <FaPaperPlane />
              </button>
            </div>
          </>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center text-gray-400">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
}

export default Message;
