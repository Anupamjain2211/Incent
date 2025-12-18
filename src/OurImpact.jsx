import React, { useState, useEffect } from 'react';

const AnimatedCounter = ({ target, suffix = '', duration = 2000, isDecimal = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const startValue = 0;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = easeOutQuart * target;
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration]);

  if (isDecimal) {
    return <>{count.toFixed(1)}{suffix}</>;
  }

  return <>{Math.floor(count)}{suffix}</>;
};

const OurImpact = () => {
  return (
    <>
      <div className="stats-section">
        <div style={{ textAlign: 'center' }}>
            <div className="section-badge">Our Impact</div>
        </div>
        
        <h2 className="section-title">
            <span className="white-text">Numbers That</span>
            <span className="gradient-text">Speak Volumes</span>
        </h2>
        
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-number">
                    <AnimatedCounter target={10} suffix="M+" duration={2500} />
                </div>
                <div className="stat-title">Active Users</div>
                <div className="stat-description">People trust Insent daily</div>
            </div>
            
            <div className="stat-card">
                <div className="stat-number">
                    <AnimatedCounter target={500} suffix="M+" duration={2500} />
                </div>
                <div className="stat-title">Messages Sent</div>
                <div className="stat-description">Every single day</div>
            </div>
            
            <div className="stat-card">
                <div className="stat-number">
                    <AnimatedCounter target={99.9} suffix="%" duration={2500} isDecimal={true} />
                </div>
                <div className="stat-title">Uptime</div>
                <div className="stat-description">Reliability you can count on</div>
            </div>
            
            <div className="stat-card">
                <div className="stat-number">
                    <AnimatedCounter target={4.9} suffix="/5" duration={2500} isDecimal={true} />
                </div>
                <div className="stat-title">User Rating</div>
                <div className="stat-description">Across all platforms</div>
            </div>
        </div>
    </div>
    </>
  )
}

export default OurImpact;