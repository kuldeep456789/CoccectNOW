import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../Sidebar/Sidebar";
import { NavigationRail } from "../NavigationRail/NavigationRail";

/**
 * Main application layout with solid dark 3-pane responsive layout.
 */
export const MainLayout = () => {
  const location = useLocation();
  const isChatActive = location.pathname !== "/";

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-background">
      {/* Navigation Rail (Far Left) - Hidden on extra small mobile context if needed, but flex by default */}
      <nav className={`flex-shrink-0 flex`}>
        <NavigationRail />
      </nav>

      {/* Main Content Area (Sidebar + Active Chat) */}
      <div className="flex flex-1 w-full h-full relative z-10 transition-colors duration-500">
        
        {/* Sidebar (Conversations List) */}
        <aside className={`w-full md:w-[320px] flex-shrink-0 flex-col overflow-hidden bg-white dark:bg-[#191D26] border-r border-black/5 dark:border-white/5 transition-colors duration-500 ${isChatActive ? 'hidden md:flex' : 'flex'}`}>
          <Sidebar />
        </aside>

        {/* Content Area (Chat View right pane) */}
        <main className={`flex-1 overflow-hidden relative flex-col bg-slate-50 dark:bg-[#1C202C] transition-colors duration-500 ${isChatActive ? 'flex' : 'hidden md:flex'}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
