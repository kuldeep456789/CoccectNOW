import { Skeleton } from "@mui/material";
import { FaChevronLeft } from "react-icons/fa6";
import { FiSearch, FiPhone, FiVideo, FiInfo } from "react-icons/fi";

import { useTheme, useUserStore, useUsersInfo } from "../../../hooks";
import { type ConversationInfoType, IMAGE_PROXY } from "../../../library";
import { Avatar } from "../../Shared";
import { Header, Wrapper, UserInfoCol, Name, StatusPill, ActionButton, HomeLink } from "./Style";

type ChatHeaderProps = {
  conversation: ConversationInfoType;
  onStartVideoCall?: () => void;
};

/** Chat header showing avatar, name, online status, and action buttons. */
export function ChatHeader({ conversation, onStartVideoCall }: ChatHeaderProps) {
  const { data: users, loading } = useUsersInfo(conversation.users);
  const { currentUser } = useUserStore();
  const { theme } = useTheme();
  const filtered = users?.filter((user) => user.id !== currentUser?.uid);

  return (
    <Header theme={theme}>
      <Wrapper>
        <HomeLink theme={theme} className="mobile__link" to="/" aria-label="Home">
          <FaChevronLeft />
        </HomeLink>

        {loading ? (
          <Skeleton variant="circular" width={42} height={42} />
        ) : (
          <Avatar
            src={filtered?.[0]?.data()?.photoURL ? IMAGE_PROXY(filtered[0].data().photoURL) : null}
            name={filtered?.[0]?.data()?.displayName || filtered?.[0]?.data()?.email || "?"}
            size="42px"
          />
        )}

        {loading ? (
          <Skeleton width={120} height={20} variant="rectangular" sx={{ ml: "10px" }} />
        ) : (
          <UserInfoCol>
            <Name theme={theme}>
              {filtered?.map((u) => u.data()?.displayName).slice(0, 3).join(", ")}
            </Name>
            {conversation.users.length === 2 && (
              <StatusPill>ONLINE</StatusPill>
            )}
          </UserInfoCol>
        )}
      </Wrapper>

      {!loading && (
        <Wrapper style={{ gap: "8px" }}>
          <ActionButton theme={theme} title="Search in Conversation">
            <FiSearch size={18} />
          </ActionButton>
          <ActionButton theme={theme} title="Voice Call">
            <FiPhone size={18} />
          </ActionButton>
          <ActionButton theme={theme} onClick={onStartVideoCall} title="Start Video Call">
            <FiVideo size={18} />
          </ActionButton>
          <ActionButton theme={theme} title="Conversation Info">
            <FiInfo size={18} />
          </ActionButton>
        </Wrapper>
      )}
    </Header>
  );
}
