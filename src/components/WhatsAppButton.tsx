"use client";

export default function WhatsAppButton() {
  const phone = "919876543210"; // Placeholder — replace with actual number
  const message = encodeURIComponent(
    "Hi Prince Editing Studio! I'd like to discuss a video editing project."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <path d="M16.004 2.667A13.24 13.24 0 0 0 2.76 15.91a13.13 13.13 0 0 0 1.778 6.622L2.667 29.333l6.99-1.833A13.24 13.24 0 0 0 16.004 29.333 13.334 13.334 0 1 0 16.004 2.667Zm0 24.284a10.89 10.89 0 0 1-5.558-1.518l-.398-.237-4.13 1.083 1.1-4.02-.26-.415a10.88 10.88 0 0 1-1.672-5.82 10.95 10.95 0 1 1 10.918 10.927Zm5.993-8.19c-.328-.165-1.945-.96-2.247-1.07-.302-.11-.522-.164-.742.165-.22.328-.852 1.07-1.045 1.29-.192.22-.385.247-.714.082-.328-.164-1.387-.511-2.641-1.63-.976-.87-1.635-1.944-1.827-2.272-.192-.329-.02-.507.145-.67.148-.148.328-.385.493-.578.164-.192.22-.329.328-.549.11-.22.055-.412-.027-.577-.083-.165-.742-1.79-1.017-2.45-.268-.643-.54-.556-.742-.566l-.632-.01a1.21 1.21 0 0 0-.878.412c-.302.329-1.153 1.127-1.153 2.748s1.18 3.187 1.345 3.407c.165.22 2.324 3.546 5.63 4.973.786.34 1.4.543 1.879.695.79.25 1.508.215 2.076.13.633-.094 1.945-.795 2.22-1.563.274-.769.274-1.428.192-1.564-.083-.137-.302-.22-.632-.384Z" />
      </svg>
    </a>
  );
}
