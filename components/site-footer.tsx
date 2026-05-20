"use client";

import React from "react";

export function SiteFooter({
  className = "w-full bg-gray-100 mt-auto",
}: {
  className?: string;
}) {
  return (
    <footer
      style={{
        background: "#00558a",
        padding: "32px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
      className="site-footer"
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "32px",
          flexWrap: "wrap",
        }}
      >
        <a
          href="#"
          style={{
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "opacity 0.2s",
            letterSpacing: "0.5px",
          }}
        >
          ABOUT US
        </a>
        <a
          href="#"
          style={{
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "opacity 0.2s",
            letterSpacing: "0.5px",
          }}
        >
          TERMS OF USE
        </a>
        <a
          href="#"
          style={{
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "opacity 0.2s",
            letterSpacing: "0.5px",
          }}
        >
          PRIVACY POLICY
        </a>
      </div>

      <div
        style={{
          color: "#ffffff",
          fontSize: "12px",
          textAlign: "center",
        }}
      >
        © OCA 2020. All Rights Reserved.
      </div>

      <a
        href="#"
        style={{
          color: "#ffffff",
          fontSize: "12px",
          fontWeight: "500",
          textDecoration: "none",
          transition: "opacity 0.2s",
          letterSpacing: "0.5px",
        }}
      >
        SITE MAP
      </a>
    </footer>
  );
}
