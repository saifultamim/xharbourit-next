const LoadingSpinner = ({ 
  size = "w-8 h-8", 
  borderColor = "border-gray-300", 
  spinnerColor = "border-t-blue-600", 
  bgOpacity = "bg-black/50",
  borderWidth = "border-4"
}) => {
  return (
    <div className={`fixed inset-0 flex items-center justify-center ${bgOpacity} backdrop-blur-sm z-50`}>
      <div className={`${size} ${borderWidth} ${borderColor} ${spinnerColor} rounded-full animate-spin`}></div>
    </div>
  );
};

export default LoadingSpinner;
