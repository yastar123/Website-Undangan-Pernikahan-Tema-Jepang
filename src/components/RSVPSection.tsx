import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle } from 'lucide-react';
import type { RSVPData } from '@/types/wedding';
import { useToast } from '@/hooks/use-toast';

const RSVPSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    attendance: 1,
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "エラー",
        description: "Mohon masukkan nama lengkap Anda",
        variant: "destructive"
      });
      return;
    }

    const rsvpData: RSVPData = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      attendance: formData.attendance,
      message: formData.message.trim(),
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    const existingRSVPs = JSON.parse(localStorage.getItem('wedding-rsvps') || '[]');
    existingRSVPs.push(rsvpData);
    localStorage.setItem('wedding-rsvps', JSON.stringify(existingRSVPs));

    toast({
      title: "Terima kasih!",
      description: "Konfirmasi kehadiran berhasil dikirim",
    });

    // Reset form
    setFormData({ name: '', attendance: 1, message: '' });
  };

  const handleWhatsAppConfirm = () => {
    const message = encodeURIComponent(
      `Halo! Saya ${formData.name} ingin mengkonfirmasi kehadiran untuk acara pernikahan. Jumlah kehadiran: ${formData.attendance} orang.${formData.message ? ` Pesan: ${formData.message}` : ''}`
    );
    const whatsappUrl = `https://wa.me/6281234567890?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-background" id="rsvp">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mb-4">
            Konfirmasi Kehadiran (RSVP)
          </h2>
          <p className="text-charcoal/70 font-noto">
            Mohon konfirmasi kehadiran Anda
          </p>
        </div>

        <Card className="elegant-shadow">
          <CardHeader>
            <CardTitle className="text-center font-playfair text-2xl text-charcoal">
              Form Konfirmasi Kehadiran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="font-noto font-medium">
                  Nama Lengkap *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama lengkap Anda"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="attendance" className="font-noto font-medium">
                  Jumlah Kehadiran
                </Label>
                <Input
                  id="attendance"
                  type="number"
                  min="0"
                  max="10"
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: parseInt(e.target.value) || 0 })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message" className="font-noto font-medium">
                  Pesan & Ucapan (Opsional)
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tuliskan ucapan dan doa untuk mempelai"
                  className="mt-2"
                  rows={4}
                />
              </div>

              <div className="space-y-3">
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 elegant-shadow"
                >
                  Kirim Konfirmasi
                </Button>
                
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={handleWhatsAppConfirm}
                  className="w-full border-primary text-primary hover:bg-primary/10"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Konfirmasi via WhatsApp
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RSVPSection;