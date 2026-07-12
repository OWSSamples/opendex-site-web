'use client';

import Link from '@/components/compat/AppLink';
import { motion } from 'framer-motion';

const faqs = [
  {
    title: 'How does Cursor secure my code?',
    content:
      'All code is encrypted with TLS 1.2 in transit and AES 256 at rest, with Privacy Mode enforced by default for Business and Enterprise users ensuring zero data retention of code. We’re SOC2 Type II compliant. Learn more at ',
    link: { href: 'https://trust.cursor.com', label: 'trust.cursor.com' },
  },
  {
    title: 'Do you support on-prem or VPC?',
    content:
      'While we run exclusively on AWS with enterprise-grade security measures and SOC2 Type II compliance, our cloud architecture is designed to match or exceed the performance and security benefits you’d expect from on-premise solutions.',
  },
  {
    title: 'Are there volume discounts?',
    content: 'We currently do not offer volume-based pricing or discounts.',
  },
  {
    title: 'Do you support SSO?',
    content:
      'Yes, companies have access to SAML 2.0 SSO integration with Just-in-Time authentication support.',
  },
  {
    title: 'Should I use the Enterprise or Business plan?',
    content:
      'If you’re interested in a purchase of at least 250 Cursor seats for your organization, then Enterprise provides additional support and billing options. Otherwise, our Business plan offers the exact same product functionality but enables you to get started today.',
  },
  {
    title: 'How does Cursor perform on my codebase?',
    content:
      'Cursor efficiently handles massive codebases with hundreds of thousands of files through smart indexing.',
  },
  {
    title: 'Can you provide security documentation?',
    content: 'Yes, comprehensive security documentation is available at our ',
    link: {
      href: '#',
      label: 'Trust Center',
    },
    link2: {
      href: '#',
      label: 'security FAQ',
    },
  },
  {
    title: "How can I see and manage Cursor's usage in my organization?",
    content:
      'Admins can access usage information and key metrics through the ',
    link: {
      href: '#',
      label: 'Admin Dashboard',
    },
  },
];

// Variants para animación de fade + slide
const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function FaqSection() {
  return (
    <motion.section
      className="bg-black text-white py-16 px-4 sm:px-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl font-bold mb-10"
          variants={cardVariants}
        >
          Frequently asked questions
        </motion.h2>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="bg-neutral-900 rounded-xl p-6 border border-neutral-800"
            >
              <h3 className="text-lg font-semibold mb-2">{faq.title}</h3>
              <p className="text-sm text-neutral-300">
                {faq.content}
                {faq.link && (
                  <Link
                    href={faq.link.href}
                    className="text-blue-400 underline ml-1 hover:text-blue-300"
                  >
                    {faq.link.label}
                  </Link>
                )}
                {faq.link2 && (
                  <>
                    {' and '}
                    <Link
                      href={faq.link2.href}
                      className="text-blue-400 underline hover:text-blue-300"
                    >
                      {faq.link2.label}
                    </Link>
                    .
                  </>
                )}
              </p>
            </motion.div>
          ))}

          {/* Card de contacto */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 md:col-span-1"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-lg font-semibold mb-2">
              Where can I ask more questions?
            </h3>
            <p className="text-sm text-neutral-300 mb-4">
              If you have more questions feel free to email us directly at{' '}
              <a
                href="mailto:enterprise@cursor.com"
                className="text-red-400 underline"
              >
                enterprise@cursor.com
              </a>
              .
            </p>
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button className="button-orb-fill h-8 rounded-[4px] bg-white px-5 text-[13px] font-semibold text-black transition hover:text-white [--button-orb-fill:#111111]">
                Contact Sales
              </button>
              <button className="button-orb-fill h-8 rounded-[4px] border border-white bg-neutral-800 px-5 text-[13px] font-semibold text-white transition hover:text-black [--button-orb-fill:#ffffff]">
                Trust Center
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
