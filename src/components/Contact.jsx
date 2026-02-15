
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">

      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.6 }}
        className="contact-heading"
      >
        Get In <span>Touch</span>
      </motion.h2>

      <div className="contact-container">

        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.6 }}
          className="contact-item"
        >
          <MapPin className="contact-icon" />
          <p>Riyadh, KSA</p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 80 }}
          transition={{ duration: 0.6 }}
          className="contact-item"
        >
          <Phone className="contact-icon" />
          <p> +966 55 4989546</p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.6 }}
          className="contact-item"
        >
          <Mail className="contact-icon" />
          <p>hurrarach@gmail.com</p>
        </motion.div>

      </div>

    </section>
  );
};

export default Contact;
