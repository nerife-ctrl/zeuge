export default function CartLoading() {
  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto">
        <div className="h-9 w-56 bg-stone-200 rounded-lg mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-stone-200 p-5 flex gap-4">
                <div className="w-24 h-24 rounded-xl bg-stone-200 shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 w-3/4 bg-stone-200 rounded" />
                  <div className="h-4 w-1/3 bg-stone-200 rounded" />
                  <div className="flex justify-between pt-2">
                    <div className="h-8 w-24 bg-stone-200 rounded-lg" />
                    <div className="h-6 w-20 bg-stone-200 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-stone-200 p-6 h-fit space-y-4">
            <div className="h-6 w-40 bg-stone-200 rounded" />
            <div className="space-y-3 pt-2">
              <div className="flex justify-between">
                <div className="h-4 w-24 bg-stone-200 rounded" />
                <div className="h-4 w-16 bg-stone-200 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 w-28 bg-stone-200 rounded" />
                <div className="h-4 w-16 bg-stone-200 rounded" />
              </div>
              <div className="border-t border-stone-100 pt-4 flex justify-between">
                <div className="h-5 w-24 bg-stone-200 rounded" />
                <div className="h-6 w-24 bg-stone-200 rounded" />
              </div>
            </div>
            <div className="h-12 w-full bg-stone-200 rounded-xl mt-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
