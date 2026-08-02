/**
 * LoadingSpinner — Animated loading indicator
 */
const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-[3px]',
    lg: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 animate-fade-in">
      <div
        className={`${sizes[size]} rounded-full border-slate-700 border-t-primary-500 animate-spin`}
      />
      {text && (
        <p className="text-slate-400 text-sm font-medium animate-pulse">{text}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
