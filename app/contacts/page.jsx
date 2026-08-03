"use client";

import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import { SITE_TELEPHONE, SITE_EMAIL, SITE_ADDRESS } from "@/lib/constants";

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ContactsPage() {
  return (
    <div>
      <nav className="text-sm text-gray-600 mb-4">
        <span>
          <Link className="hover:text-blue-500" href="/">
            Головна
          </Link>
        </span>
        <span>
          {" "}
          / <span className="text-gray-600 font-medium">Контакти</span>
        </span>
      </nav>

      <h1 className="text-3xl font-heading mb-8">Контакти</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="flex flex-col items-center text-center border border-gray-200 rounded-2xl px-6 py-8">
          <div className="text-blue-500 mb-3">
            <PhoneIcon />
          </div>
          <p className="font-medium mb-1">Номер телефону</p>
          <a
            href={`tel:${SITE_TELEPHONE}`}
            className="text-gray-600 hover:text-blue-500 transition"
          >
            {SITE_TELEPHONE}
          </a>
        </div>

        <div className="flex flex-col items-center text-center border border-gray-200 rounded-2xl px-6 py-8">
          <div className="text-blue-500 mb-3">
            <MailIcon />
          </div>
          <p className="font-medium mb-1">Email</p>
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="text-gray-600 hover:text-blue-500 transition"
          >
            {SITE_EMAIL}
          </a>
        </div>

        <div className="flex flex-col items-center text-center border border-gray-200 rounded-2xl px-6 py-8">
          <div className="text-blue-500 mb-3">
            <PinIcon />
          </div>
          <p className="font-medium mb-1">Адреса</p>
          <p className="text-gray-600">{SITE_ADDRESS}</p>
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row gap-10">
        <div className="w-full md:w-1/2 overflow-hidden rounded-xl flex justify-center items-center relative min-h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.445269159567!2d30.527348999999997!3d50.451432600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce51c2f6031f%3A0x388cedce1bad34c3!2z0YPQuy4g0JrRgNC10YnQsNGC0LjQuiwgMSwg0JrQuNC10LIsIDAyMDAw!5e0!3m2!1sru!2sua!4v1785739970378!5m2!1sru!2sua"
            width="200%"
            height="200%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="rounded-2xl w-full absolute left-0 right-0 top-0 bottom-0 m-auto"
          ></iframe>
        </div>
        <div className="w-full md:w-1/2 rounded-xl border p-4 md:p-10 bg-gray-100">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}