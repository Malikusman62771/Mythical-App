import "./Home.css";
import ProgressBar from "./ProgressBar.jsx";

export default function Home({ progress }) {
  const stats = [
    { number: "12+", label: "Mythical Creatures" },
    { number: "9", label: "Expert Courses" },
    { number: "4", label: "Difficulty Levels" },
    { number: "7", label: "Mythological Origins" }
  ];

  const featuredCourses = [
    {
      title: "Mythical Biology 101",
      level: "Beginner",
      description: "Explore the anatomy and powers of legendary creatures",
      icon: "🐉"
    },
    {
      title: "Hybrid Creatures Study",
      level: "Advanced",
      description: "Advanced exploration of hybrid mythological beings",
      icon: "🦅"
    },
    {
      title: "Maritime Legends",
      level: "Intermediate",
      description: "Study of sea monsters and oceanic mythology",
      icon: "🌊"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Elena Mythos",
      role: "Mythology Professor",
      content: "This platform transforms ancient legends into engaging educational experiences. Simply brilliant!",
      avatar: "👩‍🏫"
    },
    {
      name: "Marcus Aurelius",
      role: "History Student",
      content: "The structured approach to learning about mythical creatures has deepened my understanding of ancient cultures.",
      avatar: "👨‍🎓"
    },
    {
      name: "Sarah Lightwood",
      role: "Fantasy Writer",
      content: "As a writer, this resource has been invaluable for researching mythological creatures for my novels.",
      avatar: "✍️"
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Explore <span className="gradient-text">Mythology</span> Through 
            <span className="gradient-text"> Structured Learning</span>
          </h1>
          <p className="hero-subtitle">
            Embark on an extraordinary journey through the realms of ancient legends, 
            where mythical creatures come to life through expertly crafted educational courses.
          </p>
          <div className="hero-actions">
            <button className="cta-primary" onClick={() => window.location.hash = '#creatures'}>
              Explore Creatures
            </button>
            <button className="cta-secondary" onClick={() => document.querySelector('.progress')?.scrollIntoView()}>
              View Progress
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-creatures">
            <span className="creature-icon dragon">🐉</span>
            <span className="creature-icon phoenix">🦅</span>
            <span className="creature-icon unicorn">🦄</span>
            <span className="creature-icon griffin">🦁</span>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <h2 className="section-title">Learning at a Glance</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="progress-section">
        <div className="progress-container">
          <h2 className="section-title">Your Learning Journey</h2>
          <p className="section-subtitle">
            Track your progress as you discover and learn about mythical creatures
          </p>
          <ProgressBar value={progress} />
          <div className="progress-stats">
            <div className="progress-stat">
              <span className="progress-value">{progress}%</span>
              <span className="progress-label">Completed</span>
            </div>
            <div className="progress-stat">
              <span className="progress-value">12</span>
              <span className="progress-label">Total Creatures</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="featured-courses">
        <div className="courses-container">
          <h2 className="section-title">Featured Courses</h2>
          <p className="section-subtitle">
            Discover our most popular mythology courses
          </p>
          <div className="courses-grid">
            {featuredCourses.map((course, index) => (
              <div key={index} className="course-card">
                <div className="course-icon">{course.icon}</div>
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <span className="course-level">{course.level}</span>
                  <p className="course-description">{course.description}</p>
                </div>
                <div className="course-arrow">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="testimonials-container">
          <h2 className="section-title">What Our Learners Say</h2>
          <p className="section-subtitle">
            Join thousands of mythology enthusiasts on their learning journey
          </p>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-content">
                  <p className="testimonial-text">"{testimonial.content}"</p>
                  <div className="testimonial-author">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Begin Your Mythological Journey?</h2>
          <p className="cta-subtitle">
            Start exploring legendary creatures and unlock the secrets of ancient mythology
          </p>
          <button className="cta-button" onClick={() => window.location.hash = '#creatures'}>
            Start Exploring Now
          </button>
        </div>
      </section>
    </div>
  );
}
