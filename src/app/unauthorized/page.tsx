export default function UnauthorizedPage() {
  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-zinc-50">
      <div className="max-w-md w-full space-y-8 text-center bg-white p-10 rounded-2xl shadow-xl border border-zinc-100">
        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-100 mb-6">
          <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
             <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-zinc-900 tracking-tight">Access Denied</h2>
        <p className="mt-2 text-sm text-zinc-500">
          You do not have the required permissions to view this secure area. If you believe this is an error, please contact your account administrator.
        </p>
        <div className="mt-8 flex flex-col space-y-4">
          <a href="/login" className="w-full flex justify-center py-2.5 px-4 rounded-md shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition">
            Sign in with a different account
          </a>
          <a href="/" className="w-full flex justify-center py-2.5 px-4 rounded-md text-sm font-semibold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 transition">
            Return to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
