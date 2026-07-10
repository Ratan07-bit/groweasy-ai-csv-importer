interface LoadingSpinnerProps {
  text?: string;
}

export default function LoadingSpinner({
  text = "AI is processing your CSV...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border bg-slate-50 p-8 shadow-sm">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>

      <div className="text-center">
        <h3 className="font-semibold text-slate-800">
          {text}
        </h3>

        <p className="text-sm text-slate-500">
          Please wait while AI extracts CRM records...
        </p>
      </div>
    </div>
  );
}