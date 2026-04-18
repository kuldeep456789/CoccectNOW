import { BsFillReplyFill } from "react-icons/bs";

import { useTheme } from "../../../../hooks";
import { formatTime, IMAGE_PROXY } from "../../../../library";
import {
  MessageWrapper, LeftBubble, MessageTime, MessageActions, ActionBtn,
  MessageImage, DeletedMessage, ReactionsRow, ReactionBadge,
} from "../Style";

interface Props {
  message: any;
  replyInfo: any;
  setReplyInfo: (v: any) => void;
  index: number;
  docs: any[];
  conversation: any;
}

/** Left-aligned message bubble for other users' messages. */
export function LeftMessage({ message, setReplyInfo }: Props) {
  const { theme } = useTheme();

  if (message.type === "removed") {
    return (
      <MessageWrapper $isRight={false}>
        <LeftBubble theme={theme}>
          <DeletedMessage>Message deleted</DeletedMessage>
        </LeftBubble>
      </MessageWrapper>
    );
  }

  const reactions = message.reactions || {};
  const reactionEntries = Object.entries(reactions);

  return (
    <MessageWrapper $isRight={false}>
      <LeftBubble theme={theme}>
        <MessageActions>
          <ActionBtn theme={theme} onClick={() => setReplyInfo({
            id: message.id, sender: message.sender, type: message.type, content: message.content
          })} title="Reply">
            <BsFillReplyFill />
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
      </LeftBubble>
      <MessageTime theme={theme}>{formatTime(message.createdAt)}</MessageTime>
    </MessageWrapper>
  );
}
