import React from "react";

function ContactPage() {
  return (
    <div className="content">
      <div className="contact-card">
        <h1>Contact Us</h1>
        <p className="contact-subtext">
          Have a question or want to get in touch? Send us a message below.
        </p>

        <form className="contact-form">
          <div className="form-field">
            <label>Name</label>
            <input className="input" type="text" placeholder="Enter your name" />
          </div>

          <div className="form-field">
            <label>Email</label>
            <input className="input" type="email" placeholder="Enter your email" />
          </div>

          <div className="form-field">
            <label>Message</label>
            <textarea
              className="textarea"
              rows="5"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button className="send-btn" type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
