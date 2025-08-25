import { useState, useEffect, useRef } from 'react';
import SakuraAnimation from '@/components/SakuraAnimation';
import HeroSection from '@/components/HeroSection';
import WeddingDetails from '@/components/WeddingDetails';
import RSVPSection from '@/components/RSVPSection';
import GiftSection from '@/components/GiftSection';
import MusicPlayer from '@/components/MusicPlayer';
import type { WeddingData } from '@/types/wedding';

const defaultWeddingData: WeddingData = {
  bride: {
    name: "Sari",
    fullName: "Sari Indah Permata",
    parents: "Bapak Budi Santoso & Ibu Ratna Sari"
  },
  groom: {
    name: "Andi",
    fullName: "Andi Pratama Wijaya",
    parents: "Bapak Surya Wijaya & Ibu Dewi Lestari"
  },
  events: {
    akad: {
      date: "Sabtu, 15 April 2024",
      time: "08:00 - 10:00 WIB",
      location: "Masjid Al-Hikmah",
      address: "Jl. Sakura Raya No. 123, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Masjid+Al-Hikmah+Jakarta"
    },
    resepsi: {
      date: "Sabtu, 15 April 2024",
      time: "11:00 - 15:00 WIB", 
      location: "Grand Ballroom Hotel Sakura",
      address: "Jl. Melati Indah No. 456, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Hotel+Sakura+Jakarta"
    }
  },
  quotes: {
    verse: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya.",
    translation: "And among His signs is that He created for you from yourselves mates that you may find tranquility in them."
  },
  gallery: {
    couplePhotos: []
  },
  gifts: {
    bankName: "Bank Mandiri",
    accountNumber: "1234567890",
    accountName: "Andi Pratama Wijaya"
  },
  music: {
    title: "Niji",
    artist: "Masaki Suda",
    autoplay: false
  }
};

const Index = () => {
  const [weddingData, setWeddingData] = useState<WeddingData>(defaultWeddingData);
  const invitationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load wedding data from localStorage
    const savedData = localStorage.getItem('wedding-data');
    if (savedData) {
      setWeddingData(JSON.parse(savedData));
    } else {
      // Save default data to localStorage
      localStorage.setItem('wedding-data', JSON.stringify(defaultWeddingData));
    }
  }, []);

  const scrollToInvitation = () => {
    invitationRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <SakuraAnimation />
      
      <HeroSection 
        brideNickname={weddingData.bride.name}
        groomNickname={weddingData.groom.name}
        onScrollToInvitation={scrollToInvitation}
      />
      
      <div ref={invitationRef}>
        <WeddingDetails weddingData={weddingData} />
      </div>
      
      <RSVPSection />
      
      <GiftSection gifts={weddingData.gifts} />
      
      <MusicPlayer 
        musicUrl={weddingData.music.url}
        title={weddingData.music.title}
        artist={weddingData.music.artist}
        autoplay={weddingData.music.autoplay}
      />
      
      {/* Footer */}
      <footer className="bg-charcoal text-pearl-white py-8 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-2xl mb-4">🌸</div>
          <p className="font-playfair text-lg mb-2">
            {weddingData.bride.name} & {weddingData.groom.name}
          </p>
          <p className="text-sm opacity-80 font-noto">
            Terima kasih atas kehadiran dan doa restu Anda
          </p>
          <div className="mt-4 text-xs opacity-60">
            <a href="/admin" className="hover:opacity-80 transition-opacity">
              Admin Login
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
