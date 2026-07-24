import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import announcementImg from '../announcement/image.png';
import './AnnouncementPopup.css';

const AnnouncementPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('announcementShown');
    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('announcementShown', 'true');
      }, 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <div className="announcement-overlay" onClick={closePopup}>
      <div className="announcement-modal" onClick={(e) => e.stopPropagation()}>
        <button className="announcement-close" onClick={closePopup} aria-label="Close announcement">
          <X size={22} />
        </button>
        <a
          href="https://wa.me/919788812111?text=Hi%2C%20I%20would%20like%20to%20book%20a%20FREE%20offline%20demo%20class%20at%20Toppers%20Academy."
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={announcementImg} alt="Toppers Academy - Free Offline Demo Classes for 7 Days" className="announcement-img" />
        </a>
      </div>
    </div>
  );
};

export default AnnouncementPopup;
