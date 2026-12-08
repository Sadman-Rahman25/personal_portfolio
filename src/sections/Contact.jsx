
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { cvHrefByView } from '../constants';
import { useView } from '../view/ViewContext';
import { Particles } from '../components/Particles';
import Alert from '../components/Alert';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
    const { view } = useView();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isLoading, setisLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState('success');
  const [alertMessage, setAlertMessage] = useState('');

  const showTimedAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2500);
  };

    const handleSubmit = async (e) => { 
        e.preventDefault();

        if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
          showTimedAlert('danger', 'Email service is not configured yet.');
          return;
        }

        setisLoading(true);
        try {
        console.log('Form Submitted', formData);
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
          from_name: formData.name,
          to_name: 'Sadman Rahman',
          from_email: formData.email,
          to_email: '25sadmanrahman@gmail.com',
          message: formData.message,
          },
          EMAILJS_PUBLIC_KEY
        );

        showTimedAlert('success', 'Thank you. I will get back to you as soon as possible.');
        setFormData({ name: '', email: '', message: '' });
    } catch (error) {
            console.error('Error sending email:', error);
            showTimedAlert('danger', 'An error occurred while sending your message. Please try again later.');
      } finally {
        setisLoading(false);
      }
            
        
     };
  return (
    <section id="contact" className="relative isolate section-soft-edges flex items-center justify-center c-space section-spacing scroll-mt-24 overflow-hidden">
        <Particles
        className="absolute inset-0 z-0 opacity-90"
        quantity={180}
        ease={70}
        size={1.1}
        color={"#d9e7ff"}
        refresh
      />
      <div className="relative z-20">
        {showAlert && <Alert type={alertType} text={alertMessage}/>}
      </div>
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-midnight/70 p-6 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <div className="mb-8 flex w-full flex-col items-start gap-3">
          <h2 className="text-heading">Let&apos;s Talk</h2>
          <p className="font-normal text-neutral-400">
            Open to graduate study and research collaborations, and to data and ML roles. Send me a
            message, or reach me at{" "}
            <a className="text-sand hover:underline" href="mailto:25sadmanrahman@gmail.com">
              25sadmanrahman@gmail.com
            </a>
            .
          </p>
          <a className="text-sm font-medium text-mint hover:underline" href={cvHrefByView[view]} target="_blank" rel="noreferrer">
            Download my CV (PDF)
          </a>
        </div>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="full-name" className="field-label">
              Full Name
            </label>
            <input
              type="text"
              id="full-name"
              name="full-name"
              className="field-input field-input-focus"
              placeholder="John Doe"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="mb-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="field-input field-input-focus"
              placeholder="john.doe@example.com"
              autoComplete="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="mb-2">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              type="text"
              rows='4'
              className="field-input field-input-focus"
              placeholder="Share your thoughts..."
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}

            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className='w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation disabled:cursor-not-allowed disabled:opacity-70'
          >
            {!isLoading ? 'Send' : 'Sending...'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
