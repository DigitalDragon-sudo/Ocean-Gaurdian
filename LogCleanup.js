import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, MapPin, Calendar, Weight, Clock, Users, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LogCleanup() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        location: "",
        date: new Date().toISOString().split('T')[0],
        duration_minutes: "",
        waste_collected_kg: "",
        plastic_items: "",
        metal_items: "",
        glass_items: "",
        other_items: "",
        participants: "1",
        notes: ""
    });

    const createMission = useMutation({
        mutationFn: async (data) => {
            const points = Math.floor(
                (parseFloat(data.waste_collected_kg) * 10) +
                (parseInt(data.plastic_items || 0) * 5) +
                (parseInt(data.metal_items || 0) * 3) +
                (parseInt(data.glass_items || 0) * 3) +
                (parseInt(data.participants) * 20)
            );

            const missionData = {
                ...data,
                waste_collected_kg: parseFloat(data.waste_collected_kg),
                duration_minutes: parseInt(data.duration_minutes),
                plastic_items: parseInt(data.plastic_items || 0),
                metal_items: parseInt(data.metal_items || 0),
                glass_items: parseInt(data.glass_items || 0),
                other_items: parseInt(data.other_items || 0),
                participants: parseInt(data.participants),
                points_earned: points
            };

            await base44.entities.CleanupMission.create(missionData);

            // Check for achievements
            const missions = await base44.entities.CleanupMission.list();
            const currentUser = await base44.auth.me();
            const userMissions = missions.filter(m => m.created_by === currentUser.email);

            if (userMissions.length === 1) {
                await base44.entities.Achievement.create({
                    badge_type: "first_cleanup",
                    earned_date: new Date().toISOString().split('T')[0]
                });
            }

            if (parseInt(data.plastic_items || 0) >= 50) {
                await base44.entities.Achievement.create({
                    badge_type: "plastic_crusher",
                    earned_date: new Date().toISOString().split('T')[0]
                });
            }

            return missionData;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['missions']);
            queryClient.invalidateQueries(['achievements']);
            navigate(createPageUrl("Dashboard"));
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        createMission.mutate(formData);
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Log Cleanup Mission</h1>
                            <p className="text-gray-600">Record your ocean cleanup activity and earn points</p>
                        </div>
                    </div>
                </motion.div>

                <Card className="border-none shadow-xl">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                        <CardTitle>Mission Details</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="location" className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-blue-500" />
                                        Location *
                                    </Label>
                                    <Input
                                        id="location"
                                        required
                                        value={formData.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        placeholder="e.g., Santa Monica Beach"
                                        className="border-gray-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="date" className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-blue-500" />
                                        Date *
                                    </Label>
                                    <Input
                                        id="date"
                                        type="date"
                                        required
                                        value={formData.date}
                                        onChange={(e) => handleChange('date', e.target.value)}
                                        className="border-gray-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="waste_collected_kg" className="flex items-center gap-2">
                                        <Weight className="w-4 h-4 text-green-500" />
                                        Waste Collected (kg) *
                                    </Label>
                                    <Input
                                        id="waste_collected_kg"
                                        type="number"
                                        step="0.1"
                                        required
                                        value={formData.waste_collected_kg}
                                        onChange={(e) => handleChange('waste_collected_kg', e.target.value)}
                                        placeholder="0.0"
                                        className="border-gray-300"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="duration_minutes" className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-purple-500" />
                                        Duration (minutes) *
                                    </Label>
                                    <Input
                                        id="duration_minutes"
                                        type="number"
                                        required
                                        value={formData.duration_minutes}
                                        onChange={(e) => handleChange('duration_minutes', e.target.value)}
                                        placeholder="60"
                                        className="border-gray-300"
                                    />
                                </div>
                            </div>

                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold mb-4 text-gray-900">Items Collected</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="plastic_items" className="text-sm">
                                            ♻️ Plastic
                                        </Label>
                                        <Input
                                            id="plastic_items"
                                            type="number"
                                            value={formData.plastic_items}
                                            onChange={(e) => handleChange('plastic_items', e.target.value)}
                                            placeholder="0"
                                            className="border-gray-300"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="metal_items" className="text-sm">
                                            🔧 Metal
                                        </Label>
                                        <Input
                                            id="metal_items"
                                            type="number"
                                            value={formData.metal_items}
                                            onChange={(e) => handleChange('metal_items', e.target.value)}
                                            placeholder="0"
                                            className="border-gray-300"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="glass_items" className="text-sm">
                                            💎 Glass
                                        </Label>
                                        <Input
                                            id="glass_items"
                                            type="number"
                                            value={formData.glass_items}
                                            onChange={(e) => handleChange('glass_items', e.target.value)}
                                            placeholder="0"
                                            className="border-gray-300"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="other_items" className="text-sm">
                                            🗑️ Other
                                        </Label>
                                        <Input
                                            id="other_items"
                                            type="number"
                                            value={formData.other_items}
                                            onChange={(e) => handleChange('other_items', e.target.value)}
                                            placeholder="0"
                                            className="border-gray-300"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="participants" className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-orange-500" />
                                    Number of Participants
                                </Label>
                                <Input
                                    id="participants"
                                    type="number"
                                    value={formData.participants}
                                    onChange={(e) => handleChange('participants', e.target.value)}
                                    placeholder="1"
                                    className="border-gray-300"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="notes">Additional Notes</Label>
                                <Textarea
                                    id="notes"
                                    value={formData.notes}
                                    onChange={(e) => handleChange('notes', e.target.value)}
                                    placeholder="Share any additional details about your cleanup mission..."
                                    rows={4}
                                    className="border-gray-300"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate(createPageUrl("Dashboard"))}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={createMission.isPending}
                                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                                >
                                    {createMission.isPending ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-4 h-4 mr-2" />
                                            Log Mission
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}