import React from 'react';
import { TESTIMONIALS } from '../data.js';

export default function Testimonials() {
  return (
    <section className="block testimonials-section" id="testimonios">
      <div className="section-heading reveal"><span className="section-kicker">05 / LO QUE DICEN MIS CLIENTES</span><h2>PALABRA DE<br /><em>CLIENTE.</em></h2></div>
      <ul className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => (
          <li className="testimonial reveal" style={{ '--d': `${i * 80}ms` }} key={t.name + t.business}>
            <span className="testimonial-mark" aria-hidden="true">“</span>
            <blockquote><p>{t.quote}</p></blockquote>
            <p className="testimonial-author"><strong>{t.name}</strong><span>{t.business} · {t.place}</span></p>
          </li>
        ))}
      </ul>
      <p className="testimonials-note reveal">¿Querés hablar con alguno de ellos? Pedime su contacto y te lo paso.</p>
    </section>
  );
}
