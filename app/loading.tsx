export default function Loading() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-sm mx-auto p-4">
        <div className="h-8 bg-muted rounded-lg w-3/4 mx-auto"></div>
        <div className="space-y-3">
          <div className="h-32 bg-muted rounded-xl"></div>
          <div className="h-24 bg-muted rounded-xl"></div>
          <div className="h-16 bg-muted rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}
