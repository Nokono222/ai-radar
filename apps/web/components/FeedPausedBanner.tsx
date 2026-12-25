// ニュース取り込みの一時停止中に表示するお知らせ（Issue #91）
// 取り込みを再開したら、このコンポーネントと layout.tsx の呼び出しを削除する
export function FeedPausedBanner() {
  return (
    <div role="status" className="border-b border-amber-200 bg-amber-50">
      <p className="max-w-3xl mx-auto px-4 py-2 text-xs text-amber-800 leading-relaxed">
        現在、ニュースの自動収集を一時停止しています。表示中の記事・要約は停止前のものです。
      </p>
    </div>
  )
}
