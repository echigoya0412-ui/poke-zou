"use client";

import { ChevronLeft, FileText, Shield } from "lucide-react";
import Link from "next/link";

export default function LegalPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans">
            <header className="sticky top-0 z-40 bg-white px-6 py-4 shadow-sm flex items-center gap-4">
                <Link href="/menu" className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold text-gray-900">利用規約・プライバシーポリシー</h1>
            </header>

            <main className="p-4 space-y-6">
                {/* Terms of Service */}
                <section>
                    <h2 className="text-sm font-bold text-gray-500 mb-3 px-1 flex items-center gap-2">
                        <FileText size={16} />
                        利用規約
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-64 overflow-y-auto">
                        <div className="prose prose-sm prose-gray max-w-none">
                            <h3 className="text-sm font-bold">第1条（はじめに）</h3>
                            <p className="text-xs text-gray-600 leading-relaxed mb-4">
                                この利用規約は、ポケ蔵（以下「本アプリ」）の利用条件を定めるものです。ユーザーの皆様には、本規約に従って本アプリをご利用いただきます。
                            </p>

                            <h3 className="text-sm font-bold">第2条（禁止事項）</h3>
                            <p className="text-xs text-gray-600 leading-relaxed mb-4">
                                ユーザーは、本アプリの利用にあたり、以下の行為をしてはなりません。<br />
                                1. 法令または公序良俗に違反する行為<br />
                                2. 本アプリの運営を妨害するおそれのある行為<br />
                                3. 他のユーザーに関する個人情報等を収集または蓄積する行為
                            </p>

                            <p className="text-xs text-gray-400 mt-4">
                                （以下、省略... 本番環境では正式な規約を掲載します）
                            </p>
                        </div>
                    </div>
                </section>

                {/* Privacy Policy */}
                <section>
                    <h2 className="text-sm font-bold text-gray-500 mb-3 px-1 flex items-center gap-2">
                        <Shield size={16} />
                        プライバシーポリシー
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-64 overflow-y-auto">
                        <div className="prose prose-sm prose-gray max-w-none">
                            <h3 className="text-sm font-bold">1. 個人情報の収集</h3>
                            <p className="text-xs text-gray-600 leading-relaxed mb-4">
                                当社は、ユーザーが利用登録をする際に氏名、生年月日、住所、電話番号、メールアドレスなどの個人情報をお尋ねすることがあります。
                            </p>

                            <h3 className="text-sm font-bold">2. 利用目的</h3>
                            <p className="text-xs text-gray-600 leading-relaxed mb-4">
                                当社が個人情報を収集・利用する目的は、以下のとおりです。<br />
                                ・本サービスの提供・運営のため<br />
                                ・ユーザーからのお問い合わせに回答するため
                            </p>

                            <p className="text-xs text-gray-400 mt-4">
                                （以下、省略... 本番環境では正式なポリシーを掲載します）
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
