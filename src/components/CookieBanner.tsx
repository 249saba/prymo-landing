"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const COOKIE_KEY = "prymo_cookie_consent";

function setCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
}

function getCookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getCookie(COOKIE_KEY);
    if (!consent) setVisible(true);
  }, []);

  const handleConsent = (value: string) => {
    setCookie(COOKIE_KEY, value, 150);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 flex justify-center">
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg max-w-2xl w-full mx-4 mb-6 p-6 flex flex-col items-center">
        <h2 className="text-lg font-bold mb-2 text-blue-900">Cookies</h2>
        <p className="text-sm text-gray-700 mb-4 text-center">
          We only use essential cookies necessary for this website to function, such as remembering your cookie consent choice. No personal, marketing, or tracking data is stored in cookies.
          <br />
          <Link href="/cookie-policy" className="text-blue-600 underline ml-1">
            View our Cookie Policy
          </Link>
        </p>
        <div className="flex gap-4">
          <button
            className="bg-blue-700 text-white px-5 py-2 rounded font-semibold hover:bg-blue-800 transition"
            onClick={() => handleConsent("accepted")}
          >
            Accept All Cookies
          </button>
          <button
            className="bg-gray-300 text-gray-800 px-5 py-2 rounded font-semibold hover:bg-gray-400 transition"
            onClick={() => handleConsent("rejected")}
          >
            Reject All Cookies
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
