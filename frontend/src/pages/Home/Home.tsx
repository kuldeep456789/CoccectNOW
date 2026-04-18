import { useTheme } from "../../hooks";
import { HomeWrapper, Text } from "./Style";

/** Home page — shown when no conversation is selected. */
export default function Home() {
  const { theme } = useTheme();
  return (
    <HomeWrapper theme={theme}>
      <Text theme={theme}>Select a conversation to start chatting</Text>
    </HomeWrapper>
  );
}
