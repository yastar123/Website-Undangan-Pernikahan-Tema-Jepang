import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  brideNickname: string;
  groomNickname: string;
  onScrollToInvitation: () => void;
}

const HeroSection = ({ brideNickname, groomNickname, onScrollToInvitation }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative sky-gradient">
      <div className="text-center z-20 max-w-2xl mx-auto px-6">
        {/* Japanese ornament */}
        <div className="text-6xl mb-6 animate-gentle-pulse">🌸</div>
        
        <h1 className="font-playfair text-4xl md:text-6xl font-bold text-charcoal mb-4 animate-fade-in-up">
          {brideNickname} & {groomNickname}
        </h1>
        
        <div className="text-charcoal/80 text-lg md:text-xl mb-8 font-noto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Kami mengundang Anda untuk merayakan hari bahagia kami
        </div>
        
        <div className="text-charcoal/70 text-base mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          We cordially invite you to celebrate our wedding day
        </div>
        
        <Button 
          onClick={onScrollToInvitation}
          className="elegant-shadow transition-elegant hover:scale-105 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-noto animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          Buka Undangan
        </Button>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-sakura-pink text-4xl opacity-30 animate-gentle-pulse">
        🌸
      </div>
      <div className="absolute bottom-32 right-16 text-sakura-pink text-3xl opacity-40 animate-gentle-pulse" style={{ animationDelay: '1s' }}>
        🌸
      </div>
      <div className="absolute top-1/3 right-8 text-sakura-pink text-2xl opacity-25 animate-gentle-pulse" style={{ animationDelay: '2s' }}>
        🌸
      </div>
    </section>
  );
};

export default HeroSection;