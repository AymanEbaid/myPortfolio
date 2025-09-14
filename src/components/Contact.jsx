import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [notification, setNotification] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_hfdb5dh", // Service ID
        "template_1fvzuql", // Template ID
        form.current,
        "JLzkEcWCa9xOfGmyt" // Public Key
      )
      .then(
        () => {
          setNotification({
            type: "success",
            message: "✅ Message sent successfully!",
          });
          form.current.reset();
        },
        () => {
          setNotification({
            type: "error",
            message: "❌ Failed to send message. Try again.",
          });
        }
      );
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <section
      className="container-fluid d-flex align-items-center justify-content-center contact"
      id="contact"
      style={{ minHeight: "100vh", position: "relative" }}
    >
      {notification && (
        <div
          className={`custom-toast ${notification.type}`}
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            padding: "12px 20px",
            borderRadius: "8px",
            color: "#fff",
            backgroundColor:
              notification.type === "success" ? "#28a745" : "#dc3545",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 9999,
          }}
        >
          {notification.message}
        </div>
      )}
      <div className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h1 className="fw-bold text-white"> Contact Me</h1>
          <p className="text-light">
            Feel free to reach out for collaborations or just a friendly hello
            👋
          </p>
        </div>

        <div className="row g-4">
          {/* Left Side: Info */}
          <div className="col-md-5" data-aos="fade-right">
            <h4 className="mb-3 text-white">Contact Information</h4>
            <p className="mb-1 text-light">
              <strong>📍 Address:</strong> Alexandria, Egypt
            </p>
            <a
              href="tel:+201228805144"
              className="d-block text-decoration-none text-white mb-2"
            >
              <strong>📞 Phone:</strong> +20 122 880 5144
            </a>
            <a
              href="mailto:ayman.mohamed.ebaid@gmail.com"
              className="d-block text-decoration-none text-white"
            >
              <strong>📧 Email:</strong> ayman.mohamed.ebaid@gmail.com
            </a>
          </div>

          {/* Right Side: Contact Form */}
          <div className="col-md-7" data-aos="fade-left">
            <form
              ref={form}
              onSubmit={sendEmail}
              className="p-4 shadow rounded"
              style={{ backgroundColor: "#121927", color: "#fdfdfd" }}
            >
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="user_name"
                  className="form-control border-0 rounded"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="user_email"
                  className="form-control border-0 rounded"
                  placeholder="example@mail.com"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  className="form-control border-0 rounded"
                  rows="4"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn contactbtn w-100"
                style={{
                  transition: "all 0.3s ease-in-out",
                  transform: "scale(1)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
