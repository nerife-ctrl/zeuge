export default function CheckoutSuccessLoading() {
  return (
    <div className="min-h-screen bg-stone-50 py-14 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 space-y-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-stone-200" />
          <div className="h-8 w-64 bg-stone-200 rounded-lg" />
          <div className="h-4 w-80 bg-stone-200 rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="h-20 bg-stone-100 rounded-2xl" />
          <div className="h-20 bg-stone-100 rounded-2xl" />
          <div className="h-20 bg-stone-100 rounded-2xl" />
        </div>
        <div className="space-y-3 pt-4 border-t border-stone-100">
          <div className="h-5 w-40 bg-stone-200 rounded" />
          <div className="h-14 bg-stone-100 rounded-xl" />
          <div className="h-14 bg-stone-100 rounded-xl" />
        </div>
        <div className="flex justify-center gap-4 pt-4">
          <div className="h-12 w-44 bg-stone-200 rounded-xl" />
          <div className="h-12 w-44 bg-stone-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
