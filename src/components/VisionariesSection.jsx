import { getImageUrl, getFallbackImage } from '../utils/imageUrl';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const VisionariesSection = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const autoScrollRef = useRef(null);
  const directionRef = useRef(1);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/public/team-members`)
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        setTeamMembers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching team members:', error);
        setLoading(false);
      });
  }, []);

  const updateButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateButtons();
    el.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [teamMembers, updateButtons]);

  // Auto-scroll drift left↔right to hint hidden cards
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const startAuto = () => {
      autoScrollRef.current = setInterval(() => {
        const max = el.scrollWidth - el.clientWidth;
        if (max <= 0) return;
        el.scrollLeft += directionRef.current * 1.0;
        if (el.scrollLeft >= max - 2) directionRef.current = -1;
        if (el.scrollLeft <= 2) directionRef.current = 1;
      }, 20);
    };

    const stopAuto = () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };

    const initTimer = setTimeout(startAuto, 1500);
    el.addEventListener('mouseenter', stopAuto);
    el.addEventListener('touchstart', stopAuto, { passive: true });
    el.addEventListener('mouseleave', startAuto);

    return () => {
      clearTimeout(initTimer);
      stopAuto();
      el.removeEventListener('mouseenter', stopAuto);
      el.removeEventListener('touchstart', stopAuto);
      el.removeEventListener('mouseleave', startAuto);
    };
  }, [teamMembers]);

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    el.scrollBy({ left: dir * 400, behavior: 'smooth' });
  };

  return (
    <section style={{ backgroundColor: '#1E293B', padding: '5rem 5%' }}>
      <div className="section-header" style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <h2 style={{ color: '#FFFFFF', fontSize: '2.0rem', fontWeight: '700', marginBottom: '1rem' }}>Led by Visionaries in Engineering</h2>
        <p style={{ color: '#94A3B8', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Our leadership team combines local expertise with global standards to deliver unmatched quality.
        </p>
      </div>

      <style>{`
        .screenshot-card {
          background: #FFFFFF;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid #334155;
          min-width: 300px;
          max-width: 360px;
          flex-shrink: 0;
          border-radius: 16px;
          overflow: hidden;
        }
        .screenshot-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.25);
        }
        .screenshot-image-wrapper {
          width: 100%;
          height: 350px;
          background: #0f172a;
          overflow: hidden;
          position: relative;
        }
        .screenshot-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.4s ease;
        }
        .screenshot-card:hover .screenshot-image-wrapper img {
          transform: scale(1.03);
        }
        .screenshot-text-wrapper {
          padding: 1.75rem 1.5rem 2rem;
          text-align: center;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          background: #FFFFFF;
        }
        .screenshot-name {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0F172A;
          margin-bottom: 0.35rem;
          line-height: 1.3;
        }
        .screenshot-role {
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #D97706;
          margin-bottom: 0.5rem;
          line-height: 1.4;
        }
        .screenshot-quote-box {
          position: relative;
          width: 100%;
          margin-top: 0.85rem;
          padding-top: 0.85rem;
          border-top: 1px solid #E2E8F0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .screenshot-quote {
          font-size: 0.95rem;
          color: #475569;
          font-style: italic;
          line-height: 1.6;
          margin: 0;
        }
        .vis-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          background: rgba(0,0,0,0.5);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, opacity 0.2s;
          opacity: 0.8;
        }
        .vis-nav-btn:hover {
          background: rgba(0,0,0,0.85);
          opacity: 1;
        }
        .vis-nav-btn:disabled {
          opacity: 0.2;
          cursor: default;
        }
        .vis-scroll-wrapper {
          position: relative;
          overflow: hidden;
        }
        .vis-scroll-inner::-webkit-scrollbar { display: none; }
        .vis-scroll-inner {
          display: flex;
          gap: 2.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding: 0.5rem 60px 1rem;
          box-sizing: border-box;
        }
        @media (max-width: 640px) {
          .vis-scroll-inner {
            padding: 0.5rem 42px 1rem;
            gap: 1rem;
          }
          .screenshot-card {
            min-width: calc(100vw - 120px);
            max-width: 310px;
          }
          .screenshot-image-wrapper {
            height: 260px;
          }
          .vis-nav-btn {
            width: 34px;
            height: 34px;
          }
        }
      `}</style>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#6B7280' }}>Loading team members...</div>
      ) : (
        <div className="vis-scroll-wrapper" style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <button
            className="vis-nav-btn"
            style={{ left: '8px' }}
            onClick={() => scrollBy(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous team members"
          >
            <ChevronLeft size={22} />
          </button>

          <div ref={scrollRef} className="vis-scroll-inner">
            {teamMembers.map(member => (
              <div key={member.id} className="screenshot-card" style={{ scrollSnapAlign: 'start' }}>
                <div className="screenshot-image-wrapper">
                  <img 
                    src={member.imageUrl ? getImageUrl(member.imageUrl) : getFallbackImage()} 
                    alt={member.name} 
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getFallbackImage();
                    }}
                  />
                </div>
                <div className="screenshot-text-wrapper">
                  <h4 className="screenshot-name">{member.name}</h4>
                  {member.role && <p className="screenshot-role">{member.role}</p>}
                  {member.quote && (
                    <div className="screenshot-quote-box">
                      <p className="screenshot-quote">"{member.quote}"</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            className="vis-nav-btn"
            style={{ right: '8px' }}
            onClick={() => scrollBy(1)}
            disabled={!canScrollRight}
            aria-label="Next team members"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
};

export default VisionariesSection;
