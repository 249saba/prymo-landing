"use client";

import React from "react";

const CookiePolicyPage = () => {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-16 pb-[20%] text-white font-urbanist">
      <h1 className="text-3xl font-bold mb-6 text-blue-900">Cookies Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: 3 June 2025</p>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-blue-800">1. Introduction</h2>
        <p>
          This document sets out the Cookies Policy of Prymo Sports App Pty Ltd (ABN 19 685 029 476) (“we”, “us”, or “our”).
          This Cookies Policy applies when you use our website and describes the types of cookies we use, how we use them, and how you can control them.
          We may update this Cookies Policy from time to time by posting an updated copy on our website.
        </p>

        <h2 className="text-xl font-semibold text-blue-800">2. Types of Cookies We Use</h2>
        <p>
          A cookie is a small file stored on your device when you visit a website. We may use several different cookies for website functionality, performance, advertising, and content enhancement. Cookies help us recognize you, remember your preferences, and understand how you interact with our website.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Strictly Necessary Cookies:</strong> Essential for the website to function properly (e.g., remembering data between pages in a session).
          </li>
          <li>
            <strong>Performance Cookies:</strong> Collect information about your use of the website to help us improve services and analyze usage patterns.
          </li>
          <li>
            <strong>Functional Cookies:</strong> Personalize your experience by remembering preferences such as login details or region. Includes security and load balancing cookies.
          </li>
          <li>
            <strong>Advertising Cookies:</strong> Used to provide targeted marketing materials. <span className="italic">[If you do not use these, state: “We do not use advertising cookies.”]</span>
          </li>
          <li>
            <strong>Content Cookies:</strong> Placed by social media plugins or tools to enhance website content. <span className="italic">[If you do not use these, state: “We do not use content cookies.”]</span>
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-blue-800">3. How Long Will Cookies Remain on My Device?</h2>
        <p>
          Cookies may be “persistent” (remain until they expire or are deleted) or “session” (last only for your browsing session).
        </p>

        <h2 className="text-xl font-semibold text-blue-800">4. How Do Third Parties Use Cookies?</h2>
        <p>
          We may use third-party analytics cookies (such as Google Analytics) to collect information about your interaction with our website. <span className="italic">[If you do not use analytics, state: “We do not use third-party analytics cookies.”]</span>
        </p>

        <h2 className="text-xl font-semibold text-blue-800">5. How Do I Control Cookies?</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            You can control and manage cookies through your browser settings, including accepting, filtering, or deleting cookies.
          </li>
          <li>
            Removing or blocking cookies may impact your experience and access to parts of our website.
          </li>
          <li>
            Many third-party advertising services allow you to opt out of their tracking systems.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-blue-800">6. Contact Us</h2>
        <p>
          For further information about our Cookies Policy or practices, please contact us:
          <br />
          <strong>Name:</strong> [insert contact name]
          <br />
          <strong>Email:</strong> <a href="mailto:support@prymosports.com" className="text-blue-600 underline">support@prymosports.com</a>
        </p>
      </section>
    </main>
  );
};

export default CookiePolicyPage;
