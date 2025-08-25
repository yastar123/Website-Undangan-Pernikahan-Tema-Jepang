export interface WeddingData {
  bride: {
    name: string;
    fullName: string;
    parents: string;
  };
  groom: {
    name: string;
    fullName: string;
    parents: string;
  };
  events: {
    akad: {
      date: string;
      time: string;
      location: string;
      address: string;
      mapUrl?: string;
    };
    resepsi: {
      date: string;
      time: string;
      location: string;
      address: string;
      mapUrl?: string;
    };
  };
  quotes: {
    verse: string;
    translation: string;
  };
  gallery: {
    heroImage?: string;
    couplePhotos: string[];
  };
  gifts: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    qrisUrl?: string;
  };
  music: {
    url?: string;
    title: string;
    artist: string;
    autoplay: boolean;
  };
}

export interface RSVPData {
  id: string;
  name: string;
  attendance: number;
  message?: string;
  timestamp: string;
}

export interface AdminCredentials {
  email: string;
  password: string;
}