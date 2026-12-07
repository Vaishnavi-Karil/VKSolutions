import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../PageLayout.module.css';

export default function Portfolio() {
  const navigate = useNavigate();

  const projects = [
    {
      id: 'shopease',
      title: 'ShopEase: E-Commerce & Retail ERP Platform',
      category: 'E-Commerce / Full-Stack Backend',
      desc: 'Production-grade modular E-Commerce & ERP architecture built with Node.js, Express, MongoDB, Redis caching, JWT RBAC, and Docker Compose.',
      icon: 'shopping_cart',
      badge: 'Featured E-Commerce',
      image: '/shopease-preview.svg',
      sourceUrl: 'https://github.com/Vaishnavi-Karil/ShopisyERP',
      liveUrl: 'https://github.com/Vaishnavi-Karil/ShopisyERP#readme'
    },
    {
      id: 'nextblog',
      title: 'NextBlog: Next.js 15 & Material UI Publishing Engine',
      category: 'Full-Stack / TypeScript',
      desc: 'Digital publishing platform built with Next.js 15 App Router, React 19, TypeScript, Material UI, bcrypt auth, and automated SQL migrations.',
      icon: 'article',
      badge: 'Full-Stack',
      sourceUrl: 'https://github.com/Vaishnavi-Karil/blog_app',
      liveUrl: 'https://github.com/Vaishnavi-Karil/blog_app#readme'
    },
    {
      id: 'luminapay',
      title: 'LuminaPay: Global Micro-Transactions Platform',
      category: 'Fintech / Case Study',
      desc: 'High-throughput transaction architecture designed for low-latency updates and resilient payment processing.',
      icon: 'account_balance_wallet',
      badge: 'Case Study',
      caseStudyPath: '/case-study/luminapay'
    },
    {
      id: 'tara',
      title: 'Tara: Experimental AI Assistant (WIP)',
      category: 'Applied AI / Learning',
      desc: 'Work-in-progress exploration of LLM tool calling and PostgreSQL pgvector semantic memory.',
      icon: 'auto_awesome',
      badge: 'Work in Progress',
      sourceUrl: 'https://github.com/Vaishnavi-Karil/tara'
    }
  ];

  return (
    <div>
      {/* Background Glow */}
      <div className="pulse-glow" style={{
        position: 'absolute',
        top: '30%',
        right: '5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(196, 192, 255, 0.08) 0%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>

      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Our Work</span>
          <h1 className={styles.title}>
            Proven Solutions, <span className={styles.gradientText}>Architected</span> to Scale
          </h1>
          <p className={styles.subtitle}>
            A curated showcase of E-Commerce, full-stack TypeScript, and scalable backend architectures.
          </p>
        </div>
      </header>

      <main className={styles.container}>
        <div className={styles.grid}>
          {projects.map((cs) => (
            <div key={cs.id} className={`${styles.col6} ${styles.glassCard}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className={`material-symbols-outlined ${styles.cardIcon}`} style={{ fontVariationSettings: "'FILL' 1", marginBottom: 0 }}>{cs.icon}</span>
                <span style={{ fontSize: '12px', color: 'var(--primary)', border: '1px solid rgba(196,192,255,0.2)', padding: '4px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(196,192,255,0.05)' }}>
                  {cs.badge}
                </span>
              </div>

              {cs.image && (
                <div style={{ marginBottom: '16px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <img src={cs.image} alt={cs.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              )}

              <span style={{ fontSize: '12px', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', display: 'block' }}>{cs.category}</span>
              <h3 className={styles.cardTitle}>{cs.title}</h3>
              <p className={styles.cardDesc}>{cs.desc}</p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                {cs.caseStudyPath && (
                  <button
                    onClick={() => navigate(cs.caseStudyPath)}
                    className={styles.cardLink}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    Read Case Study <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                )}
                {cs.liveUrl && (
                  <a href={cs.liveUrl} target="_blank" rel="noreferrer" className={styles.cardLink}>
                    View Project <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                  </a>
                )}
                {cs.sourceUrl && (
                  <a href={cs.sourceUrl} target="_blank" rel="noreferrer" className={styles.cardLink}>
                    Source Code <span className="material-symbols-outlined text-[16px]">code</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
