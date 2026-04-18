import { useState } from "react";
import { Link } from "react-router-dom";
import ClickAwayListener from "react-click-away-listener";
import toast from "react-hot-toast";
import {
  FiMessageSquare,
  FiPhone,
  FiUsers,
  FiArchive,
  FiSettings,
  FiSliders,
  FiLogOut,
  FiUser
} from "react-icons/fi";
import { useTheme, useUserStore } from "../../hooks";
import { Avatar } from "../Shared";
import { IMAGE_PROXY } from "../../library";
import { ThemePicker } from "../ThemePicker/ThemePicker";
import { Profile } from "../Sidebar";

import {
  RailContainer,
  LogoMark,
  NavItems,
  NavItem,
  NavLabel,
  SpacedFooter,
  ActionButton,
  ProfileMenu,
  ShowProfileButton,
  ThemeMenuButton,
  SignOutButton
} from "./NavigationRail.style";

export function NavigationRail() {
  const { theme, accent, font, applyThemeConfig } = useTheme();
  const { currentUser, setCurrentUser } = useUserStore();
  
  const [activeTab, setActiveTab] = useState("chats");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isThemePickerOpen, setThemePickerOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);

  const signOutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setCurrentUser(null);
    toast.success("Signed out successfully");
  };

  return (
    <>
      <RailContainer theme={theme}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <LogoMark theme={theme}>A</LogoMark>
        </Link>

        <NavItems>
          <NavItem theme={theme} $active={activeTab === "chats"} onClick={() => setActiveTab("chats")}>
            <FiMessageSquare size={20} />
            <NavLabel>Chats</NavLabel>
          </NavItem>
          <NavItem theme={theme} $active={activeTab === "calls"} onClick={() => setActiveTab("calls")}>
            <FiPhone size={20} />
            <NavLabel>Calls</NavLabel>
          </NavItem>
          <NavItem theme={theme} $active={activeTab === "contacts"} onClick={() => setActiveTab("contacts")}>
            <FiUsers size={20} />
            <NavLabel>Contacts</NavLabel>
          </NavItem>
          <NavItem theme={theme} $active={activeTab === "archive"} onClick={() => setActiveTab("archive")}>
            <FiArchive size={20} />
            <NavLabel>Archive</NavLabel>
          </NavItem>
        </NavItems>

        <SpacedFooter>
          {/* Settings / Menu trigger */}
          <div style={{ position: "relative" }}>
            <ActionButton theme={theme} onClick={() => setIsSettingsOpen(!isSettingsOpen)}>
              <FiSettings size={20} />
            </ActionButton>

            {isSettingsOpen && (
              <ClickAwayListener onClickAway={() => setIsSettingsOpen(false)}>
                <ProfileMenu theme={theme}>
                  <ShowProfileButton theme={theme} onClick={() => { setProfileOpen(true); setIsSettingsOpen(false); }}>
                    <FiUser size={14} /> Profile
                  </ShowProfileButton>
                  <ThemeMenuButton theme={theme} onClick={() => { setThemePickerOpen(true); setIsSettingsOpen(false); }}>
                    <FiSliders size={14} /> Themes
                  </ThemeMenuButton>
                  <SignOutButton theme={theme} onClick={signOutUser}>
                    <FiLogOut size={14} /> Sign out
                  </SignOutButton>
                </ProfileMenu>
              </ClickAwayListener>
            )}
          </div>

          <ActionButton theme={theme} onClick={() => setIsSettingsOpen(!isSettingsOpen)}>
            <Avatar
              src={currentUser?.photoURL ? IMAGE_PROXY(currentUser.photoURL) : null}
              name={currentUser?.displayName || currentUser?.email || "?"}
              size="40px"
            />
          </ActionButton>
        </SpacedFooter>
      </RailContainer>

      {/* Popups */}
      {isThemePickerOpen && (
        <ThemePicker
          onClose={() => setThemePickerOpen(false)}
          currentMode={theme}
          currentAccent={accent}
          currentFont={font}
          onApply={applyThemeConfig}
        />
      )}
      {isProfileOpen && theme && (
        <Profile theme={theme} isOpen={isProfileOpen} setProfileOpen={setProfileOpen} />
      )}
    </>
  );
}
