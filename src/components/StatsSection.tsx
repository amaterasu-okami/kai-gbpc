'use client';

import { useEffect, useState } from 'react';

interface StatItem {
  value: string;
  label: string;
  icon: string;
  description?: string;
}

interface StatsSectionProps {
  title: string;
  subtitle?: string;
  stats: StatItem[];
  className?: string;
}

export default function StatsSection({ title, subtitle, stats, className = '' }: StatsSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.querySelector('.stats-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section className={`stats-section ${className}`}>
      <div className="container">
        <div className="stats-header">
          <h2 className="stats-title">{title}</h2>
          {subtitle && <p className="stats-subtitle">{subtitle}</p>}
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`stat-card ${isVisible ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="stat-icon">
                <i className={stat.icon}></i>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                {stat.description && (
                  <div className="stat-description">{stat.description}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
