import { useState } from "react";
import { FiX } from "react-icons/fi";
import toast from "react-hot-toast";

import { useUserStore } from "../../../hooks";
import { IMAGE_PROXY } from "../../../library";
import { Avatar } from "../../Shared";
import api from "../../../services/api";
import {
  ProfileOverlay,
  ProfilePanel,
  ProfileHeader,
  ProfileTitle,
  CloseBtn,
  AvatarCenter,
  FieldLabel,
  FieldInput,
  SaveButton,
} from "./Style";

interface ProfileProps {
  theme: string;
  isOpen: boolean;
  setProfileOpen: (v: boolean) => void;
}

/** Profile editing panel with display name and photo URL fields. */
export function Profile({ theme, isOpen, setProfileOpen }: ProfileProps) {
  const { currentUser, setCurrentUser } = useUserStore();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || "");
  const [photoURL, setPhotoURL] = useState(currentUser?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await api.put("/profile", { displayName, photoURL });
      setCurrentUser(res.data.user);
      toast.success("Profile updated!");
      setProfileOpen(false);
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <ProfileOverlay theme={theme} onClick={() => setProfileOpen(false)}>
      <ProfilePanel theme={theme} onClick={(e) => e.stopPropagation()}>
        <ProfileHeader>
          <ProfileTitle theme={theme}>Edit Profile</ProfileTitle>
          <CloseBtn theme={theme} onClick={() => setProfileOpen(false)}>
            <FiX />
          </CloseBtn>
        </ProfileHeader>

        <AvatarCenter>
          <Avatar
            src={photoURL ? IMAGE_PROXY(photoURL) : null}
            name={displayName || currentUser?.email || "?"}
            size="80px"
          />
        </AvatarCenter>

        <FieldLabel theme={theme}>Display Name</FieldLabel>
        <FieldInput
          theme={theme}
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Your name"
        />

        <FieldLabel theme={theme}>Photo URL</FieldLabel>
        <FieldInput
          theme={theme}
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
          placeholder="https://example.com/photo.jpg"
        />

        <SaveButton onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </SaveButton>
      </ProfilePanel>
    </ProfileOverlay>
  );
}
