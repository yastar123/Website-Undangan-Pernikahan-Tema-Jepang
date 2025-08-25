import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gift, Copy, QrCode } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { WeddingData } from '@/types/wedding';

interface GiftSectionProps {
  gifts: WeddingData['gifts'];
}

const GiftSection = ({ gifts }: GiftSectionProps) => {
  const { toast } = useToast();

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(gifts.accountNumber);
    toast({
      title: "Berhasil disalin!",
      description: "Nomor rekening telah disalin ke clipboard",
    });
  };

  return (
    <section className="py-20 sakura-gradient">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mb-4">
            Amplop Digital
          </h2>
          <p className="text-charcoal/70 font-noto">
            Bagi yang ingin memberikan hadiah, dapat menggunakan rekening berikut
          </p>
        </div>

        <div className="space-y-6">
          {/* Bank Transfer */}
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-playfair text-xl text-charcoal">
                <Gift className="w-5 h-5 text-primary" />
                Transfer Bank
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-sky-light/50 p-4 rounded-lg">
                <div className="space-y-2 text-charcoal font-noto">
                  <div className="flex justify-between">
                    <span className="font-medium">Bank:</span>
                    <span>{gifts.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">No. Rekening:</span>
                    <span className="font-mono">{gifts.accountNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Atas Nama:</span>
                    <span>{gifts.accountName}</span>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={copyAccountNumber}
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10"
              >
                <Copy className="w-4 h-4 mr-2" />
                Salin Nomor Rekening
              </Button>
            </CardContent>
          </Card>

          {/* QRIS */}
          {gifts.qrisUrl && (
            <Card className="elegant-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-playfair text-xl text-charcoal">
                  <QrCode className="w-5 h-5 text-primary" />
                  QRIS
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="bg-sky-light/50 p-6 rounded-lg mb-4">
                  <img 
                    src={gifts.qrisUrl} 
                    alt="QRIS Code" 
                    className="w-48 h-48 mx-auto object-contain"
                  />
                </div>
                <p className="text-sm text-charcoal/70 font-noto">
                  Scan QR Code untuk pembayaran
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="text-center mt-8">
          <p className="text-charcoal/60 font-noto text-sm italic">
            "Kehadiran Anda adalah hadiah terindah bagi kami"
          </p>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;