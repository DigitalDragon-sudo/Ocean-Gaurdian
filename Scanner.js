import React, { useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Upload, Loader2, Sparkles, AlertCircle, CheckCircle2, Clock, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Scanner() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [showCamera, setShowCamera] = useState(false);
    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const fileInputRef = useRef(null);

    const scanMutation = useMutation({
        mutationFn: async (file) => {
            const { file_url } = await base44.integrations.Core.UploadFile({ file });

            const analysis = await base44.integrations.Core.InvokeLLM({
                prompt: `Analyze this image carefully and identify the waste item(s) visible. Based on what you can see, provide detailed information.

WASTE TYPE: Look at the image and describe what you see. Examples: "Plastic water bottle", "Aluminum soda can", "Cigarette butt", "Plastic bag", "Food wrapper", "Glass bottle", "Styrofoam cup", "Fishing line", "Bottle cap", etc. Be specific about what's in the image.

MATERIAL: Based on what you identified, state the primary material. Examples: "PET Plastic (#1)", "HDPE Plastic (#2)", "Aluminum", "Glass", "Polystyrene foam", "Paper", "Nylon", "Polyethylene", "Mixed plastic", etc.

RECYCLABLE: Based on the material you identified:
- If it's aluminum, glass, or common plastics (#1, #2) → true
- If it's styrofoam, plastic bags, mixed materials, cigarette butts → false
Answer true or false.

ENVIRONMENTAL IMPACT: Write 2-3 sentences explaining how THIS SPECIFIC TYPE of waste harms the ocean. Examples:
- Plastic bottles break into microplastics that fish mistake for food, entering the food chain and harming marine life
- Cigarette butts contain toxic chemicals that leach into water, poisoning fish and marine organisms
- Fishing nets can entangle sea turtles, dolphins, and seals, causing injury or death
- Aluminum cans take 200-500 years to decompose and can cut marine animals

DISPOSAL GUIDANCE: Give 3-4 clear steps. Examples:
"1. Rinse the bottle to remove residue. 2. Remove the cap and label if possible. 3. Place in your blue recycling bin. 4. Check with your local recycling center for specific guidelines."

DECOMPOSITION TIME: Based on the material:
- Plastic bottles: "450-1000 years"
- Aluminum cans: "200-500 years"  
- Glass bottles: "1 million years or never"
- Styrofoam: "Never - breaks into microplastics"
- Cigarette butts: "10-12 years"
- Paper: "2-6 weeks"
- Plastic bags: "20-1000 years"

Analyze the image and fill all fields accurately. DO NOT use "unknown" - make educated assessments based on what you see.`,
                file_urls: [file_url],
                response_json_schema: {
                    type: "object",
                    properties: {
                        waste_type: { type: "string" },
                        material: { type: "string" },
                        recyclable: { type: "boolean" },
                        environmental_impact: { type: "string" },
                        disposal_guidance: { type: "string" },
                        estimated_decomposition_time: { type: "string" }
                    },
                    required: ["waste_type", "material", "recyclable", "environmental_impact", "disposal_guidance", "estimated_decomposition_time"]
                }
            });

            await base44.entities.WasteScan.create({
                photo_url: file_url,
                ai_classification: analysis,
                scan_date: new Date().toISOString().split('T')[0]
            });

            return { file_url, analysis };
        },
        onSuccess: (data) => {
            setResult(data);
        },
        onError: (error) => {
            alert("Error analyzing image. Please try again with a clearer photo of waste.");
            console.error(error);
        }
    });

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setShowCamera(true);
        } catch (err) {
            alert("Could not access camera. Please check permissions.");
        }
    };

    const capturePhoto = () => {
        if (!videoRef.current) return;

        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(videoRef.current, 0, 0);

        canvas.toBlob((blob) => {
            const file = new File([blob], `waste-scan-${Date.now()}.jpg`, { type: 'image/jpeg' });
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
            setShowCamera(false);
            stopCamera();
        }, 'image/jpeg', 0.9);
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
    };

    const handleScan = () => {
        if (selectedFile) {
            scanMutation.mutate(selectedFile);
        }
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
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">AI Waste Scanner</h1>
                            <p className="text-gray-600">Identify ocean waste and get disposal guidance</p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Upload Section */}
                    <Card className="border-none shadow-lg">
                        <CardHeader>
                            <CardTitle>Scan Waste</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileSelect}
                                className="hidden"
                            />

                            {!preview && !showCamera && (
                                <div className="space-y-3">
                                    <Button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
                                        size="lg"
                                    >
                                        <Upload className="w-5 h-5 mr-2" />
                                        Upload Photo
                                    </Button>
                                    <Button
                                        onClick={startCamera}
                                        variant="outline"
                                        className="w-full"
                                        size="lg"
                                    >
                                        <Camera className="w-5 h-5 mr-2" />
                                        Take Photo
                                    </Button>
                                </div>
                            )}

                            {showCamera && (
                                <div className="space-y-3">
                                    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                                        <video
                                            ref={videoRef}
                                            autoPlay
                                            playsInline
                                            muted
                                            className="absolute inset-0 w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button onClick={capturePhoto} className="flex-1 bg-purple-600 hover:bg-purple-700">
                                            <Camera className="w-4 h-4 mr-2" />
                                            Capture
                                        </Button>
                                        <Button onClick={() => { stopCamera(); setShowCamera(false); }} variant="outline" className="flex-1">
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {preview && !showCamera && (
                                <div className="space-y-3">
                                    <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            onClick={handleScan}
                                            disabled={scanMutation.isPending}
                                            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                                        >
                                            {scanMutation.isPending ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                    Analyzing...
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles className="w-4 h-4 mr-2" />
                                                    Analyze with AI
                                                </>
                                            )}
                                        </Button>
                                        <Button
                                            onClick={() => { setPreview(null); setSelectedFile(null); setResult(null); }}
                                            variant="outline"
                                        >
                                            Reset
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Results Section */}
                    <AnimatePresence mode="wait">
                        {result && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <Card className="border-none shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-green-700">
                                            <CheckCircle2 className="w-5 h-5" />
                                            Analysis Results
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="bg-white rounded-xl p-4 border-2 border-green-200 shadow-sm">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                                    <Sparkles className="w-4 h-4 text-green-600" />
                                                </div>
                                                <p className="text-sm text-green-700 font-semibold">Waste Type</p>
                                            </div>
                                            <p className="text-lg font-bold text-green-900 ml-10">
                                                {result.analysis.waste_type}
                                            </p>
                                        </div>

                                        <div className="bg-white rounded-xl p-4 border-2 border-green-200 shadow-sm">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                    <span className="text-lg">🔬</span>
                                                </div>
                                                <p className="text-sm text-green-700 font-semibold">Material Composition</p>
                                            </div>
                                            <p className="text-gray-900 ml-10">
                                                {result.analysis.material}
                                            </p>
                                        </div>

                                        <div className="bg-white rounded-xl p-4 border-2 border-green-200 shadow-sm">
                                            <div className="flex items-center gap-3">
                                                {result.analysis.recyclable ? (
                                                    <>
                                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-green-900">Recyclable ♻️</p>
                                                            <p className="text-sm text-green-600">Can be recycled in most programs</p>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                                            <AlertCircle className="w-6 h-6 text-orange-600" />
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-orange-900">Not Recyclable</p>
                                                            <p className="text-sm text-orange-600">Requires special disposal</p>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-xl p-4 border-2 border-amber-200 shadow-sm">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                                                    <Clock className="w-4 h-4 text-amber-600" />
                                                </div>
                                                <p className="text-sm text-amber-700 font-semibold">Ocean Decomposition Time</p>
                                            </div>
                                            <p className="text-lg font-bold text-amber-900 ml-10">
                                                {result.analysis.estimated_decomposition_time}
                                            </p>
                                            <p className="text-xs text-amber-600 ml-10 mt-1">Time to naturally break down in the ocean</p>
                                        </div>

                                        <div className="bg-white rounded-xl p-4 border-2 border-red-200 shadow-sm">
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                                                    <Leaf className="w-4 h-4 text-red-600" />
                                                </div>
                                                <p className="text-sm text-red-700 font-semibold">Environmental Impact</p>
                                            </div>
                                            <p className="text-sm text-gray-700 leading-relaxed ml-10">
                                                {result.analysis.environmental_impact}
                                            </p>
                                        </div>

                                        <Alert className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200">
                                            <div className="flex gap-3">
                                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <Sparkles className="w-5 h-5 text-blue-600" />
                                                </div>
                                                <div>
                                                    <AlertDescription className="text-sm text-blue-900">
                                                        <strong className="text-base block mb-2">How to Dispose Properly:</strong>
                                                        <p className="leading-relaxed">
                                                            {result.analysis.disposal_guidance}
                                                        </p>
                                                    </AlertDescription>
                                                </div>
                                            </div>
                                        </Alert>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}