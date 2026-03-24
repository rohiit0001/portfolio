import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: data.message || 'Failed to send message' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'An error occurred. Please try again.' });
      console.error('Error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="contact-section">
        <div className="container">
          <h1 className="page-title">Get In Touch</h1>
          <p className="contact-intro">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>

          <div className="contact-container">
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Contact Information</h2>

              <div className="info-card">
                <span className="info-icon">📧</span>
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:your.email@example.com">2004rohitvishu@gmail.com</a></p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📱</span>
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:+1234567890">+91 9521757508</a></p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📍</span>
                <div>
                  <h3>Location</h3>
                  <p>Jalandhar , India</p>
                </div>
              </div>

              <div className="social-section">
                <h3>Connect With Me</h3>
                <div className="social-icons">
                  <a href="https://github.com/rohiit0001" target="_blank" rel="noopener noreferrer" className="social-icon">
                    GitHub
                  </a>
                  <a href="https://linkedin.com/in/rohit-agarwal01/" target="_blank" rel="noopener noreferrer" className="social-icon">
                    LinkedIn
                  </a>
                  
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send Me a Message</h2>

                {submitStatus && (
                  <div className={`submit-status ${submitStatus.type}`}>
                    {submitStatus.message}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
