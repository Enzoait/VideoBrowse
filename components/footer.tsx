"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex items-center justify-center border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4">
      <p>{currentYear} VideoBrowse v.1.0.0</p>
    </footer>
  );
}
