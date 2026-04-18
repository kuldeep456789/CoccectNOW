import styled from "styled-components";

export const StyledSideBar = styled.div<{ theme: string | null }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background-color: transparent;
`;

export const HeaderArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
`;

export const MessagesTitle = styled.h2<{ theme: string | null }>`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
  letter-spacing: -0.5px;
`;

export const ComposeBtn = styled.button<{ theme: string | null }>`
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)")};
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)")};
  }
`;

export const SearchContainer = styled.div`
  padding: 0 1.5rem 1rem 1.5rem;
`;

export const SearchBox = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: center;
  background: ${(p) => (p.theme === "dark" ? "#13161F" : "#f1f5f9")};
  border-radius: 12px;
  padding: 0.6rem 1rem;
  gap: 10px;
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)")};

  input {
    background: transparent;
    border: none;
    outline: none;
    flex: 1;
    color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
    font-size: 0.9rem;
    
    &::placeholder {
      color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")};
    }
  }

  svg {
    color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")};
  }
`;

export const FilterPills = styled.div`
  display: flex;
  gap: 10px;
  padding: 0 1.5rem 1rem 1.5rem;
  overflow-x: auto;
  
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Pill = styled.button<{ theme: string | null; $active?: boolean }>`
  background: ${(p) => (p.$active 
    ? "var(--primary)" 
    : (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"))};
  color: ${(p) => (p.$active 
    ? "white" 
    : (p.theme === "dark" ? "rgba(255,255,255,0.7)" : "#1a1a1a"))};
  border: none;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    filter: brightness(1.1);
  }
`;

export const SelectConversationContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.15);
    border-radius: 4px;
  }
  .dark &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
  }
`;

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

export const Text = styled.p`
  color: #888;
  font-size: 0.9rem;
`;

/* ── Contacts ── */
export const ContactsHeader = styled.div<{ theme: string | null }>`
  padding: 1rem 1.5rem 0.5rem 1.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")};
  letter-spacing: 0.05em;
`;

export const ContactItem = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  margin: 0.25rem 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)")};
  }
`;

export const ContactInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ContactName = styled.span<{ theme: string | null }>`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
`;

export const ContactEmail = styled.span<{ theme: string | null }>`
  font-size: 0.75rem;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)")};
`;
