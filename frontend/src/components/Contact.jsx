import React, { useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheck, FaRegCopy } from 'react-icons/fa';
import './Contact.css';

const EMAIL = 'dhanush.nayak.100@gmail.com';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    try {
      const response = await axios.post(`${BACKEND_URL}/api/messages`, formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 201) {
        setStatus({
          submitting: false,
          submitted: true,
          error: null,
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });

        setTimeout(() => {
          setStatus((prev) => ({ ...prev, submitted: false }));
        }, 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus({
        submitting: false,
        submitted: false,
        error: error.response?.data?.message || 'the server could not be reached.',
      });

      setTimeout(() => {
        setStatus((prev) => ({ ...prev, error: null }));
      }, 5000);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="contact section-block">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            I'm available for full-time roles and freelance work. Write to me about a role, a project
            or anything you'd like to build.
          </p>
        </header>

        <div className="contact-grid">
          <div className="contact-direct">
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button type="button" className="contact-copy" onClick={copyEmail} aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'done' : 'copy'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="contact-copy-label"
                >
                  {copied ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
                  {copied ? 'Email copied' : 'Copy email'}
                </motion.span>
              </AnimatePresence>
            </button>

            <dl className="contact-details">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+919148755457">+91 91487 55457</a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Manipal, India</dd>
              </div>
            </dl>
          </div>

          <div>
            <form className="contact-form glass-card" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange}
                    required autoComplete="name" disabled={status.submitting} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                    required autoComplete="email" disabled={status.submitting} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange}
                  required disabled={status.submitting} />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange}
                  required rows="5" disabled={status.submitting} />
              </div>

              <AnimatePresence>
                {(status.error || status.submitted) && (
                  <motion.p
                    role="status"
                    className={`form-message ${status.error ? 'error' : 'success'}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {status.error
                      ? `Message not sent: ${status.error} You can also email me directly.`
                      : "Message sent. I'll reply to your email soon."}
                  </motion.p>
                )}
              </AnimatePresence>

              <button type="submit" className="btn btn--solid contact-submit" disabled={status.submitting}>
                {status.submitting ? 'Sending message…' : 'Send message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
