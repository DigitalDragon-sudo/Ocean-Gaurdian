import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Waves, Camera, Trophy, LayoutDashboard, MessageCircle, Map, Sparkles } from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
    SidebarFooter,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
    {
        title: "Dashboard",
        url: createPageUrl("Dashboard"),
        icon: LayoutDashboard,
    },
    {
        title: "AI Scanner",
        url: createPageUrl("Scanner"),
        icon: Camera,
    },
    {
        title: "Log Cleanup",
        url: createPageUrl("LogCleanup"),
        icon: Sparkles,
    },
    {
        title: "Leaderboard",
        url: createPageUrl("Leaderboard"),
        icon: Trophy,
    },
    {
        title: "AI Advisor",
        url: createPageUrl("Advisor"),
        icon: MessageCircle,
    },
];

export default function Layout({ children, currentPageName }) {
    const location = useLocation();

    return (
        <SidebarProvider>
            <style>{`
        :root {
          --ocean-deep: #0A2463;
          --ocean-primary: #1E88E5;
          --ocean-light: #64B5F6;
          --coral: #FF6B9D;
          --teal: #26A69A;
          --seafoam: #80DEEA;
          --sand: #FFF8E1;
        }
      `}</style>
            <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
                <Sidebar className="border-r border-blue-200/50 bg-white/80 backdrop-blur-sm">
                    <SidebarHeader className="border-b border-blue-200/50 p-4">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                                    <Waves className="w-6 h-6 text-white" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-coral rounded-full border-2 border-white"></div>
                            </div>
                            <div>
                                <h2 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                                    OceanGuardian
                                </h2>
                                <p className="text-xs text-blue-600">Protecting Our Oceans</p>
                            </div>
                        </div>
                    </SidebarHeader>

                    <SidebarContent className="p-2">
                        <SidebarGroup>
                            <SidebarGroupLabel className="text-xs font-semibold text-blue-700 uppercase tracking-wider px-2 py-2">
                                Navigation
                            </SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {navigationItems.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton
                                                asChild
                                                className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-xl mb-1 ${location.pathname === item.url
                                                    ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg shadow-blue-500/20'
                                                    : ''
                                                    }`}
                                            >
                                                <Link to={item.url} className="flex items-center gap-3 px-3 py-2">
                                                    <item.icon className="w-4 h-4" />
                                                    <span className="font-medium">{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>

                        <SidebarGroup className="mt-4">
                            <div className="mx-2 p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 text-white">
                                <Map className="w-8 h-8 mb-2 opacity-80" />
                                <p className="text-sm font-semibold mb-1">Join the Movement</p>
                                <p className="text-xs opacity-90">Every piece of waste collected makes a difference!</p>
                            </div>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter className="border-t border-blue-200/50 p-4">
                        <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-gradient-to-r from-blue-50 to-teal-50">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center text-white font-bold">
                                🌊
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm text-blue-900 truncate">Ocean Hero</p>
                                <p className="text-xs text-blue-600 truncate">Keep up the great work!</p>
                            </div>
                        </div>
                    </SidebarFooter>
                </Sidebar>

                <main className="flex-1 flex flex-col">
                    <header className="bg-white/80 backdrop-blur-sm border-b border-blue-200/50 px-6 py-4 md:hidden shadow-sm">
                        <div className="flex items-center gap-4">
                            <SidebarTrigger className="hover:bg-blue-100 p-2 rounded-lg transition-colors duration-200" />
                            <div className="flex items-center gap-2">
                                <Waves className="w-6 h-6 text-blue-600" />
                                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                                    OceanGuardian
                                </h1>
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 overflow-auto">
                        {children}
                    </div>
                </main>
            </div>
        </SidebarProvider>
    );
}