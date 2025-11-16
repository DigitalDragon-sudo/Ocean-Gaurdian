import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Weight, Clock } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export default function RecentMissions({ missions, isLoading }) {
    if (isLoading) {
        return (
            <Card className="border-none shadow-lg">
                <CardHeader>
                    <CardTitle>Your Recent Cleanups</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <Skeleton key={i} className="h-24 w-full" />
                    ))}
                </CardContent>
            </Card>
        );
    }

    const recentMissions = missions.slice(0, 5);

    return (
        <Card className="border-none shadow-lg bg-white">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span className="text-xl">Your Recent Cleanups</span>
                    <Badge className="bg-blue-500">{missions.length} total</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {recentMissions.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapPin className="w-10 h-10 text-blue-500" />
                        </div>
                        <p className="text-gray-600 font-medium mb-2">No cleanups yet</p>
                        <p className="text-sm text-gray-500">Start your first mission to make an impact!</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        <AnimatePresence>
                            {recentMissions.map((mission, index) => (
                                <motion.div
                                    key={mission.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all bg-gradient-to-r from-white to-blue-50"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                                                <MapPin className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{mission.location}</h4>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {format(new Date(mission.date), "MMM d, yyyy")}
                                                </div>
                                            </div>
                                        </div>
                                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                                            +{mission.points_earned || 0} pts
                                        </Badge>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                                            <Weight className="w-4 h-4 mx-auto text-blue-500 mb-1" />
                                            <p className="text-xs text-gray-500">Weight</p>
                                            <p className="text-sm font-bold text-gray-900">{mission.waste_collected_kg} kg</p>
                                        </div>
                                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                                            <Clock className="w-4 h-4 mx-auto text-teal-500 mb-1" />
                                            <p className="text-xs text-gray-500">Duration</p>
                                            <p className="text-sm font-bold text-gray-900">{mission.duration_minutes} min</p>
                                        </div>
                                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                                            <div className="text-lg mb-1">🗑️</div>
                                            <p className="text-xs text-gray-500">Items</p>
                                            <p className="text-sm font-bold text-gray-900">
                                                {(mission.plastic_items || 0) + (mission.metal_items || 0) + (mission.glass_items || 0) + (mission.other_items || 0)}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}