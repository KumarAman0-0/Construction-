import React from 'react';
import { Star, Quote, Building } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section className="section section-alt" id="testimonials">
      <div className="container">
        <div className="section-header section-header-center">
          <div className="section-label">Client Feedback</div>
          <h2 className="section-title">
            Trusted by institutional <span>owners &amp; developers.</span>
          </h2>
          <p className="section-subtitle">
            Notes from project leaders across commercial real estate, asset management, and
            industrial logistics.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((testimonial) => {
            const initials = testimonial.clientName
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0])
              .join('');

            return (
              <article key={testimonial.id} className="card testimonial-card">
                <div className="testimonial-top">
                  <div
                    className="testimonial-stars"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote size={20} className="testimonial-quote-icon" aria-hidden="true" />
                </div>

                <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>

                <div className="testimonial-project">
                  <Building size={12} aria-hidden="true" />
                  <span>{testimonial.projectType}</span>
                </div>

                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {initials}
                  </div>
                  <div>
                    <div className="testimonial-name">{testimonial.clientName}</div>
                    <div className="testimonial-role">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
