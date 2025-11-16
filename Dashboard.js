import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Waves, Camera, Sparkles, Trophy, TrendingUp, Users, Weight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

import StatsGrid from "../components/dashboard/StatsGrid";
import RecentMissions from "../components/dashboard/RecentMissions";
import ImpactChart from "../components/dashboard/ImpactChart";
import AchievementShowcase from "../components/dashboard/AchievementShowcase";

export default function Dashboard() {
    const { data: missions = [], isLoading: missionsLoading } = useQuery({
        queryKey: ['missions'],
        queryFn: () => base44.entities.CleanupMission.list('-created_date', 50),
    });

    const { data: achievements = [] } = useQuery({
        queryKey: ['achievements'],
        queryFn: () => base44.entities.Achievement.list('-earned_date', 20),
    });

    const { data: user } = useQuery({
        queryKey: ['currentUser'],
        queryFn: () => base44.auth.me(),
    });

    const userMissions = missions.filter(m => m.created_by === user?.email);

    const totalWaste = userMissions.reduce((sum, m) => sum + (m.waste_collected_kg || 0), 0);
    const totalPoints = userMissions.reduce((sum, m) => sum + (m.points_earned || 0), 0);
    const totalItems = userMissions.reduce((sum, m) =>
        sum + (m.plastic_items || 0) + (m.metal_items || 0) + (m.glass_items || 0) + (m.other_items || 0), 0
    );

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-teal-500 to-cyan-500 p-8 md:p-12 shadow-2xl">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200')] opacity-10 bg-cover bg-center"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                    <Waves className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                                        Welcome back, Ocean Hero! 🌊
                                    </h1>
                                    <p className="text-blue-100 mt-1">Your impact is making waves in ocean conservation</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                    <Weight className="w-6 h-6 text-white mb-2" />
                                    <p className="text-2xl font-bold text-white">{totalWaste.toFixed(1)} kg</p>
                                    <p className="text-sm text-blue-100">Waste Collected</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                    <Sparkles className="w-6 h-6 text-white mb-2" />
                                    <p className="text-2xl font-bold text-white">{totalPoints}</p>
                                    <p className="text-sm text-blue-100">Points Earned</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                    <MapPin className="w-6 h-6 text-white mb-2" />
                                    <p className="text-2xl font-bold text-white">{userMissions.length}</p>
                                    <p className="text-sm text-blue-100">Cleanup Missions</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                    <Trophy className="w-6 h-6 text-white mb-2" />
                                    <p className="text-2xl font-bold text-white">{achievements.length}</p>
                                    <p className="text-sm text-blue-100">Badges Earned</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 mt-6">
                                <Link to={createPageUrl("Scanner")}>
                                    <Button className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg">
                                        <Camera className="w-4 h-4 mr-2" />
                                        AI Waste Scanner
                                    </Button>
                                </Link>
                                <Link to={createPageUrl("LogCleanup")}>
                                    <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm">
                                        <Sparkles className="w-4 h-4 mr-2" />
                                        Log New Cleanup
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <StatsGrid
                    missions={missions}
                    userMissions={userMissions}
                    totalItems={totalItems}
                />

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-6 mt-6">
                    <div className="lg:col-span-2 space-y-6">
                        <RecentMissions missions={userMissions} isLoading={missionsLoading} />
                        <ImpactChart missions={missions} />
                    </div>

                    <div className="space-y-6">
                        <AchievementShowcase achievements={achievements} />

                        {/* Community Impact */}
                        <Card className="border-none shadow-lg bg-gradient-to-br from-teal-50 to-cyan-50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-teal-700">
                                    <Users className="w-5 h-5" />
                                    Global Community
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-teal-700">Total Waste Collected</span>
                                            <span className="font-bold text-teal-900">
                                                {missions.reduce((sum, m) => sum + (m.waste_collected_kg || 0), 0).toFixed(1)} kg
                                            </span>
                                        </div>
                                        <div className="h-2 bg-teal-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 w-3/4"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-teal-700">Active Guardians</span>
                                            <span className="font-bold text-teal-900">
                                                {new Set(missions.map(m => m.created_by)).size}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-teal-700">Cleanup Missions</span>
                                            <span className="font-bold text-teal-900">{missions.length}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}