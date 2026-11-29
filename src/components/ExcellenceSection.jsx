import React, { useState, useEffect } from 'react';
import defaultImg from '../images/co image.jpg';
import { getImageUrl } from '../utils/imageUrl';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const getPageSize = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
};

const ExcellenceSection = () => {
  const [servicesData, setServicesData] = useState([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(getPageSize);

  useEffect(() => {
    const onResize = () => setPageSize(getPageSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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
      .catch(err => console.error('Failed to fetch services:', err));
  }, []);

  const totalPages = Math.max(1, Math.ceil(servicesData.length / pageSize));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const visibleServices = servicesData.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const canPrev = safePage > 0;
  const canNext = safePage < totalPages - 1;

  const handlePrev = () => setPageIndex(p => Math.max(0, p - 1));
  const handleNext = () => setPageIndex(p => Math.min(totalPages - 1, p + 1));

  return (
    <section style={{ padding: '4rem 5%', backgroundColor: '#1E293B' }}>
      {/* Header */}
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

      <style>{`
        .service-card {
          position: relative;
          flex: 1 1 0;
          min-width: 0;
          height: 420px;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
        }
        .service-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
          display: block;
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
          margin: 0;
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
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.4);
          background: rgba(0,0,0,0.55);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s, border-color 0.2s, opacity 0.2s;
        }
        .svc-nav-btn:hover:not(:disabled) {
          background: rgba(0,0,0,0.85);
          border-color: rgba(255,255,255,0.8);
        }
        .svc-nav-btn:disabled {
          opacity: 0.25;
          cursor: default;
        }
        .svc-cards-row {
          display: flex;
          gap: 1.5rem;
          align-items: stretch;
        }
        .svc-controls-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        @media (hover: none), (max-width: 768px) {
          .service-card {
            height: 360px;
          }
          .service-card-desc {
            opacity: 1;
            max-height: 220px;
            margin-top: 0.5rem;
            font-size: 0.88rem;
          }
          .svc-nav-btn {
            width: 36px;
            height: 36px;
          }
          .svc-controls-row {
            gap: 0.5rem;
          }
        }
      `}</style>

      {/* Controls + Cards row */}
      <div className="svc-controls-row">
        <button
          className="svc-nav-btn"
          onClick={handlePrev}
          disabled={!canPrev}
          aria-label="Previous services"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="svc-cards-row" style={{ flex: 1 }}>
          {visibleServices.map(service => (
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
                <h3 style={{
                  color: 'var(--color-primary)',
                  fontSize: '1.4rem',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  margin: 0,
                  textShadow: '1px 1px 3px rgba(0,0,0,0.8)'
                }}>
                  {service.title}
                </h3>
                <p className="service-card-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="svc-nav-btn"
          onClick={handleNext}
          disabled={!canNext}
          aria-label="Next services"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Page dots */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '1.5rem' }}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPageIndex(i)}
              aria-label={`Go to page ${i + 1}`}
              style={{
                width: i === safePage ? '24px' : '10px',
                height: '10px',
                borderRadius: '5px',
                border: 'none',
                background: i === safePage ? 'var(--color-primary, #D97706)' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.3s ease, background 0.3s ease',
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ExcellenceSection;
