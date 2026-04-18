import { Fragment, useEffect, useRef } from "react";
import { useTheme, useUserStore } from "../../../hooks";
import { Grow, Text, StylesChatView } from "./Style";
import type { ConversationInfoType, ReplyInfoType } from "../../../library";
import { Spinner } from "../../Core";
import { ChatRightMessage } from "../ChatMessage/ChatRightMessage/ChatRightMessage";
import { LeftMessage } from "../ChatMessage/ChatLeftMessage/ChatLeftMessage";

type ChatViewProps = {
  conversation: ConversationInfoType;
  replyInfo: ReplyInfoType | null;
  setReplyInfo: (value: ReplyInfoType | null) => void;
  conversationId?: string;
  messages: any[];
  loading: boolean;
  error: boolean;
};

/** Scrollable chat message list. Auto-scrolls to bottom on new messages. */
export function ChatView({
  conversation,
  replyInfo,
  setReplyInfo,
  messages: data,
  loading,
  error,
}: ChatViewProps) {
  const { currentUser } = useUserStore();
  const { theme } = useTheme();
  const scrollBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [data]);

  if (loading) return <Grow><Spinner /></Grow>;
  if (error) return <Grow><Text theme={theme}>Something went wrong</Text></Grow>;
  if (!data || data.length === 0) return <Grow><Text theme={theme}>No messages yet. Say hello!</Text></Grow>;

  return (
    <StylesChatView theme={theme}>
      {data.map((item: any, index: number) => {
        const message = {
          id: item.id,
          sender: item.senderId,
          content: item.content,
          type: item.type,
          createdAt: { seconds: new Date(item.createdAt).getTime() / 1000, nanoseconds: 0 },
          reactions: item.reactions || {},
          replyTo: item.replyTo,
          file: item.file,
        };

        return (
          <Fragment key={item.id}>
            {message.sender === currentUser?.uid ? (
              <ChatRightMessage replyInfo={replyInfo} setReplyInfo={setReplyInfo} message={message} />
            ) : (
              <LeftMessage
                replyInfo={replyInfo}
                setReplyInfo={setReplyInfo}
                message={message}
                index={index}
                docs={data}
                conversation={conversation}
              />
            )}
          </Fragment>
        );
      })}
      <div ref={scrollBottomRef} />
    </StylesChatView>
  );
}
