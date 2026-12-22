export default function CheckoutLoading() {
  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto">
        <div className="h-9 w-48 bg-stone-200 rounded-lg mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <div className="h-6 w-52 bg-stone-200 rounded" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="h-11 bg-stone-200 rounded-xl" />
                <div className="h-11 bg-stone-200 rounded-xl" />
              </div>
              <div className="h-11 bg-stone-200 rounded-xl" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-11 bg-stone-200 rounded-xl" />
                <div className="h-11 bg-stone-200 rounded-xl" />
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <div className="h-6 w-44 bg-stone-200 rounded" />
              <div className="h-16 bg-stone-200 rounded-xl" />
              <div className="h-16 bg-stone-200 rounded-xl" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <div className="h-6 w-44 bg-stone-200 rounded" />
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <div className="w-14 h-14 bg-stone-200 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-stone-200 rounded" />
                    <div className="h-3 w-1/4 bg-stone-200 rounded" />
                  </div>
                  <div className="h-4 w-16 bg-stone-200 rounded" />
                </div>
              ))}
              <div className="border-t border-stone-100 pt-4 space-y-2">
                <div className="flex justify-between">
                  <div className="h-4 w-24 bg-stone-200 rounded" />
                  <div className="h-4 w-16 bg-stone-200 rounded" />
                </div>
                <div className="flex justify-between">
                  <div className="h-5 w-28 bg-stone-200 rounded" />
                  <div className="h-6 w-24 bg-stone-200 rounded" />
                </div>
              </div>
              <div className="h-12 w-full bg-stone-200 rounded-xl mt-2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
