"use client";

import { ChevronLeft, Mail, MessageCircle, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function HelpPage() {
    const faqs = [
        {
            question: "レシピの保存方法は？",
            answer: "レシピ詳細画面の「お気に入り」ボタン（ハートマーク）をタップすることで保存できます。"
        },
        {
            question: "プレミアム会員の特典は？",
            answer: "AIによる高度なレシピ提案、広告非表示、限定レシピの閲覧など、より快適にアプリをご利用いただけます。"
        },
        {
            question: "退会方法は？",
            answer: "メニュー > プロフィール設定 > アカウント削除 から手続きを行えます。"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm flex items-center gap-4">
                <Link href="/menu" className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold text-gray-900">ヘルプ・お問い合わせ</h1>
            </header>

            <main className="p-4 space-y-6">
                {/* FAQ Section */}
                <section>
                    <h2 className="text-sm font-bold text-gray-500 mb-3 px-1 flex items-center gap-2">
                        <HelpCircle size={16} />
                        よくある質問
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        {faqs.map((faq, index) => (
                            <div key={index} className="p-4 border-b border-gray-50 last:border-none">
                                <h3 className="text-sm font-bold text-gray-800 mb-2">{faq.question}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section>
                    <h2 className="text-sm font-bold text-gray-500 mb-3 px-1 flex items-center gap-2">
                        <MessageCircle size={16} />
                        お問い合わせ
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-6 text-center">
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            ご不明な点や不具合のご報告は、<br />
                            以下のメールアドレスまでご連絡ください。
                        </p>

                        <a
                            href="mailto:support@poke-zou.com"
                            className="inline-flex items-center justify-center gap-2 bg-orange-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-orange-600 transition-colors w-full"
                        >
                            <Mail size={18} />
                            お問い合わせメールを送る
                        </a>

                        <p className="text-xs text-gray-400 mt-4">
                            ※土日祝日を挟む場合、返信にお時間をいただくことがございます。
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
