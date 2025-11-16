import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export default function Leaderboard() {
    const { data: missions = [], isLoading } = useQuery({
        queryKey: ['missions'],
        queryFn: () => base44.entities.CleanupMission.list(),
    });

    const { data: currentUser } = useQuery({
        queryKey: ['currentUser'],
        queryFn: () => base44.auth.me(),
    });

    const leaderboard = React.useMemo(() => {
        const userStats = {};

        missions.forEach(mission => {
            if (!userStats[mission.created_by]) {
                userStats[mission.created_by] = {
                    email: mission.created_by,
                    totalPoints: 0,
                    totalWaste: 0,
                    missionCount: 0
                };
            }
            userStats[mission.created_by].totalPoints += mission.points_earned || 0;
            userStats[mission.created_by].totalWaste += mission.waste_collected_kg || 0;
            userStats[mission.created_by].missionCount += 1;
        });

        return Object.values(userStats)
            .sort((a, b) => b.totalPoints - a.totalPoints)
            .map((user, index) => ({ ...user, rank: index + 1 }));
    }, [missions]);

    const getRankIcon = (rank) => {
        if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
        if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
        if (rank === 3) return <Award className="w-6 h-6 text-orange-600" />;
        return <div className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">{rank}</div>;
    };

    const getRankColor = (rank) => {
        if (rank === 1) return "from-yellow-400 to-orange-400";
        if (rank === 2) return "from-gray-300 to-gray-400";
        if (rank === 3) return "from-orange-400 to-red-400";
        return "from-blue-400 to-cyan-400";
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center">
                            <Trophy className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Global Leaderboard</h1>
                            <p className="text-gray-600">Top ocean guardians making the biggest impact</p>
                        </div>
                    </div>
                </motion.div>

                {/* Top 3 Podium */}
                {!isLoading && leaderboard.length >= 3 && (
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        {[1, 0, 2].map((idx, position) => {
                            const user = leaderboard[idx];
                            const heights = ['h-32', 'h-40', 'h-28'];
                            return (
                                <motion.div
                                    key={user.email}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: position * 0.1 }}
                                    className={`${position === 1 ? 'order-1' : position === 0 ? 'order-2' : 'order-3'}`}
                                >
                                    <Card className={`border-none shadow-xl bg-gradient-to-br ${getRankColor(user.rank)} text-white ${heights[position]} flex flex-col justify-end`}>
                                        <CardContent className="p-4 text-center">
                                            <div className="mb-2 flex justify-center">
                                                {getRankIcon(user.rank)}
                                            </div>
                                            <p className="font-bold text-sm truncate">{user.email.split('@')[0]}</p>
                                            <p className="text-2xl font-bold">{user.totalPoints}</p>
                                            <p className="text-xs opacity-90">points</p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                )}

                {/* Full Leaderboard */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            All Rankings
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {isLoading ? (
                            <div className="p-6 space-y-4">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Skeleton key={i} className="h-16 w-full" />
                                ))}
                            </div>
                        ) : (
                            <div className="divide-y">
                                {leaderboard.map((user, index) => (
                                    <motion.div
                                        key={user.email}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`p-4 hover:bg-gray-50 transition-colors ${user.email === currentUser?.email ? 'bg-blue-50' : ''
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                                                {getRankIcon(user.rank)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-semibold text-gray-900 truncate">
                                                        {user.email.split('@')[0]}
                                                    </p>
                                                    {user.email === currentUser?.email && (
                                                        <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">You</span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-500">
                                                    {user.missionCount} missions • {user.totalWaste.toFixed(1)} kg collected
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                                    {user.totalPoints}
                                                </p>
                                                <p className="text-xs text-gray-500">points</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}