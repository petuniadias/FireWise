function ProgressBar({ title = "Fire Risk", value = 0 }) {
  const percentage = Math.min(100, Math.max(0, (value / 100) * 100));

  return (
    <div>
      <p>{title}</p>
      <div className="flex items-center gap-3">
        <div className="w-full h-2.5 bg-gray-200">
          <div 
            className="h-full bg-primary"
            style={{width: `${percentage}%`}}
          >

          </div>
        </div>
        <div>{percentage}%</div>
      </div>

    </div>

  );
}

export default ProgressBar;