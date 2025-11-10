export default function Loading() {
  return (
    <div className="container">
      <h1 style={{ fontSize: 24, fontWeight: 600, margin: '0 0 20px', color: '#262626' }}>Stories</h1>
      <div className="story-strip">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="story-avatar-wrapper">
            <div className="story-avatar-ring inactive">
              <div className="story-avatar-inner">
                <div 
                  className="story-avatar story-skeleton" 
                  style={{ 
                    width: '66px', 
                    height: '66px', 
                    borderRadius: '50%' 
                  }} 
                />
              </div>
            </div>
            <div 
              className="story-skeleton" 
              style={{ 
                width: '60px', 
                height: '12px', 
                marginTop: '8px', 
                borderRadius: '4px' 
              }} 
            />
          </div>
        ))}
      </div>
    </div>
  );
}