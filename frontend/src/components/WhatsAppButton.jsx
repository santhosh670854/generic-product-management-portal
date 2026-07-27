import React from 'react';

function WhatsAppButton({ phone = '+1234567890', message = 'Hello, I have a question about a product.' }) {
  const href = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="fixed right-4 bottom-6 z-50 rounded-full bg-emerald-500 p-3 shadow-lg hover:scale-105">
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M20.52 3.48A11.87 11.87 0 0 0 12 .5C5.65.5.99 4.72.41 10.62a11.3 11.3 0 0 0 1.63 7.05L.5 23.5l5.9-1.58a11.3 11.3 0 0 0 6.66 2.02h.01c6.36 0 11.02-4.22 11.6-10.12.58-5.9-3.08-10.12-9.08-10.12zM12 21.5h-.01c-1.9 0-3.76-.5-5.34-1.43l-.38-.22-3.5.94.94-3.41-.25-.36A9.13 9.13 0 0 1 2 10.62c.46-4.66 4.55-7.95 9.99-7.95 5.53 0 9.52 3.24 9.06 7.9-.45 4.65-4.54 7.95-10.05 7.95z"/></svg>
    </a>
  );
}

export default WhatsAppButton;
