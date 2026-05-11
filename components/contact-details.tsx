"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react"

export default function ContactDetails() {
  const contactItems = [
    {
      icon: <Phone className="h-5 w-5 text-amber-500" />,
      title: "Phone",
      value: "+92 300 1234567",
      link: "tel:+923001234567",
    },
    {
      icon: <Mail className="h-5 w-5 text-amber-500" />,
      title: "Email",
      value: "contact@waseemakram.com",
      link: "mailto:contact@waseemakram.com",
    },
    {
      icon: <Mail className="h-5 w-5 text-amber-500" />,
      title: "Alternative Email",
      value: "waseem.akram@gmail.com",
      link: "mailto:waseem.akram@gmail.com",
    },
    {
      icon: <MessageSquare className="h-5 w-5 text-amber-500" />,
      title: "WhatsApp",
      value: "+92 300 1234567",
      link: "https://wa.me/923001234567",
    },
    {
      icon: <MapPin className="h-5 w-5 text-amber-500" />,
      title: "Location",
      value: "Lahore, Pakistan",
      link: "https://maps.google.com/?q=Lahore,Pakistan",
    },
    {
      icon: <Clock className="h-5 w-5 text-amber-500" />,
      title: "Working Hours",
      value: "Mon - Fri: 9AM - 6PM (PKT)",
      link: null,
    },
  ]

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg border border-gray-700 p-6 text-white h-full">
      <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

      <div className="space-y-6">
        {contactItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start"
          >
            <div className="bg-gray-800 p-2 rounded-full mr-4">{item.icon}</div>
            <div>
              <h4 className="text-gray-400 text-sm">{item.title}</h4>
              {item.link ? (
                <a
                  href={item.link}
                  className="text-white hover:text-amber-500 transition-colors"
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-white">{item.value}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-700">
        <h4 className="text-lg font-semibold mb-3">Connect With Me</h4>
        <p className="text-gray-300">
          Feel free to reach out anytime. I'm always open to discussing new projects, creative ideas, or opportunities
          to be part of your vision.
        </p>
      </div>
    </div>
  )
}
