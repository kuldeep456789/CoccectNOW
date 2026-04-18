import { useMemo, useState } from "react";
import { FiEdit, FiSearch } from "react-icons/fi";

import { useTheme, useUserStore } from "../../hooks";
import { Spinner } from "../Core";
import { SelectConversation } from ".";
import { useCollectionQuery } from "../../hooks/useCollectionQuery";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Avatar } from "../Shared";
import { IMAGE_PROXY } from "../../library";

import {
  StyledSideBar,
  HeaderArea,
  MessagesTitle,
  ComposeBtn,
  SearchContainer,
  SearchBox,
  FilterPills,
  Pill,
  SelectConversationContainer,
  Container,
  Text,
  ContactsHeader,
  ContactItem,
  ContactInfo,
  ContactName,
  ContactEmail
} from "./Style";

/**
 * Sidebar — shows the messages header, search bar, filters, and list of conversations.
 */
export function Sidebar() {
  const { theme } = useTheme();
  const { currentUser } = useUserStore();
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  // Fetch conversations
  const { data, error, loading, refetch } = useCollectionQuery(
    "conversations",
    "/conversations"
  );

  // Sort conversations by updated time
  const filteredConversations = useMemo(() => {
    if (!data) return [];
    return [...data].sort((a: any, b: any) => {
      const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
      const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [data]);

  // Fetch all users for Contacts
  const { data: usersData, loading: usersLoading } = useCollectionQuery("users", "/users/search");

  const startConversation = async (otherUserId: string) => {
    try {
      const convRes = await api.post("/conversations", {
        recipientUid: otherUserId
      });
      navigate(`/${convRes.data.conversationId}`);
    } catch (err: any) {
      console.error(err);
      toast.error("Error starting chat");
    }
  };

  const otherUsers = (usersData || []).filter((u: any) => u.uid !== currentUser?.uid);

  return (
    <StyledSideBar theme={theme}>
      {/* ── Header ── */}
      <HeaderArea>
        <MessagesTitle theme={theme}>Messages</MessagesTitle>
        <ComposeBtn theme={theme}>
          <FiEdit size={18} />
        </ComposeBtn>
      </HeaderArea>

      {/* ── Search ── */}
      <SearchContainer>
        <SearchBox theme={theme}>
          <FiSearch size={16} />
          <input type="text" placeholder="Search conversations..." />
        </SearchBox>
      </SearchContainer>

      {/* ── Filters ── */}
      <FilterPills>
        {["All", "Unread", "Work", "Groups"].map((pill) => (
          <Pill
            key={pill}
            theme={theme}
            $active={activeFilter === pill}
            onClick={() => setActiveFilter(pill)}
          >
            {pill}
          </Pill>
        ))}
      </FilterPills>

      {/* ── Lists Container ── */}
      <SelectConversationContainer>
        {/* Active Conversations */}
        {loading ? (
          <Container><Spinner /></Container>
        ) : error ? (
          <Container><Text>Something went wrong</Text></Container>
        ) : filteredConversations.length > 0 && (
          filteredConversations.map((item: any) => (
            <SelectConversation
              key={item.conversationId}
              theme={theme}
              conversation={item}
              conversationId={item.conversationId}
              collapsed={false}
              onRefresh={refetch}
            />
          ))
        )}

        {/* Contacts Header */}
        <ContactsHeader theme={theme}>Contacts</ContactsHeader>
        
        {usersLoading ? (
          <Container><Spinner /></Container>
        ) : otherUsers.length > 0 ? (
          otherUsers.map((userItem: any) => (
            <ContactItem key={userItem.uid} theme={theme} onClick={() => startConversation(userItem.uid)}>
              <Avatar 
                src={userItem.photoURL ? IMAGE_PROXY(userItem.photoURL) : null} 
                name={userItem.displayName || userItem.email || "?"} 
                size="42px" 
              />
              <ContactInfo>
                <ContactName theme={theme}>{userItem.displayName || userItem.email?.split("@")[0] || "User"}</ContactName>
                <ContactEmail theme={theme}>{userItem.email}</ContactEmail>
              </ContactInfo>
            </ContactItem>
          ))
        ) : (
          <Container><Text>No other users found.</Text></Container>
        )}
      </SelectConversationContainer>
    </StyledSideBar>
  );
}
