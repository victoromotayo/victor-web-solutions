
const WhatsAppButton = () => {
    const phone = "+2349032783764"; // Replace with your WhatsApp number
  
    const message = encodeURIComponent(
      "Hello Victor, I am interested in your website development services."
    );
  
    return (
      <a
        className="whatsapp-button"
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Victor on WhatsApp"
      >
        <span>◉</span>
        <span className="whatsapp-tooltip">Let's talk on WhatsApp</span>
      </a>
    );
  };
  
  export default WhatsAppButton;
  