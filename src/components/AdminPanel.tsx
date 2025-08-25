import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, Users, LogOut, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { WeddingData, RSVPData, AdminCredentials } from '@/types/wedding';

interface AdminPanelProps {
  isLoggedIn: boolean;
  onLogin: (success: boolean) => void;
  onLogout: () => void;
  weddingData: WeddingData;
  onUpdateWeddingData: (data: WeddingData) => void;
}

const AdminPanel = ({ isLoggedIn, onLogin, onLogout, weddingData, onUpdateWeddingData }: AdminPanelProps) => {
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [editData, setEditData] = useState<WeddingData>(weddingData);
  const [rsvps, setRSVPs] = useState<RSVPData[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (isLoggedIn) {
      const savedRSVPs = JSON.parse(localStorage.getItem('wedding-rsvps') || '[]');
      setRSVPs(savedRSVPs);
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check credentials from localStorage
    const savedCreds: AdminCredentials = JSON.parse(
      localStorage.getItem('admin-credentials') || 
      '{"email":"admin@wedding.jp","password":"sakura2024"}'
    );
    
    if (loginForm.email === savedCreds.email && loginForm.password === savedCreds.password) {
      onLogin(true);
      toast({
        title: "ログイン成功",
        description: "管理者パネルにようこそ",
      });
    } else {
      toast({
        title: "ログイン失敗",
        description: "メールアドレスまたはパスワードが間違っています",
        variant: "destructive"
      });
    }
  };

  const handleSaveChanges = () => {
    onUpdateWeddingData(editData);
    localStorage.setItem('wedding-data', JSON.stringify(editData));
    toast({
      title: "保存完了",
      description: "変更が保存されました",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md elegant-shadow">
          <CardHeader>
            <CardTitle className="text-center font-playfair text-2xl text-charcoal">
              管理者ログイン
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="admin@wedding.jp"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="password">パスワード</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="パスワードを入力"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                ログイン
              </Button>
            </form>
            
            <div className="mt-4 text-sm text-charcoal/60 text-center">
              <p>デフォルト:</p>
              <p>Email: admin@wedding.jp</p>
              <p>Password: sakura2024</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-playfair text-3xl font-bold text-charcoal">
            管理者パネル
          </h1>
          <Button onClick={onLogout} variant="outline" className="gap-2">
            <LogOut className="w-4 h-4" />
            ログアウト
          </Button>
        </div>

        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              設定
            </TabsTrigger>
            <TabsTrigger value="rsvps" className="gap-2">
              <Users className="w-4 h-4" />
              RSVP ({rsvps.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>結婚式情報編集</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Bride & Groom Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">花嫁情報</h3>
                    <div>
                      <Label>ニックネーム</Label>
                      <Input
                        value={editData.bride.name}
                        onChange={(e) => setEditData({
                          ...editData,
                          bride: { ...editData.bride, name: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>フルネーム</Label>
                      <Input
                        value={editData.bride.fullName}
                        onChange={(e) => setEditData({
                          ...editData,
                          bride: { ...editData.bride, fullName: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>両親名</Label>
                      <Input
                        value={editData.bride.parents}
                        onChange={(e) => setEditData({
                          ...editData,
                          bride: { ...editData.bride, parents: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">花婿情報</h3>
                    <div>
                      <Label>ニックネーム</Label>
                      <Input
                        value={editData.groom.name}
                        onChange={(e) => setEditData({
                          ...editData,
                          groom: { ...editData.groom, name: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>フルネーム</Label>
                      <Input
                        value={editData.groom.fullName}
                        onChange={(e) => setEditData({
                          ...editData,
                          groom: { ...editData.groom, fullName: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>両親名</Label>
                      <Input
                        value={editData.groom.parents}
                        onChange={(e) => setEditData({
                          ...editData,
                          groom: { ...editData.groom, parents: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                </div>

                {/* Events Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">アカド</h3>
                    <div>
                      <Label>日付</Label>
                      <Input
                        value={editData.events.akad.date}
                        onChange={(e) => setEditData({
                          ...editData,
                          events: {
                            ...editData.events,
                            akad: { ...editData.events.akad, date: e.target.value }
                          }
                        })}
                      />
                    </div>
                    <div>
                      <Label>時間</Label>
                      <Input
                        value={editData.events.akad.time}
                        onChange={(e) => setEditData({
                          ...editData,
                          events: {
                            ...editData.events,
                            akad: { ...editData.events.akad, time: e.target.value }
                          }
                        })}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">レセプション</h3>
                    <div>
                      <Label>日付</Label>
                      <Input
                        value={editData.events.resepsi.date}
                        onChange={(e) => setEditData({
                          ...editData,
                          events: {
                            ...editData.events,
                            resepsi: { ...editData.events.resepsi, date: e.target.value }
                          }
                        })}
                      />
                    </div>
                    <div>
                      <Label>時間</Label>
                      <Input
                        value={editData.events.resepsi.time}
                        onChange={(e) => setEditData({
                          ...editData,
                          events: {
                            ...editData.events,
                            resepsi: { ...editData.events.resepsi, time: e.target.value }
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>

                {/* Quotes */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">引用文</h3>
                  <div>
                    <Label>聖句</Label>
                    <Textarea
                      value={editData.quotes.verse}
                      onChange={(e) => setEditData({
                        ...editData,
                        quotes: { ...editData.quotes, verse: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label>翻訳</Label>
                    <Textarea
                      value={editData.quotes.translation}
                      onChange={(e) => setEditData({
                        ...editData,
                        quotes: { ...editData.quotes, translation: e.target.value }
                      })}
                    />
                  </div>
                </div>

                <Button onClick={handleSaveChanges} className="w-full">
                  変更を保存
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rsvps">
            <Card>
              <CardHeader>
                <CardTitle>RSVP一覧</CardTitle>
              </CardHeader>
              <CardContent>
                {rsvps.length === 0 ? (
                  <p className="text-center text-charcoal/60 py-8">
                    まだRSVPがありません
                  </p>
                ) : (
                  <div className="space-y-4">
                    {rsvps.map((rsvp) => (
                      <Card key={rsvp.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">{rsvp.name}</h4>
                              <p className="text-sm text-charcoal/70">
                                出席人数: {rsvp.attendance}人
                              </p>
                              {rsvp.message && (
                                <p className="text-sm mt-2 text-charcoal/80">
                                  "{rsvp.message}"
                                </p>
                              )}
                            </div>
                            <div className="text-xs text-charcoal/60">
                              {new Date(rsvp.timestamp).toLocaleDateString('ja-JP')}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;