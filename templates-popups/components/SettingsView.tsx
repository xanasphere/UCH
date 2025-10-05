import { useState } from 'react';
import { Shield, Trash2, Cloud, CheckCircle2, XCircle, Lock, Key } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

interface ExcludedApp {
  id: string;
  name: string;
  icon: string;
  isExcluded: boolean;
  isRecommended?: boolean;
}

export function SettingsView() {
  const [iCloudSyncEnabled, setICloudSyncEnabled] = useState(true);
  const [autoExclusionEnabled, setAutoExclusionEnabled] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'error'>('synced');

  const [excludedApps, setExcludedApps] = useState<ExcludedApp[]>([
    { id: '1', name: '1Password', icon: '🔐', isExcluded: true, isRecommended: true },
    { id: '2', name: 'LastPass', icon: '🔑', isExcluded: true, isRecommended: true },
    { id: '3', name: 'Bitwarden', icon: '🛡️', isExcluded: false, isRecommended: true },
    { id: '4', name: 'Keychain Access', icon: '🔒', isExcluded: true, isRecommended: true },
    { id: '5', name: 'Banking App', icon: '🏦', isExcluded: false },
    { id: '6', name: 'Signal', icon: '💬', isExcluded: false },
  ]);

  const toggleAppExclusion = (appId: string) => {
    setExcludedApps((apps) =>
      apps.map((app) =>
        app.id === appId ? { ...app, isExcluded: !app.isExcluded } : app
      )
    );
  };

  const handleClearData = () => {
    toast.success('Đã xóa toàn bộ lịch sử clipboard');
  };

  const handleRetrySync = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('synced');
      toast.success('Đồng bộ thành công');
    }, 1500);
  };

  const recommendedApps = excludedApps.filter((app) => app.isRecommended);
  const otherApps = excludedApps.filter((app) => !app.isRecommended);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border bg-background">
        <h2 className="mb-1">Cài đặt</h2>
        <p className="text-sm text-muted-foreground">
          Quản lý bảo mật và tùy chỉnh ứng dụng
        </p>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* iCloud Sync */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-[#0D9488]" />
                  <CardTitle>Đồng bộ iCloud</CardTitle>
                </div>
                <Switch
                  checked={iCloudSyncEnabled}
                  onCheckedChange={setICloudSyncEnabled}
                />
              </div>
              <CardDescription>
                Đồng bộ lịch sử clipboard trên tất cả các thiết bị của bạn
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {syncStatus === 'synced' && (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                      <span className="text-sm text-muted-foreground">
                        Đã đồng bộ
                      </span>
                    </>
                  )}
                  {syncStatus === 'syncing' && (
                    <>
                      <div className="h-4 w-4 border-2 border-[#0D9488] border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm text-muted-foreground">
                        Đang đồng bộ...
                      </span>
                    </>
                  )}
                  {syncStatus === 'error' && (
                    <>
                      <XCircle className="h-4 w-4 text-destructive" />
                      <span className="text-sm text-destructive">
                        Lỗi đồng bộ
                      </span>
                    </>
                  )}
                </div>
                {syncStatus === 'error' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRetrySync}
                  >
                    Thử lại
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Security & Privacy */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#0D9488]" />
                <CardTitle>Bảo mật & Quyền riêng tư</CardTitle>
              </div>
              <CardDescription>
                Bảo vệ thông tin nhạy cảm của bạn
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Tự động loại trừ dữ liệu nhạy cảm</Label>
                  <p className="text-sm text-muted-foreground">
                    Tự động phát hiện và không lưu mật khẩu, thẻ tín dụng
                  </p>
                </div>
                <Switch
                  checked={autoExclusionEnabled}
                  onCheckedChange={setAutoExclusionEnabled}
                />
              </div>

              <Separator />

              {/* Excluded Apps */}
              <div className="space-y-3">
                <div>
                  <h4>Ứng dụng bị loại trừ</h4>
                  <p className="text-sm text-muted-foreground">
                    Không lưu nội dung từ các ứng dụng này
                  </p>
                </div>

                {/* Recommended Apps */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Được đề xuất
                    </span>
                  </div>
                  {recommendedApps.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{app.icon}</span>
                        <span className="text-sm">{app.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          Đề xuất
                        </Badge>
                      </div>
                      <Switch
                        checked={app.isExcluded}
                        onCheckedChange={() => toggleAppExclusion(app.id)}
                      />
                    </div>
                  ))}
                </div>

                {/* Other Apps */}
                {otherApps.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs text-muted-foreground">
                      Ứng dụng khác
                    </span>
                    {otherApps.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{app.icon}</span>
                          <span className="text-sm">{app.name}</span>
                        </div>
                        <Switch
                          checked={app.isExcluded}
                          onCheckedChange={() => toggleAppExclusion(app.id)}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Trash2 className="h-5 w-5 text-destructive" />
                <CardTitle>Quản lý dữ liệu</CardTitle>
              </div>
              <CardDescription>
                Xóa lịch sử clipboard của bạn
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Xóa toàn bộ lịch sử
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Bạn có chắc chắn?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Hành động này không thể hoàn tác. Tất cả lịch sử clipboard của bạn
                      sẽ bị xóa vĩnh viễn khỏi tất cả các thiết bị.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Hủy</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleClearData}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      Xóa tất cả
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>

          {/* Pro Features */}
          <Card className="border-[#0D9488] bg-gradient-to-br from-[#0D9488]/5 to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5 text-[#0D9488]" />
                <CardTitle>UCH Pro</CardTitle>
              </div>
              <CardDescription>
                Nâng cấp để mở khóa tất cả tính năng
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  <span className="text-sm">Lưu trữ vô hạn</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  <span className="text-sm">Đồng bộ xuyên suốt thiết bị</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  <span className="text-sm">Tự động hóa mạnh mẽ với Recipes</span>
                </div>
              </div>
              <Button className="w-full bg-[#0D9488] hover:bg-[#0D9488]/90">
                Nâng cấp lên Pro - Chỉ $9.99
              </Button>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <button className="hover:underline">Khôi phục gói đã mua</button>
                <span>•</span>
                <button className="hover:underline">Xem tính năng miễn phí</button>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Notice */}
          <div className="p-4 bg-muted/50 rounded-lg border border-border">
            <p className="text-xs text-muted-foreground">
              <strong>Lưu ý về quyền riêng tư:</strong> UCH không thu thập thông tin cá nhân
              nhận dạng (PII) hoặc dữ liệu nhạy cảm. Tất cả dữ liệu được lưu trữ cục bộ
              trên thiết bị của bạn và chỉ được đồng bộ qua iCloud nếu bạn bật tính năng này.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
