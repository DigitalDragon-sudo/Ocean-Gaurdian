import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Recycle, Trash2, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsGrid({ missions, userMissions, totalItems }) {
    const plasticItems = userMissions.reduce((sum, m) => sum + (m.plastic_items || 0), 0);
    const metalItems = userMissions.reduce((sum, m) => sum + (m.metal_items || 0), 0);
    const glassItems = userMissions.reduce((sum, m) => sum + (m.glass_items || 0), 0);

    const stats = [
        {
            label: "Items Collected",
            value: totalItems,
            icon: Trash2,
            color: "from-orange-500 to-red-500",
            bgColor: "from-orange-50 to-red-50"
        },
        {
            label: "Plastic Recycled",
            value: plasticItems,
            icon: Recycle,
            color: "from-green-500 to-emerald-500",
            bgColor: "from-green-50 to-emerald-50"
        },
        {
            label: "Metal Collected",
            value: metalItems,
            icon: Award,
            color: "from-gray-500 to-slate-600",
            bgColor: "from-gray-50 to-slate-50"
        },
        {
            label: "Glass Collected",
            value: glassItems,
            icon: TrendingUp,
            color: "from-blue-500 to-indigo-500",
            bgColor: "from-blue-50 to-indigo-50"
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Card className={`border-none shadow-lg bg-gradient-to-br ${stat.bgColor} overflow-hidden relative`}>
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-8 -mt-8`}></div>
                        <CardContent className="p-6 relative">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent">
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                                    <stat.icon className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}