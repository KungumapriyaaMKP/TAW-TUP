import { useState, useRef } from 'react';
import { Award, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import results2026 from '../assets/results/2026.jpg';
import results2026New from '../assets/results/2026 new.png';
import results2024 from '../assets/results/2024.jpg';
import results2023 from '../assets/results/2023.jpeg';

const Results = () => {
  const [activeYearIndex, setActiveYearIndex] = useState(0);

  const resultsData = [
    {
      year: "2026",
      badge: "⭐ OUR PROUD NEET ACHIEVERS",
      themeColor: "#d4af37",
      accentColor: "rgba(212, 175, 55, 0.06)",
      topper: {
        name: "",
        score: "",
        rank: "",
        college: "",
        image: results2026,
        extraImages: [results2026New],
        quote: ""
      },
      achievers: []
    },
    {
      year: "2024",
      badge: "⭐ RECORD-BREAKING SEATS",
      themeColor: "#10b981", // Green
      accentColor: "rgba(16, 185, 129, 0.06)",
      topper: {
        name: "Megavarshini Thiruppathisamy",
        score: "695 / 720",
        rank: "AIR 112",
        college: "Dhanalakshmi Srinivasan Medical College 🩺",
        image: results2024,
        quote: "Getting a government medical seat was my ultimate goal. The supportive mentors, 1:1 doubts solving, and systematic OMR tests helped me succeed!"
      },
      achievers: [
        { name: "Kavya Shree S", score: "678/720", college: "Stanley Medical College" },
        { name: "Selvi N", score: "665/720", college: "Tirunelveli Medical College" },
        { name: "Rithanya G", score: "655/720", college: "Madurai Medical College" },
        { name: "Gokul Raj V", score: "648/720", college: "Coimbatore Medical College" }
      ]
    },
    {
      year: "2023",
      badge: "🎓 EXCEPTIONAL ACHIEVEMENTS",
      themeColor: "#9333ea",
      accentColor: "rgba(147, 51, 234, 0.06)",
      topper: {
        name: "",
        score: "",
        rank: "",
        college: "",
        image: results2023,
        quote: ""
      },
      achievers: []
    }
  ];

  const handleNext = () => {
    setActiveYearIndex((prev) => (prev + 1) % resultsData.length);
  };

  const handlePrev = () => {
    setActiveYearIndex((prev) => (prev - 1 + resultsData.length) % resultsData.length);
  };

  const touchStartX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) < 50) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const currentData = resultsData[activeYearIndex];

  return (
    <div className="section" style={{
      background: 'linear-gradient(to bottom, #ffffff 0%, #f8fafc 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '6.5rem 0'
    }}>
      {/* Decorative Blur Spheres */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(45, 52, 148, 0.02) 0%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>
      
      {/* Embedded CSS Styles */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .results-slide-container {
          animation: slideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .results-year-tab {
          padding: 0.8rem 2rem;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #64748b;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.05rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 0 !important; /* Strict sharp corners */
          min-width: 140px;
          text-align: center;
        }

        .results-year-tab.active {
          color: white;
          border-color: var(--theme-color);
          background: var(--theme-color);
          box-shadow: 0 10px 20px -5px var(--shadow-color);
        }

        .results-year-tab:hover:not(.active) {
          border-color: #94a3b8;
          color: #334155;
          transform: translateY(-2px);
        }

        .results-topper-card {
          background: #ffffff;
          border: 1px solid rgba(45, 52, 148, 0.08);
          box-shadow: 0 20px 45px -12px rgba(15, 23, 42, 0.12);
          display: grid;
          grid-template-columns: 42% 58%;
          overflow: hidden;
          transition: all 0.4s ease;
          border-radius: 0 !important;
        }

        .results-topper-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px -15px rgba(45, 52, 148, 0.18);
        }

        .results-topper-img-wrapper {
          position: relative;
          height: 100%;
          min-height: 380px;
          background: #f8fafc;
        }

        .results-topper-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .results-topper-badge {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          padding: 0.4rem 0.9rem;
          color: white;
          background: var(--theme-color);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.72rem;
          letter-spacing: 1.5px;
          border-radius: 0 !important;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }

        .results-topper-content {
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .results-topper-name {
          font-size: 2rem;
          color: var(--primary-blue);
          margin-top: 0;
          margin-bottom: 0.4rem;
          font-family: var(--font-heading);
          font-weight: 800;
        }

        .results-topper-score-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .results-score-pill {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--theme-color);
          background: var(--accent-color);
          padding: 0.4rem 1.2rem;
          border-left: 4px solid var(--theme-color);
          font-family: var(--font-heading);
        }

        .results-rank-pill {
          font-size: 0.9rem;
          font-weight: 700;
          color: #d97706;
          background: rgba(217, 119, 6, 0.08);
          padding: 0.4rem 1rem;
          border-radius: 100px;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .results-topper-college {
          font-size: 1.05rem;
          font-weight: 700;
          color: #10b981;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .results-topper-quote {
          font-style: italic;
          color: #4b5563;
          line-height: 1.6;
          margin: 0;
          font-family: var(--font-body);
          border-left: 3px solid #cbd5e1;
          padding-left: 1rem;
          font-size: 0.95rem;
        }

        .results-grid-title {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          color: var(--primary-blue);
          margin-top: 0;
          margin-bottom: 1.5rem;
          font-weight: 700;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 0.6rem;
        }

        .results-other-achievers {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .results-achiever-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.5rem;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          border-radius: 0 !important;
        }

        .results-achiever-row:hover {
          transform: translateX(6px);
          border-color: var(--theme-color);
          box-shadow: 0 8px 20px -8px rgba(45, 52, 148, 0.15);
        }

        .results-achiever-name-col h4 {
          margin: 0;
          font-size: 1.05rem;
          color: var(--primary-blue);
          font-family: var(--font-heading);
        }

        .results-achiever-name-col p {
          margin: 0.1rem 0 0 0;
          font-size: 0.82rem;
          color: #64748b;
          font-weight: 600;
        }

        .results-achiever-score {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--theme-color);
          font-family: var(--font-heading);
        }

        .results-slide-nav-btn {
          width: 50px;
          height: 50px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          border-radius: 0 !important;
        }

        .results-swipe-arrow {
          flex: 0 0 auto;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.25s ease;
        }

        .results-swipe-arrow:hover {
          background: var(--primary-blue);
          color: #ffffff;
          transform: scale(1.08);
        }

        @media (max-width: 900px) {
          .results-swipe-arrow {
            display: none;
          }
        }

        .results-slide-nav-btn:hover {
          background: var(--primary-blue);
          color: #ffffff;
          border-color: var(--primary-blue);
          transform: scale(1.08);
          box-shadow: 0 8px 20px rgba(45, 52, 148, 0.15);
        }

        @media (max-width: 1024px) {
          .results-slide-container {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .results-topper-card {
            grid-template-columns: 1fr;
          }
          .results-topper-img-wrapper {
            min-height: 300px;
            height: 320px;
          }
        }

        @media (max-width: 768px) {
          .results-tabs-wrapper {
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: center;
          }
          .results-year-tab {
            min-width: 100px;
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
          }
          .results-topper-content {
            padding: 1.5rem;
          }
          .results-topper-name {
            font-size: 1.6rem;
          }
          .results-score-pill {
            font-size: 1.1rem;
          }
        }
      `}</style>

      <div className="container" style={{position: 'relative', zIndex: 1}}>
        
        {/* Title Badging */}
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1.5rem'}}>
          <span style={{
            background: 'rgba(45, 52, 148, 0.05)',
            color: 'var(--primary-blue)',
            fontWeight: '700',
            fontSize: '0.85rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            padding: '0.5rem 1.25rem',
            borderLeft: '3px solid var(--primary-blue)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Trophy size={16} /> ANNUAL NEET RANKS SHOWCASE
          </span>
        </div>

        <div className="text-center mb-5">
          <h1 style={{fontSize: '3rem', marginBottom: '1rem'}}>
            Our Stellar <span style={{color: 'var(--primary-blue)', position: 'relative', display: 'inline-block'}}>
              Results
              <span style={{
                position: 'absolute',
                bottom: '4px',
                left: '0',
                width: '100%',
                height: '4px',
                background: 'linear-gradient(90deg, transparent, var(--primary-blue), transparent)',
                borderRadius: '2px'
              }}></span>
            </span>
          </h1>
          <div style={{
            maxWidth: '880px',
            margin: '0 auto',
            padding: '2rem 2.25rem',
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(45, 52, 148, 0.05) 100%)',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            borderLeft: '5px solid #d4af37',
            boxShadow: '0 15px 35px -15px rgba(212, 175, 55, 0.35)'
          }}>
            <p style={{
              color: '#334155',
              fontSize: '1.15rem',
              margin: 0,
              lineHeight: '1.7'
            }}>
              Out of <strong style={{color: 'var(--primary-blue)'}}>92 NEET Aspirants</strong> from Toppers Academy, <strong style={{color: 'var(--primary-blue)'}}>55 students</strong> have qualified for admission to Government, Private, and Deemed Medical Colleges, based on their NEET merit and reservation eligibility. We are proud of their outstanding achievement!
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
              marginTop: '1.5rem'
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                background: '#ffffff',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                padding: '0.6rem 1.4rem',
                boxShadow: '0 8px 20px -10px rgba(0,0,0,0.15)'
              }}>
                <Trophy size={20} color="#d4af37" />
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '800',
                  fontSize: '1.3rem',
                  color: 'var(--primary-blue)'
                }}>
                  55<span style={{color: '#b8860b', fontWeight: '800'}}>/92</span>
                </span>
                <span style={{fontSize: '0.85rem', fontWeight: '700', color: '#64748b', letterSpacing: '0.5px'}}>
                  MERIT SEATS
                </span>
              </div>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: 'linear-gradient(135deg, #d4af37 0%, #b8860b 100%)',
                padding: '0.6rem 1.6rem',
                boxShadow: '0 10px 25px -8px rgba(212, 175, 55, 0.6)'
              }}>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '800',
                  fontSize: '1.3rem',
                  color: '#ffffff',
                  letterSpacing: '0.5px'
                }}>
                  ~60% SUCCESS RATE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Year Selector Tabs */}
        <div className="results-tabs-wrapper" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.2rem',
          marginTop: '2.5rem',
          marginBottom: '3.5rem'
        }}>
          {resultsData.map((data, index) => (
            <button
              key={data.year}
              onClick={() => setActiveYearIndex(index)}
              className={`results-year-tab ${activeYearIndex === index ? 'active' : ''}`}
              style={{
                '--theme-color': data.themeColor,
                '--shadow-color': data.themeColor + '40'
              }}
            >
              {data.year} Results
            </button>
          ))}
        </div>

        {/* Dynamic Slide Container */}
        {(() => {
          const imageOnlyYears = new Set(['2023', '2024', '2026']);
          const isImageOnlyYear = imageOnlyYears.has(currentData.year);
          return (
            <div
              key={activeYearIndex}
              className="results-slide-container"
              style={{
                display: 'grid',
                gridTemplateColumns: isImageOnlyYear ? '1fr' : '55% 45%',
                gap: isImageOnlyYear ? '1rem' : '3.5rem',
                alignItems: 'start'
              }}
            >
              {isImageOnlyYear ? (
                <div className="results-swipe-row" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem'}}>
                  {resultsData.length > 1 && (
                    <button
                      onClick={handlePrev}
                      className="results-swipe-arrow"
                      title="Previous Year Results"
                      aria-label="Previous Year Results"
                    >
                      <ChevronLeft size={26} />
                    </button>
                  )}

                  <div
                    style={{
                      maxWidth: currentData.topper.extraImages?.length ? 1000 : 720,
                      width: '100%',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                      gap: '1.5rem'
                    }}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                  >
                    {[currentData.topper.image, ...(currentData.topper.extraImages || [])].map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={currentData.topper.name || `Results ${currentData.year}`}
                        loading="lazy"
                        style={{
                          flex: currentData.topper.extraImages?.length ? '1 1 420px' : '1 1 100%',
                          maxWidth: currentData.topper.extraImages?.length ? 460 : 720,
                          width: '100%',
                          height: 'auto',
                          display: 'block'
                        }}
                      />
                    ))}
                  </div>

                  {resultsData.length > 1 && (
                    <button
                      onClick={handleNext}
                      className="results-swipe-arrow"
                      title="Next Year Results"
                      aria-label="Next Year Results"
                    >
                      <ChevronRight size={26} />
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Left Side: Topper Profile Showcase */}
                  <div>
                    <h3 className="results-grid-title">🔬 The Year's Supreme Topper</h3>
                    <div
                      className="results-topper-card"
                      style={{ '--theme-color': currentData.themeColor, '--accent-color': currentData.accentColor }}
                    >
                      <div className="results-topper-img-wrapper">
                        <img src={currentData.topper.image} alt={currentData.topper.name} className="results-topper-img" loading="lazy" />
                        <div className="results-topper-badge">{currentData.badge}</div>
                      </div>
                      <div className="results-topper-content">
                        <h4 className="results-topper-name">{currentData.topper.name}</h4>
                        <div className="results-topper-score-row">
                          <div className="results-score-pill">Score: {currentData.topper.score}</div>
                          <div className="results-rank-pill"><Award size={16} /> {currentData.topper.rank}</div>
                        </div>
                        <div className="results-topper-college">🎓 {currentData.topper.college}</div>
                        <p className="results-topper-quote">"{currentData.topper.quote}"</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Other High Achievers Grid */}
                  <div>
                    <h3 className="results-grid-title" style={{ '--theme-color': currentData.themeColor }}>🎉 Outstanding Placements</h3>
                    <div className="results-other-achievers" style={{ '--theme-color': currentData.themeColor }}>
                      {currentData.achievers.map((achiever, i) => (
                        <div key={i} className="results-achiever-row">
                          <div className="results-achiever-name-col">
                            <h4>{achiever.name}</h4>
                            <p>🎓 {achiever.college}</p>
                          </div>
                          <div className="results-achiever-score">{achiever.score}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {/* Bottom Slide Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1.5rem',
          marginTop: '3.5rem'
        }}>
          <button 
            onClick={handlePrev} 
            className="results-slide-nav-btn"
            title="Previous Year Results"
          >
            <ChevronLeft size={24} />
          </button>
          
          <span style={{
            fontSize: '1rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: '700',
            color: '#64748b',
            textAlign: 'center',
            lineHeight: '1.8'
          }}>
            {resultsData.length > 2 && (
              <>
                Year {resultsData[(activeYearIndex - 1 + resultsData.length) % resultsData.length].year}
                <span style={{margin: '0 0.8rem', color: '#cbd5e1'}}>|</span>
              </>
            )}
            <strong style={{color: 'var(--primary-blue)', fontSize: '1.1rem'}}>{currentData.year} results</strong>
            {resultsData.length > 2 && (
              <>
                <span style={{margin: '0 0.8rem', color: '#cbd5e1'}}>|</span>
                Year {resultsData[(activeYearIndex + 1) % resultsData.length].year}
              </>
            )}
          </span>

          <button 
            onClick={handleNext} 
            className="results-slide-nav-btn"
            title="Next Year Results"
          >
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Results;
