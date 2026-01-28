"use client";

import { Star } from "lucide-react";

function UserIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    )
}

import { useState } from "react";

export default function ReviewSection() {
    const [isExpanded, setIsExpanded] = useState(false);

    const reviews = [
        { name: "主婦A", rating: 5, date: "2024/01/15", comment: "家族に大好評でした！また作ります。" },
        { name: "料理初心者", rating: 4, date: "2024/01/10", comment: "工程がわかりやすくて失敗しませんでした。" },
        { name: "グルメ好き", rating: 5, date: "2023/12/28", comment: "お店の味みたいです。ニンニクがきいてて最高！" },
        // Hidden reviews
        { name: "忙しい会社員", rating: 5, date: "2023/12/20", comment: "簡単なのに本格的。お弁当にも入れました！" },
        { name: "匿名", rating: 3, date: "2023/12/15", comment: "少し味が濃かったかも？ご飯には合います。" },
        { name: "パパ料理", rating: 4, date: "2023/12/10", comment: "子供も喜んで食べてくれました。" },
    ];

    const displayedReviews = isExpanded ? reviews : reviews.slice(0, 3);

    return (
        <div className="animate-fade-in space-y-4">
            <div className="bg-orange-50 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">4.8</div>
                <div className="flex justify-center text-orange-400 mb-1">
                    <Star fill="currentColor" size={16} />
                    <Star fill="currentColor" size={16} />
                    <Star fill="currentColor" size={16} />
                    <Star fill="currentColor" size={16} />
                    <Star fill="currentColor" size={16} />
                </div>
                <p className="text-xs text-gray-500">124件のレビュー</p>
            </div>

            {displayedReviews.map((rev, i) => (
                <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                                <UserIcon />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-800">{rev.name}</p>
                                <div className="flex text-orange-400">
                                    {[...Array(rev.rating)].map((_, k) => <Star key={k} size={10} fill="currentColor" />)}
                                </div>
                            </div>
                        </div>
                        <span className="text-[10px] text-gray-400">{rev.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{rev.comment}</p>
                </div>
            ))}

            <button
                onClick={() => {
                    setIsExpanded(!isExpanded);
                    if (!isExpanded) {
                        alert("レビューを展開しました (Reviews Expanded)");
                    }
                }}
                className="w-full py-3 text-primary font-bold text-sm border border-primary rounded-full hover:bg-orange-50 transition-colors"
            >
                {isExpanded ? "閉じる" : "もっと見る"}
            </button>
        </div>
    );
}
