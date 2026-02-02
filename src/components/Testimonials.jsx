import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Maritza",
    role: "Product Manager, Microsoft",
    image: "https://i.pravatar.cc/100?img=47",
    text: "Exponent's peer-to-peer mock interviews, courses, and coaching sessions were everything I needed in one place to get my dream role.",
  },
  {
    name: "Filipe",
    role: "Software Engineer, Google",
    image: "https://i.pravatar.cc/100?img=12",
    text: "Nothing beats mock coding interviews. I wasn't nervous on the day of my interviews and got offers from Google and Microsoft.",
  },
  {
    name: "Yinka",
    role: "Data Scientist, Meta",
    image: "https://i.pravatar.cc/100?img=32",
    text: "I truly benefited from the mock interview practice and coaching sessions. Exponent gave me everything I needed to succeed.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="testimonials__title">Testimonials</h2>
      <p className="testimonials__subtitle">
        Join thousands of candidates using Exponent to practice <br />
        and land their dream jobs.
      </p>

      <div className="testimonials__cards">
        {testimonials.map((item, index) => (
          <div className="testimonial__card" key={index}>
            <div className="testimonial__header">
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>

            <div className="testimonial__stars">
              {"★★★★★".split("").map((star, i) => (
                <span key={i}>★</span>
              ))}
            </div>

            <p className="testimonial__text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
