import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

const badgeConfig = {
    first_cleanup: { icon: "🌊", color: "from-blue-400 to-cyan-400", name: "First Wave" },
    beach_guardian: { icon: "🏖️", color: "from-yellow-400 to-orange-400", name: "Beach Guardian" },
    eco_warrior: { icon: "⚔️", color: "from-green-400 to-emerald-400", name: "Eco Warrior" },
    ocean_hero: { icon: "🦸", color: "from-purple-400 to-pink-400", name: "Ocean Hero" },
    plastic_crusher: { icon: "♻️", color: "from-teal-400 to-cyan-400", name: "Plastic Crusher" },
    metal_collector: { icon: "🔧", color: "from-gray-400 to-slate-400", name: "Metal Collector" },
    glass_master: { icon: "💎", color: "from-blue-400 to-indigo-400", name: "Glass Master" },
    team_leader: { icon: "👥", color: "from-red-400 to-orange-400", name: "Team Leader" },
    consistency_champion: { icon: "🔥", color: "from-orange-400 to-red-400", name: "Consistency Champion" },
    impact_maker: { icon: "⭐", color: "from-yellow-400 to-amber-400", name: "Impact Maker" }
};

export default function AchievementShowcase({ achievements }) {
    return (
        <Card className="border-none shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700">
                    <Trophy className="w-5 h-5" />
                    Your Achievements
                </CardTitle>
            </CardHeader>
            <CardContent>
                {achievements.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Award className="w-8 h-8 text-purple-400" />
                        </div>
                        <p className="text-sm text-purple-600 font-medium">No badges yet</p>
                        <p className="text-xs text-purple-500 mt-1">Complete cleanups to earn achievements!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-3">
                        {achievements.slice(0, 9).map((achievement, index) => {
                            const config = badgeConfig[achievement.badge_type] || badgeConfig.first_cleanup;
                            return (
                                <motion.div
                                    key={achievement.id}
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: index * 0.05, type: "spring" }}
                                    className="relative group"
                                >
                                    <div className={`bg-gradient-to-br ${config.color} rounded-2xl p-3 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer`}>
                                        <div className="text-3xl text-center">{config.icon}</div>
                                    </div>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                        {config.name}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}