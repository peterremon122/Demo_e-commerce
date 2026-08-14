import "./TestimonialCard.css";

export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="testimonial-card">
      {testimonial.isPlaceholder ? (
        <span className="testimonial-card__tag">Placeholder review</span>
      ) : null}
      <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
      <figcaption>
        <span className="testimonial-card__author">{testimonial.author}</span>
        <span className="testimonial-card__location">{testimonial.location}</span>
      </figcaption>
    </figure>
  );
}
