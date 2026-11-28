import React, { useRef, useState, useEffect, useCallback } from 'react';
import defaultImg from '../images/co image.jpg';
import { getImageUrl } from '../utils/imageUrl';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ExcellenceSection = () => {
  const scrollContainerRef = useRef(null);
  const [servicesData, setServicesData] = useState([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const autoScrollRef = useRef(null);
  const directionRef = useRef(1); // 1 = right, -1 = left

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/public/services`)
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          const mapped = data.map(srv => ({
            id: srv.id,
            title: srv.title,
            description: srv.description,
            image: srv.icon ? getImageUrl(srv.icon) : defaultImg
          }));
          setServicesData(mapped);
        }
      })
      .catch(err => console.error("Failed to fetch services:", err));
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    updateScrollButtons();
    el.addEventListener('scroll', updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      el.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [servicesData, updateScrollButtons]);

  // Auto-scroll: gently drift left↔right so hidden cards are hinted
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const startAutoScroll = () => {
      autoScrollRef.current = setInterval(() => {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 0) return;
        el.scrollLeft += directionRef.current * 1.2;
        if (el.scrollLeft >= maxScroll - 2) directionRef.current = -1;
        if (el.scrollLeft <= 2) directionRef.current = 1;
      }, 20);
    };

    const stopAutoScroll = () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };

    // Start after a short delay
    const initTimer = setTimeout(startAutoScroll, 1200);

    el.addEventListener('mouseenter', stopAutoScroll);
    el.addEventListener('touchstart', stopAutoScroll, { passive: true });
    el.addEventListener('mouseleave', startAutoScroll);

    return () => {
      clearTimeout(initTimer);
      stopAutoScroll();
      el.removeEventListener('mouseenter', stopAutoScroll);
      el.removeEventListener('touchstart', stopAutoScroll);
      el.removeEventListener('mouseleave', startAutoScroll);
    };
  }, [servicesData]);

  const scrollBy = (dir) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section style={{ padding: '4rem 5%', backgroundColor: '#1E293B', overflow: 'hidden' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{
          color: 'var(--color-primary)',
          fontSize: '1.5rem',
          fontWeight: '900',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          margin: 0
        }}>
          OUR SERVICES
        </h2>
        <p style={{ fontSize: '1.2rem', marginTop: '0.5rem', color: '#FFFFFF', fontWeight: '400', letterSpacing: '1px' }}>
          What We Do
        </p>
      </div>

      {/* CSS for Hover Animations */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { 
          display: none; 
        }
        .service-card {
          position: relative;
          min-width: 400px;
          height: 420px;
          scroll-snap-align: start;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          flex-shrink: 0;
        }
        .service-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .service-card:hover img {
          transform: scale(1.08);
        }
        .service-card-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 60%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: center;
          text-align: center;
          padding: 1.5rem 1.5rem 2rem;
          color: white;
          box-sizing: border-box;
        }
        .service-card-desc {
          color: #E2E8F0;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0.6rem 0 0 0;
          display: block;
          opacity: 0;
          max-height: 0;
          overflow: hidden;
          transition: opacity 0.4s ease, max-height 0.5s ease, margin 0.3s ease;
        }
        .service-card:hover .service-card-desc {
          opacity: 1;
          max-height: 300px;
          margin-top: 0.6rem;
        }
        .svc-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.4);
          background: rgba(0,0,0,0.55);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, opacity 0.2s;
          opacity: 0.85;
        }
        .svc-nav-btn:hover {
          background: rgba(0,0,0,0.85);
          border-color: rgba(255,255,255,0.8);
          opacity: 1;
        }
        .svc-nav-btn:disabled {
          opacity: 0.2;
          cursor: default;
        }
        .svc-scroll-wrapper {
          position: relative;
        }
      `}</style>

      {/* Scroll wrapper with absolute nav buttons */}
      <div className="svc-scroll-wrapper">
        <button
          className="svc-nav-btn"
          style={{ left: '8px' }}
          onClick={() => scrollBy(-1)}
          disabled={!canScrollLeft}
          aria-label="Previous services"
        >
          <ChevronLeft size={22} />
        </button>

        <div
          ref={scrollContainerRef}
          style={{
            display: 'flex',
            gap: '2rem',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            padding: '0 56px',
          }}
          className="hide-scrollbar"
        >
          {servicesData.map(service => (
            <div key={service.id} className="service-card">
              <img 
                src={service.image} 
                alt={service.title} 
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = defaultImg;
                }}
              />
              <div className="service-card-overlay">
                <h3 style={{ color: 'var(--color-primary)', fontSize: '1.4rem', fontWeight: '800', textTransform: 'uppercase', margin: 0, textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
                  {service.title}
                </h3>
                <p className="service-card-desc">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="svc-nav-btn"
          style={{ right: '8px' }}
          onClick={() => scrollBy(1)}
          disabled={!canScrollRight}
          aria-label="Next services"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
};

export default ExcellenceSection;
