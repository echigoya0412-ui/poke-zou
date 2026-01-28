"use client";

import { ChevronLeft, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

interface RecipeSlideshowProps {
    title: string;
    videoThumb: string;
    slides: string[];
}

export default function RecipeSlideshow({ title, videoThumb, slides }: RecipeSlideshowProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 2500);

        return () => clearInterval(interval);
    }, [isPlaying, slides.length]);

    return (
        <div className="relative top-0 z-50 bg-black aspect-video w-full group">
            <div className="absolute top-4 left-4 z-20">
                <Link href="/" className="bg-black/50 p-2 rounded-full text-white backdrop-blur-sm">
                    <ChevronLeft size={24} />
                </Link>
            </div>

            {!isPlaying ? (
                <>
                    <Image src={videoThumb} alt={title} fill className="object-cover opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                        <button
                            onClick={() => setIsPlaying(true)}
                            className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        >
                            <Play fill="white" className="text-white ml-1" size={32} />
                        </button>
                    </div>
                    {/* Duration badge removed */}
                </>
            ) : (
                <div className="absolute inset-0 bg-black">
                    <Image
                        src={slides[currentSlide]}
                        alt="Slideshow"
                        fill
                        className="object-cover animate-fade-in transition-opacity duration-1000"
                        key={currentSlide}
                    />

                    {/* Controls Simulation */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                        <div className="flex items-center gap-4 text-white">
                            <button onClick={() => setIsPlaying(false)}>
                                <span className="font-bold text-xs">停止</span>
                            </button>
                            <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                                />
                            </div>
                            {/* Timer removed */}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
