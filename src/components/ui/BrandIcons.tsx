import React from "react";

export function ToolBrandIcon({
  id,
  className = "h-8 w-8",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#38BDF8" strokeWidth="1.6" />
          <path
            d="M4.6 9.5L8.2 19M8.9 8.2L12.1 17.6L15.4 8.2M15.4 8.2C16.7 8.2 17.6 9.1 17.6 10.6C17.6 12.1 16.5 14.3 15.2 18.2"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "woocommerce":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="5"
            width="19"
            height="12.5"
            rx="3.5"
            stroke="#A855F7"
            strokeWidth="1.6"
          />
          <path d="M9.5 17.5L8 20.5L13 17.5" stroke="#A855F7" strokeWidth="1.6" strokeLinejoin="round" />
          <path
            d="M6.2 9.4L7.6 13.4L9.2 10.4L10.8 13.4L12.2 9.4"
            stroke="#E9D5FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="11.4" r="1.5" stroke="#E9D5FF" strokeWidth="1.4" />
          <circle cx="18.3" cy="11.4" r="1.5" stroke="#E9D5FF" strokeWidth="1.4" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 3.2L21 5V19L17.2 20.8L8.5 12.8L4.6 15.8L3 14.7L6.3 12L3 9.3L4.6 8.2L8.5 11.2L17.2 3.2Z"
            stroke="#3B82F6"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M17.2 3.2V20.8" stroke="#60A5FA" strokeWidth="1.5" />
        </svg>
      );
    case "shopify":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 7.5L17.5 6.8L19 19.5L5 20.2L6.5 7.5Z"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 7.2V5.8C9.2 4.3 10.4 3.2 12 3.2C13.6 3.2 14.8 4.3 14.8 5.8V7"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M13.6 11.2C12.7 10.6 10.9 10.7 10.7 11.9C10.5 13.1 13.8 13.1 13.6 14.6C13.4 15.9 11.4 16 10.3 15.3"
            stroke="#A7F3D0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "elementor":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4"
            stroke="#F43F5E"
            strokeWidth="1.6"
          />
          <path d="M8.5 7.5V16.5" stroke="#FDA4AF" strokeWidth="2" strokeLinecap="round" />
          <path d="M12.2 8.2H16" stroke="#FDA4AF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12.2 12H16" stroke="#FDA4AF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12.2 15.8H16" stroke="#FDA4AF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21V12.8H16.2L16.6 9.6H13.5V7.6C13.5 6.67 13.76 6.04 15.09 6.04H16.75V3.18C16.46 3.14 15.48 3.05 14.33 3.05C11.94 3.05 10.3 4.51 10.3 7.2V9.6H7.5V12.8H10.3V21H13.5Z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    default:
      return null;
  }
}
