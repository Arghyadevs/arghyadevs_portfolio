const testimonials = [
  {
    name: 'Saptarshi',
    role: 'Fullstack Developer',
    company: 'SIH Qualifier',
    avatar: 'Saptarshi.jpeg',
    quote: 'I’ve had the pleasure of knowing Arghyadip for 5 years, and I am consistently impressed by their dedication and problem-solving skills. They bring an incredible mix of passion and professionalism to everything they do. Any team or client would be incredibly lucky to have their energy and expertise.',
  },
  {
    name: 'Indradeep Thakur',
    role: 'CAP Associate',
    company: 'Amazon',
    avatar: 'Indradeep.jpeg',
    quote: 'Working with Arghyadip has been a great experience. He consistently demonstrates a strong willingness to learn, solve challenging problems, and build practical solutions. His curiosity, dedication, and ability to quickly adapt to new technologies set him apart. I am confident that his passion for software development and continuous improvement will help him achieve great success in his career.',
  },
  {
    name: 'Krishnendu Patra',
    role: 'SDE III',
    company: 'American Express',
    avatar: 'Krishnendu.png',
    quote: 'Arghyadip has shown impressive enthusiasm for technology and software engineering. His commitment to strengthening his technical skills, combined with his problem-solving mindset and eagerness to take on new challenges, makes him a promising engineer. He approaches every project with dedication and a growth-oriented attitude.',
  },
  {
    name: 'Sayan Manik',
    role: 'Data Engineer',
    company: 'EY',
    avatar: 'sayan.png',
    quote: 'Arghyadip is a motivated and hardworking individual with a genuine passion for technology and continuous learning. His ability to quickly grasp new concepts, combined with his dedication to building practical and impactful solutions, reflects his strong potential as a software engineer. He approaches every challenge with curiosity, perseverance, and a positive attitude.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="page-section page-width" aria-labelledby="testimonials-title">
      <div className="section-heading">
        <h2 id="testimonials-title">Testimonials<span>.</span></h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map(({ name, role, company, avatar, quote }) => (
          <figure key={name} className="testimonial">
            <blockquote>{quote}</blockquote>
            <figcaption>
              <img src={`${import.meta.env.BASE_URL}assets/${avatar}`} alt="" width="38" height="38" loading="lazy" decoding="async" />
              <div><strong>{name}</strong><span>{role} · {company}</span></div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
