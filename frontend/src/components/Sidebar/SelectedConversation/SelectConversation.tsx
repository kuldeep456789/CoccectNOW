import { useParams, useNavigate } from "react-router-dom";
import { LuTrash2 } from "react-icons/lu";
import toast from "react-hot-toast";

import { IMAGE_PROXY } from "../../../library";
import { Avatar } from "../../Shared";
import { ConvItem, ConvInfo, TopRow, ConvName, StatusPill, ConvTime, ConvLastMessage, DeleteButton } from "./Style";
import api from "../../../services/api";

interface SelectConversationProps {
  theme: string | null;
  conversation: any;
  conversationId: number | string;
  collapsed: boolean;
  onRefresh?: () => void;
}

/**
 * A single conversation row in the sidebar.
 * Shows avatar, name, last message preview, and delete button.
 */
export function SelectConversation({
  theme,
  conversation,
  conversationId,
  collapsed,
  onRefresh,
}: SelectConversationProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isActive = id === String(conversationId);

  const otherUser = conversation.userInfo || {};
  const displayName =
    otherUser.displayName || otherUser.email?.split("@")[0] || "User";
  const photo = otherUser.photoURL ? IMAGE_PROXY(otherUser.photoURL) : null;

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await api.delete(`/conversations/${conversationId}`);
      toast.success("Conversation deleted");
      if (isActive) navigate("/");
      onRefresh?.();
    } catch {
      toast.error("Failed to delete conversation");
    }
  };

  return (
    <ConvItem to={`/${conversationId}`} theme={theme} $active={isActive}>
      <Avatar src={photo} name={displayName} size="42px" />
      {!collapsed && (
        <>
          <ConvInfo>
            <TopRow>
              <ConvName theme={theme}>{displayName}</ConvName>
              <StatusPill theme={theme} $active={isActive}>ACTIVE NOW</StatusPill>
              <ConvTime theme={theme} $active={isActive}>12:45 PM</ConvTime>
            </TopRow>
            <ConvLastMessage theme={theme}>
              {conversation.lastMessage || "Started a new conversation"}
            </ConvLastMessage>
          </ConvInfo>
          <DeleteButton className="delete-btn" theme={theme} onClick={handleDelete} title="Delete conversation">
            <LuTrash2 size={14} />
          </DeleteButton>
        </>
      )}
    </ConvItem>
  );
}
