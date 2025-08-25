import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Clock } from 'lucide-react';
import type { WeddingData } from '@/types/wedding';

interface WeddingDetailsProps {
  weddingData: WeddingData;
}

const WeddingDetails = ({ weddingData }: WeddingDetailsProps) => {
  const { bride, groom, events, quotes } = weddingData;

  const openMap = (mapUrl?: string) => {
    if (mapUrl) {
      window.open(mapUrl, '_blank');
    }
  };

  return (
    <section className="py-20 elegant-gradient">
      <div className="max-w-4xl mx-auto px-6">
        {/* Names Section */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mb-8">
            Mempelai
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="elegant-shadow transition-elegant hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className="text-2xl mb-4">👰🏻</div>
                <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-2">
                  {bride.fullName}
                </h3>
                <p className="text-charcoal/70 font-noto">
                  {bride.parents}
                </p>
              </CardContent>
            </Card>
            
            <Card className="elegant-shadow transition-elegant hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className="text-2xl mb-4">🤵🏻</div>
                <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-2">
                  {groom.fullName}
                </h3>
                <p className="text-charcoal/70 font-noto">
                  {groom.parents}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quote Section */}
        <div className="text-center mb-16">
          <Card className="sakura-gradient elegant-shadow">
            <CardContent className="p-8">
              <div className="text-3xl mb-4">💕</div>
              <blockquote className="font-playfair text-xl italic text-charcoal mb-4">
                "{quotes.verse}"
              </blockquote>
              <p className="text-charcoal/80 font-noto">
                {quotes.translation}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Events Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Akad */}
          <Card className="elegant-shadow transition-elegant hover:scale-105">
            <CardContent className="p-8">
              <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-6 text-center">
                Akad Nikah
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-charcoal">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-noto">{events.akad.date}</span>
                </div>
                
                <div className="flex items-center gap-3 text-charcoal">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-noto">{events.akad.time}</span>
                </div>
                
                <div className="flex items-start gap-3 text-charcoal">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold font-noto">{events.akad.location}</div>
                    <div className="text-sm text-charcoal/70 font-noto">{events.akad.address}</div>
                  </div>
                </div>
                
                {events.akad.mapUrl && (
                  <Button 
                    onClick={() => openMap(events.akad.mapUrl)}
                    className="w-full mt-4 bg-primary hover:bg-primary/90"
                  >
                    Buka Peta
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Resepsi */}
          <Card className="elegant-shadow transition-elegant hover:scale-105">
            <CardContent className="p-8">
              <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-6 text-center">
                Resepsi Pernikahan
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-charcoal">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-noto">{events.resepsi.date}</span>
                </div>
                
                <div className="flex items-center gap-3 text-charcoal">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-noto">{events.resepsi.time}</span>
                </div>
                
                <div className="flex items-start gap-3 text-charcoal">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold font-noto">{events.resepsi.location}</div>
                    <div className="text-sm text-charcoal/70 font-noto">{events.resepsi.address}</div>
                  </div>
                </div>
                
                {events.resepsi.mapUrl && (
                  <Button 
                    onClick={() => openMap(events.resepsi.mapUrl)}
                    className="w-full mt-4 bg-primary hover:bg-primary/90"
                  >
                    Buka Peta
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WeddingDetails;