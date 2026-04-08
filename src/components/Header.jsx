import { useNavigate } from 'react-router-dom';

const Header = ({ title, showBack = false, step = null, totalSteps = null, light = false }) => {
  const navigate = useNavigate();

  return (
    <header className={`sticky top-0 z-30 ${light ? 'bg-white border-b border-gray-100' : 'bg-primary'}`}>
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-all
                ${light ? 'text-gray-700 hover:bg-gray-100' : 'text-white/80 hover:bg-white/15'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}
          <h1 className={`font-display font-bold text-lg ${light ? 'text-gray-800' : 'text-white'}`}>
            {title}
          </h1>
        </div>

        {step && totalSteps && (
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                  ${i + 1 === step
                    ? 'bg-white text-primary border-white'
                    : i + 1 < step
                      ? 'bg-primary-light text-white border-primary-light'
                      : 'bg-transparent text-white/50 border-white/30'
                  }`}
              >
                {i + 1 < step ? '✓' : i + 1}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
