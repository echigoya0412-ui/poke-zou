"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Camera, X, Loader2, Plus, Check, Scan, Save, PenTool, Trash2, Image as ImageIcon } from "lucide-react";
import { identifyIngredients } from "@/lib/gemini";
import { addIngredient } from "@/lib/firestore-actions";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { usePremium } from "@/context/PremiumContext";
import PremiumModal from "@/components/premium/PremiumModal";
import { useAuth } from "@/hooks/useAuth";

interface Ingredient {
    name: string;
    quantity: string;
    category: string;
}

export default function ScanPage() {
    const { user, loading: authLoading, error: authError } = useAuth();
    const { checkLimit, incrementScanCount } = usePremium();
    const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

    // Multi-image state
    const [selectedImages, setSelectedImages] = useState<string[]>([]);

    const [isManualInput, setIsManualInput] = useState(false);
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Camera state
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    // Manual Input Form State
    const [manualForm, setManualForm] = useState<Ingredient>({
        name: "",
        quantity: "",
        category: "その他"
    });

    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    // Cleanup camera functionality
    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        setIsCameraOpen(false);
    }, []);

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, [stopCamera]);

    const startCamera = async () => {
        try {
            setIsCameraOpen(true);
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" }
            });
            streamRef.current = stream;
            // Short delay to ensure video element is mounted
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            }, 100);
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("カメラにアクセスできませんでした。設定でカメラの権限を許可してください。");
            setIsCameraOpen(false);
        }
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;

            // Set canvas dimensions to match video
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const context = canvas.getContext("2d");
            if (context) {
                // Draw current video frame
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                // Convert to base64
                const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
                setSelectedImages(prev => [...prev, dataUrl]);
                setIngredients([]); // Reset previous analysis if adding new photos
            }
        }
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            // Process all selected files
            Array.from(files).forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    if (reader.result) {
                        setSelectedImages(prev => [...prev, reader.result as string]);
                    }
                };
                reader.readAsDataURL(file);
            });
            setIngredients([]); // Clear previous results
        }
        // Reset input so same files can be selected again if needed
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleRemoveImage = (index: number) => {
        setSelectedImages(prev => prev.filter((_, i) => i !== index));
        if (selectedImages.length <= 1) {
            setIngredients([]); // Clear analysis if all images gone or only 1 left (maybe unnecessary but safe)
        }
    };

    const handleAnalyze = async () => {
        if (selectedImages.length === 0) return;

        // Premium Check
        if (!checkLimit('scan', 3)) {
            setIsPremiumModalOpen(true);
            return;
        }

        setIsAnalyzing(true);
        try {
            // Updated to pass array
            const results = await identifyIngredients(selectedImages);
            setIngredients(results);
            incrementScanCount();
        } catch (error) {
            console.error("Analysis failed", error);
            alert("画像の解析に失敗しました。もう一度お試しください。");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleClear = () => {
        setSelectedImages([]);
        setIsManualInput(false);
        setIngredients([]);
        setManualForm({ name: "", quantity: "", category: "その他" });
        stopCamera();
    };

    const handleManualAdd = () => {
        if (!manualForm.name) return;
        setIngredients([...ingredients, { ...manualForm }]);
        setManualForm({ name: "", quantity: "", category: "その他" });
    };

    // 1. Camera View
    if (isCameraOpen) {
        return (
            <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-between safe-area-padding">
                <canvas ref={canvasRef} className="hidden" />

                {/* Header */}
                <div className="w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent z-10 absolute top-0">
                    <button onClick={stopCamera} className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md">
                        <X size={24} />
                    </button>
                    <span className="text-white font-bold tracking-wider">撮影中</span>
                    <div className="w-10"></div>
                </div>

                {/* Video Feed */}
                <div className="relative w-full h-full flex items-center justify-center bg-black">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Controls */}
                <div className="w-full bg-black/80 backdrop-blur-sm p-6 pb-12 z-10 absolute bottom-0">
                    <div className="flex items-center justify-between max-w-md mx-auto">
                        {/* Thumbnail of last taken photo */}
                        <div className="w-12 h-12 relative">
                            {selectedImages.length > 0 ? (
                                <div onClick={stopCamera} className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white cursor-pointer relative">
                                    <img src={selectedImages[selectedImages.length - 1]} alt="Last captured" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">{selectedImages.length}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-12 h-12"></div>
                            )}
                        </div>

                        {/* Shutter Button */}
                        <button
                            onClick={capturePhoto}
                            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
                        >
                            <div className="w-16 h-16 rounded-full bg-white"></div>
                        </button>

                        {/* Done Button */}
                        <button onClick={stopCamera} className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold">
                            完了
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // 2. Manual Input View (unchanged logic, just kept in structure)
    if (isManualInput) {
        return (
            <div className="flex flex-col h-full min-h-screen relative bg-white text-gray-900">
                <header className="p-4 flex items-center justify-between shadow-sm sticky top-0 bg-white z-10">
                    <button onClick={handleClear} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        <X size={20} />
                    </button>
                    <span className="font-bold">手入力で追加</span>
                    <div className="w-10"></div>
                </header>

                <main className="flex-1 p-6 flex flex-col overflow-y-auto pb-32">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
                        <h3 className="font-bold text-gray-700 mb-4">新しい食材</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 block mb-1">食材名 <span className="text-red-400">*</span></label>
                                <input
                                    type="text"
                                    value={manualForm.name}
                                    onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                                    placeholder="例: トマト"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 block mb-1">数量</label>
                                    <input
                                        type="text"
                                        value={manualForm.quantity}
                                        onChange={(e) => setManualForm({ ...manualForm, quantity: e.target.value })}
                                        placeholder="例: 3個"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-400 block mb-1">カテゴリー</label>
                                    <select
                                        value={manualForm.category}
                                        onChange={(e) => setManualForm({ ...manualForm, category: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                                    >
                                        <option value="野菜">野菜</option>
                                        <option value="肉">肉</option>
                                        <option value="魚">魚</option>
                                        <option value="乳製品・卵">乳製品・卵</option>
                                        <option value="調味料">調味料</option>
                                        <option value="飲料">飲料</option>
                                        <option value="加工食品">加工食品</option>
                                        <option value="その他">その他</option>
                                    </select>
                                </div>
                            </div>
                            <button
                                onClick={handleManualAdd}
                                disabled={!manualForm.name}
                                className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                            >
                                <Plus size={18} />
                                <span>リストに追加</span>
                            </button>
                        </div>
                    </div>

                    {ingredients.length > 0 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-500">
                            {/* Ingredient List Component (Shared or Inline) */}
                            <div className="flex items-center justify-between px-1">
                                <h2 className="text-xl font-bold">追加リスト</h2>
                                <span className="text-primary text-sm font-bold">{ingredients.length} 件</span>
                            </div>
                            <div className="grid gap-3">
                                {ingredients.map((item, idx) => (
                                    <div key={idx} className="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-100 card-shadow shadow-sm group">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-xl">
                                                🥗
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800">{item.name}</h3>
                                                <p className="text-xs text-gray-500">{item.category} • {item.quantity}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setIngredients(ingredients.filter((_, i) => i !== idx))}
                                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={async () => {
                                    if (!user) {
                                        if (authError) {
                                            alert(`認証エラーが発生しました: ${authError.message}`);
                                        } else {
                                            alert("ログイン情報を確認中です。1秒待って再度押してください。");
                                        }
                                        return;
                                    }
                                    setIsSaving(true);
                                    try {
                                        await Promise.all(ingredients.map(item => addIngredient(item.name, item.quantity, item.category, user.uid)));
                                        router.push("/");
                                    } catch (e: any) {
                                        console.error(e);
                                        alert(`保存に失敗しました: ${e.message}`);
                                    } finally {
                                        setIsSaving(false);
                                    }
                                }}
                                disabled={isSaving}
                                className="w-full py-4 mt-4 bg-primary text-white hover:bg-orange-600 rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-orange-200"
                            >
                                {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                <span>{isSaving ? "保存中..." : "冷蔵庫に追加"}</span>
                            </button>
                        </div>
                    )}
                </main>
            </div>
        );
    }

    // 3. Analysis / Preview View (Handles both initial and selected states)
    if (selectedImages.length > 0) {
        return (
            <div className="flex flex-col h-full min-h-screen relative bg-white text-gray-900">
                <header className="p-4 flex items-center justify-between shadow-sm sticky top-0 bg-white z-10">
                    <button onClick={handleClear} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        <X size={20} />
                    </button>
                    <span className="font-bold">分析プレビュー</span>
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 text-primary font-bold text-sm">
                        追加
                    </button>
                </header>

                <main className="flex-1 p-6 flex flex-col items-center overflow-y-auto pb-32">

                    {/* Image Grid / Carousel */}
                    <div className="w-full mb-6 py-2 px-1">
                        <div className="flex space-x-3 overflow-x-auto pb-4 snap-x">
                            {selectedImages.map((img, idx) => (
                                <div key={idx} className="relative flex-shrink-0 w-64 h-64 snap-center rounded-2xl overflow-hidden border border-gray-100 shadow-md">
                                    <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                    <button
                                        onClick={() => handleRemoveImage(idx)}
                                        className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            {/* Add More Button Card */}
                            <button
                                onClick={startCamera}
                                className="flex-shrink-0 w-24 h-64 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-primary/50 hover:text-primary transition-all snap-center"
                            >
                                <Camera size={24} className="mb-2" />
                                <span className="text-xs font-bold">撮影</span>
                            </button>
                        </div>
                        <p className="text-center text-xs text-gray-400 mt-2">{selectedImages.length}枚の画像を選択中</p>
                    </div>

                    {!isAnalyzing && ingredients.length === 0 && (
                        <div className="w-full space-y-3">
                            <button
                                onClick={handleAnalyze}
                                className="w-full py-4 text-white font-bold rounded-2xl bg-primary shadow-lg shadow-orange-200 active:scale-[0.98] transition-transform flex items-center justify-center space-x-2"
                            >
                                <Scan size={20} />
                                <span>{selectedImages.length}枚をまとめて解析</span>
                            </button>
                        </div>
                    )}

                    {isAnalyzing && (
                        <div className="flex flex-col items-center justify-center py-10 space-y-4">
                            <Loader2 className="w-10 h-10 text-primary animate-spin" />
                            <p className="text-sm font-medium text-gray-500 animate-pulse">
                                {selectedImages.length}枚の画像を解析中...
                            </p>
                            <p className="text-xs text-gray-400">Gemini Vision AI</p>
                        </div>
                    )}

                    {ingredients.length > 0 && (
                        <div className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-500">
                            <div className="flex items-center justify-between px-1">
                                <h2 className="text-xl font-bold">検出結果</h2>
                                <span className="text-primary text-sm font-bold">{ingredients.length} 件</span>
                            </div>

                            <div className="grid gap-3">
                                {ingredients.map((item, idx) => (
                                    <div key={idx} className="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-100 card-shadow shadow-sm">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-xl">
                                                🥗
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800">{item.name}</h3>
                                                <p className="text-xs text-gray-500">{item.category} • {item.quantity}</p>
                                            </div>
                                        </div>
                                        <Check size={18} className="text-primary" />
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={async () => {
                                    if (!user) {
                                        if (authError) {
                                            alert(`認証エラーが発生しました: ${authError.message}`);
                                        } else {
                                            alert("ログイン情報を確認中です。1秒待って再度押してください。");
                                        }
                                        return;
                                    }
                                    setIsSaving(true);
                                    try {
                                        await Promise.all(ingredients.map(item => addIngredient(item.name, item.quantity, item.category, user.uid)));
                                        router.push("/");
                                    } catch (e: any) {
                                        console.error(e);
                                        alert(`保存に失敗しました: ${e.message}`);
                                    } finally {
                                        setIsSaving(false);
                                    }
                                }}
                                disabled={isSaving}
                                className="w-full py-4 mt-4 bg-primary text-white hover:bg-orange-600 rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-orange-200"
                            >
                                {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                <span>{isSaving ? "保存中..." : "冷蔵庫に追加"}</span>
                            </button>
                        </div>
                    )}
                </main>
                <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
                {/* Hidden Input for adding more files */}
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageSelect}
                    multiple // Allow multiple
                />
            </div>
        );
    }

    // 4. Initial Selection View
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50/90 backdrop-blur-sm p-4">
            <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-100 shadow-2xl relative">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold text-gray-800">スキャン方法を選択</h2>
                    <Link href="/">
                        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
                            <X size={24} />
                        </button>
                    </Link>
                </div>

                <div className="space-y-4">
                    {/* Camera Button */}
                    <button
                        onClick={startCamera}
                        className="w-full py-6 rounded-xl border border-primary/20 bg-orange-50 hover:bg-orange-100 transition-colors flex flex-row items-center px-6 gap-4 group"
                    >
                        <div className="bg-primary/10 p-3 rounded-full">
                            <Camera size={28} className="text-primary group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-lg font-bold text-gray-800">カメラで撮影</span>
                            <span className="text-xs text-gray-500">連続撮影が可能</span>
                        </div>
                        <span className="ml-auto text-xs font-bold bg-primary text-white px-2 py-1 rounded-full">New</span>
                    </button>

                    {/* Image Upload Button */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-6 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors flex flex-row items-center px-6 gap-4 group shadow-sm"
                    >
                        <div className="bg-gray-100 p-3 rounded-full">
                            <ImageIcon size={28} className="text-gray-600 group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-lg font-bold text-gray-800">画像を選択</span>
                            <span className="text-xs text-gray-500">ライブラリから複数選択</span>
                        </div>
                    </button>

                    {/* Manual Input Button */}
                    <button
                        onClick={() => setIsManualInput(true)}
                        className="w-full py-6 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors flex flex-row items-center px-6 gap-4 group shadow-sm"
                    >
                        <div className="bg-gray-100 p-3 rounded-full">
                            <PenTool size={28} className="text-gray-600 group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-lg font-bold text-gray-800">手入力</span>
                            <span className="text-xs text-gray-500">直接入力して追加</span>
                        </div>
                    </button>
                </div>

                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageSelect}
                    multiple
                />
            </div>
            <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
        </div>
    );
}
