import React, { useState } from 'react';
import { api } from '../../services/api';

export const ChatSection: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setStatus('idle');
    try {
      await api.submitContact(formData);
      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully. I will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setShowModal(false);
        setStatus('idle');
      }, 3000);
    } catch (err: any) {
      setStatus('error');
      setStatusMessage(err.message || 'Something went wrong. Please try again or reach out via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="chat-section" id="chat" aria-label="Contact and Chat">
      {/* CHAT HEADER BAR */}
      <div className="chat-header-bar">
        <div className="chat-header-index-col" aria-hidden="true" />
        <div className="chat-header-title-box">
          <span className="section-eyebrow">WANT TO</span>
          <h2 className="chat-main-title">chat?</h2>
        </div>
      </div>

      {/* CHAT CONTENT ROW */}
      <div className="chat-content-row">
        <div className="chat-left-col">
          <p className="chat-prompt-text">Got a project in mind? I'd love to hear about it.</p>

          <div className="chat-actions-wrap" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/918075866586?text=Hi%20Jasim,%20I'd%20love%20to%20discuss%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              id="contactBtn"
            >
              <span>WHATSAPP ME</span>
            </a>

            <button
              onClick={() => setShowModal(true)}
              className="contact-btn"
              style={{
                background: 'transparent',
                border: '1.5px solid var(--border-color, #2b2b2b)',
                color: 'var(--text-primary, #111)',
                cursor: 'pointer'
              }}
            >
              <span>SEND A MESSAGE</span>
            </button>
          </div>
        </div>

        <div className="chat-right-col">
          <div className="chat-image-frame">
            <img
              src="/assets/chat_coastal.jpg"
              alt="Jasim with camera overlooking scenic coastal cliffs"
              className="chat-coastal-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            padding: '1.5rem'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-primary, #fff)',
              color: 'var(--text-primary, #111)',
              maxWidth: '560px',
              width: '100%',
              borderRadius: '8px',
              border: '1px solid var(--border-color, #ccc)',
              padding: '2.5rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'inherit'
              }}
              aria-label="Close modal"
            >
              &times;
            </button>

            <span className="section-eyebrow" style={{ display: 'block', marginBottom: '0.25rem' }}>
              GET IN TOUCH
            </span>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0 0 1rem 0' }}>
              Send a Direct Inquiry
            </h3>

            {status === 'success' ? (
              <div
                style={{
                  padding: '1rem',
                  backgroundColor: 'rgba(46, 125, 50, 0.1)',
                  border: '1px solid #2e7d32',
                  borderRadius: '4px',
                  color: '#2e7d32',
                  marginBottom: '1rem'
                }}
              >
                {statusMessage}
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {status === 'error' && (
                  <div
                    style={{
                      padding: '0.75rem',
                      backgroundColor: 'rgba(211, 47, 47, 0.1)',
                      border: '1px solid #d32f2f',
                      borderRadius: '4px',
                      color: '#d32f2f',
                      fontSize: '0.9rem'
                    }}
                  >
                    {statusMessage}
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color, #ccc)',
                      borderRadius: '4px',
                      background: 'var(--bg-secondary, #fafafa)',
                      color: 'inherit',
                      fontFamily: 'inherit'
                    }}
                    placeholder="e.g. Maya Chen"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color, #ccc)',
                      borderRadius: '4px',
                      background: 'var(--bg-secondary, #fafafa)',
                      color: 'inherit',
                      fontFamily: 'inherit'
                    }}
                    placeholder="maya@example.com"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color, #ccc)',
                      borderRadius: '4px',
                      background: 'var(--bg-secondary, #fafafa)',
                      color: 'inherit',
                      fontFamily: 'inherit'
                    }}
                    placeholder="Web Development Project Inquiry"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color, #ccc)',
                      borderRadius: '4px',
                      background: 'var(--bg-secondary, #fafafa)',
                      color: 'inherit',
                      fontFamily: 'inherit',
                      resize: 'vertical'
                    }}
                    placeholder="Tell me about your project, timeline, and goals..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="contact-btn"
                  style={{
                    marginTop: '0.5rem',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    opacity: isSubmitting ? 0.7 : 1,
                    textAlign: 'center'
                  }}
                >
                  <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SUBMIT INQUIRY'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
