const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] py-8">
      <span className="loading loading-dots loading-lg text-primary mb-4" aria-hidden="true"></span>
      <p className="text-base-content/70 text-sm">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
