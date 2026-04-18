import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Grow } from "@mui/material";

import { useDocumentQuery, useCollectionQuery, useTheme, useUserStore } from "../../hooks";
import type { ConversationInfoType, ReplyInfoType } from "../../library";
import { Spinner } from "../../components/Core";
import { ChatHeader, ChatInputSection, ChatView } from "../../components/Chat";
import { VideoCallWindow } from "../../components/Chat/VideoCall/VideoCallWindow";
import { socketService } from "../../services/socket";
import { Wrapper, ChatWrapper, Text } from "./Style";

/** Main chat page — shows header, messages, and input for a conversation. */
export default function Chat() {
  const { id } = useParams();
  const { data, loading, error } = useDocumentQuery(`conversation-${id}`, `/conversations/${id}`);
  const conversation = data?.data() as ConversationInfoType;
  const { theme } = useTheme();
  const { currentUser } = useUserStore();
  const [replyInfo, setReplyInfo] = useState<ReplyInfoType | null>(null);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);

  const hasAccess = conversation?.users?.includes(currentUser?.uid as string);

  const {
    data: messagesList,
    loading: msgLoading,
    error: msgError,
    refetch: refetchMessages,
  } = useCollectionQuery(`conversation-messages-${id}`, `/messages/${id}`);

  // Join socket room and listen for real-time events
  useEffect(() => {
    const socket = socketService.getSocket();
    socket.emit("join-room", { room: id });

    const handleSignal = (data: any) => {
      if (data.signal.type === "offer") setIsVideoCallOpen(true);
    };

    const handleNewMessage = (data: any) => {
      if (data.conversationId.toString() === id?.toString()) refetchMessages();
    };

    socket.on("signal", handleSignal);
    socket.on("new-message", handleNewMessage);

    return () => {
      socket.off("signal", handleSignal);
      socket.off("new-message", handleNewMessage);
    };
  }, [id]);

  return (
    <Wrapper theme={theme}>
      <ChatWrapper>
        {loading ? (
          <Grow in={loading}>
            <div><Spinner /></div>
          </Grow>
        ) : !conversation || error || !hasAccess ? (
          <Text theme={theme}>Conversation does not exist.</Text>
        ) : (
          <>
            <ChatHeader conversation={conversation} onStartVideoCall={() => setIsVideoCallOpen(true)} />
            <ChatView
              replyInfo={replyInfo}
              setReplyInfo={setReplyInfo}
              conversation={conversation}
              conversationId={id}
              messages={messagesList}
              loading={msgLoading}
              error={msgError}
            />
            <ChatInputSection
              replyInfo={replyInfo}
              setReplyInfo={setReplyInfo}
              conversationId={id}
              refetch={refetchMessages}
            />
            {isVideoCallOpen && id && (
              <VideoCallWindow room={id} onClose={() => setIsVideoCallOpen(false)} />
            )}
          </>
        )}
      </ChatWrapper>
    </Wrapper>
  );
}
