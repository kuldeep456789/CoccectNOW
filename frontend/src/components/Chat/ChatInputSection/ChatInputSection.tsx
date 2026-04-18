import type { ChangeEvent, ClipboardEventHandler, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { BsFillReplyFill } from "react-icons/bs";
import { FaRegSmile } from "react-icons/fa";
import { HiMiniPaperAirplane } from "react-icons/hi2";
import { FiPlus, FiX } from "react-icons/fi";
import { useParams } from "react-router-dom";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import toast from "react-hot-toast";

import {
  Container, Form, InputWrapper, Input, SendButton, AttachButton,
  EmojiButton, EmojiPicker, DragFile, Title, ReplyContainer, ReplyTitle, ReplyText, CloseButton,
} from "./Style";
import { useTheme, useUserStore } from "../../../hooks";
import type { ReplyInfoType } from "../../../library";
import api from "../../../services/api";

type InputHeaderProps = {
  replyInfo: ReplyInfoType | null;
  setReplyInfo: (value: ReplyInfoType | null) => void;
  conversationId?: string;
  refetch?: () => void;
};

/** Message input bar with emoji picker, file upload, and reply support. */
export function ChatInputSection({ replyInfo, setReplyInfo, refetch }: InputHeaderProps) {
  const [inputValue, setInputValue] = useState("");
  const [fileUploading, setFileUploading] = useState(false);
  const [previewFiles, setPreviewFiles] = useState<string[]>([]);
  const [showEmoji, setShowEmoji] = useState(false);
  const [fileDragging, setFileDragging] = useState(false);

  const { currentUser } = useUserStore();
  const { id: conversationId } = useParams();
  const { theme } = useTheme();

  const textInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  type EmojiEvent = { unified: string };

  const addEmoji = (emojiEvent: EmojiEvent) => {
    const codePoints = emojiEvent.unified.split("_").map((s) => parseInt("0x" + s));
    setInputValue(inputValue + String.fromCodePoint(...codePoints));
  };

  useEffect(() => {
    const handler = () => textInputRef.current?.focus();
    window.addEventListener("focus", handler);
    return () => window.removeEventListener("focus", handler);
  }, []);

  useEffect(() => {
    textInputRef.current?.focus();
  }, [conversationId]);

  const handleFormSubmit = async (event: FormEvent) => {
    event.preventDefault();

    // Handle pasted images
    if (previewFiles.length > 0) {
      setPreviewFiles([]);
      for (const url of previewFiles) {
        const res = await fetch(url);
        const blob = await res.blob();
        const file = new File([blob], "image.png", { type: res.headers.get("content-type") as string });
        await uploadFile(file);
      }
    }

    if (!inputValue.trim()) return;
    if (fileUploading) return;

    const content = inputValue.trim();
    setInputValue("");
    setReplyInfo?.(null);
    setShowEmoji(false);

    try {
      await api.post("/messages", {
        conversationId,
        content,
        type: "text",
        replyTo: replyInfo?.id,
      });
      refetch?.();
    } catch {
      toast.error("Failed to send message");
    }
  };

  const uploadFile = async (file: File) => {
    if (file.size > 20 * 1024 * 1024) {
      toast.error("File too large. Max 20MB.");
      return;
    }

    setFileUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await api.post("/messages", {
        conversationId,
        content: res.data.url,
        type: file.type.startsWith("image") ? "image" : "file",
        replyTo: replyInfo?.id,
        file: { name: file.name, size: file.size, type: file.type },
      });

      refetch?.();
    } catch {
      toast.error("Upload failed");
    } finally {
      setFileUploading(false);
    }
  };

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handlePaste: ClipboardEventHandler<HTMLInputElement> = (event) => {
    const file = event?.clipboardData?.files?.[0];
    if (file?.type.startsWith("image")) {
      setPreviewFiles([...previewFiles, URL.createObjectURL(file)]);
    }
  };

  // Drag-and-drop file handling
  useEffect(() => {
    const onDragEnter = (e: DragEvent) => { e.preventDefault(); setFileDragging(true); };
    const onDragOver = (e: DragEvent) => { e.preventDefault(); setFileDragging(true); };
    const onDragLeave = (e: DragEvent) => { e.preventDefault(); setFileDragging(false); };
    const onDrop = async (e: DragEvent) => {
      e.preventDefault();
      setFileDragging(false);
      const files = e.dataTransfer?.files;
      if (files) {
        for (let i = 0; i < files.length; i++) await uploadFile(files[i]);
      }
    };

    addEventListener("dragenter", onDragEnter);
    addEventListener("dragover", onDragOver);
    addEventListener("dragleave", onDragLeave);
    addEventListener("drop", onDrop);

    return () => {
      removeEventListener("dragenter", onDragEnter);
      removeEventListener("dragover", onDragOver);
      removeEventListener("dragleave", onDragLeave);
      removeEventListener("drop", onDrop);
    };
  }, []);

  return (
    <>
      {fileDragging && (
        <DragFile><Title theme={theme}>Drop file to send</Title></DragFile>
      )}

      {/* Relative wrapper for absolute positioning of popups */}
      <div style={{ position: "relative", width: "100%", zIndex: 30 }}>
        
        {previewFiles.length === 0 && replyInfo && (
          <ReplyContainer theme={theme}>
            <div>
              <ReplyTitle theme={theme}>
                <BsFillReplyFill />
                <span>Replying{currentUser?.uid === replyInfo.sender ? " to yourself" : ""}</span>
              </ReplyTitle>
              <ReplyText theme={theme}>
                {replyInfo.type === "text" ? replyInfo.content : replyInfo.type === "image" ? "An image" : "A file"}
              </ReplyText>
            </div>
            <CloseButton theme={theme} onClick={() => setReplyInfo?.(null)}>
              <FiX size={16} />
            </CloseButton>
          </ReplyContainer>
        )}

        {showEmoji && (
          <EmojiPicker>
            <Picker data={data} onEmojiSelect={addEmoji} theme={theme === "light" ? "light" : "dark"} />
          </EmojiPicker>
        )}

        <Container theme={theme}>
          <Form onSubmit={handleFormSubmit}>
            <AttachButton theme={theme} type="button" onClick={() => fileInputRef.current?.click()} title="Send attachment">
              <FiPlus size={20} />
            </AttachButton>
            <input ref={fileInputRef} hidden type="file" onChange={handleFileInputChange} />

            <InputWrapper>
              <Input
                theme={theme}
                maxLength={1000}
                ref={textInputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onPaste={handlePaste}
                type="text"
                placeholder="Write a message..."
              />
            </InputWrapper>

            <EmojiButton theme={theme} onClick={() => setShowEmoji(!showEmoji)} type="button" title="Add emoji">
              <FaRegSmile size={20} />
            </EmojiButton>

            <SendButton theme={theme} disabled={!inputValue.trim() || fileUploading} type="submit" title="Send message">
              <HiMiniPaperAirplane size={20} />
            </SendButton>
          </Form>
        </Container>
      </div>
    </>
  );
}
