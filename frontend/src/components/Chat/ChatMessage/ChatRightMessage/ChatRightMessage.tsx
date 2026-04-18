import { BsFillReplyFill } from "react-icons/bs";
import { LuTrash2 } from "react-icons/lu";
import toast from "react-hot-toast";

import { useTheme } from "../../../../hooks";
import { formatTime, IMAGE_PROXY } from "../../../../library";
import api from "../../../../services/api";
import {
  MessageWrapper, RightBubble, MessageTime, MessageActions, ActionBtn,
  MessageImage, DeletedMessage, ReactionsRow, ReactionBadge,
} from "../Style";

interface Props {
  message: any;
  replyInfo: any;
  setReplyInfo: (v: any) => void;
}

/** Right-aligned message bubble for the current user's messages. */
export function ChatRightMessage({ message, setReplyInfo }: Props) {
  const { theme } = useTheme();

  const handleDelete = async () => {
    try {
      await api.delete(`/messages/${message.id}`);
      toast.success("Message deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (message.type === "removed") {
    return (
      <MessageWrapper $isRight={true}>
        <RightBubble theme={theme}>
          <DeletedMessage>Message deleted</DeletedMessage>
        </RightBubble>
      </MessageWrapper>
    );
  }

  const reactions = message.reactions || {};
  const reactionEntries = Object.entries(reactions);

  return (
    <MessageWrapper $isRight={true}>
      <RightBubble theme={theme}>
        <MessageActions>
          <ActionBtn theme={theme} onClick={() => setReplyInfo({
            id: message.id, sender: message.sender, type: message.type, content: message.content
          })} title="Reply">
            <BsFillReplyFill />
          </ActionBtn>
          <ActionBtn theme={theme} onClick={handleDelete} title="Delete">
            <LuTrash2 />
          </ActionBtn>
        </MessageActions>

        {message.type === "image" ? (
          <MessageImage src={IMAGE_PROXY(message.content)} alt="Image" />
        ) : (
          <span>{message.content}</span>
        )}

        {reactionEntries.length > 0 && (
          <ReactionsRow>
            {reactionEntries.map(([uid, r]) => (
              <ReactionBadge key={uid} theme={theme}>{r as string}</ReactionBadge>
            ))}
          </ReactionsRow>
        )}
      </RightBubble>
      <MessageTime theme={theme}>{formatTime(message.createdAt)}</MessageTime>
    </MessageWrapper>
  );
}
