import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings,
  Shield,
  Monitor,
  Power,
  Palette,
  Bell,
  RefreshCw,
  Database,
  Key,
  Globe,
  Calendar,
  Clock,
  User,
  Laptop,
  Zap,
  HardDrive,
  Activity,
  Download,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export const SystemSettings = () => {
  const [settings, setSettings] = useState({
    general: {
      autoStart: true,
      startMinimized: false,
      showNotifications: true,
      checkUpdates: true,
      collectTelemetry: false,
      autoOptimize: true
    },
    performance: {
      enableBoost: true,
      gameMode: false,
      backgroundApps: true,
      powerSaving: false,
      cpuScheduling: 'balanced',
      memoryCompression: true
    },
    monitoring: {
      refreshRate: 1000,
      logData: true,
      alertThresholds: {
        cpu: 80,
        gpu: 85,
        memory: 90,
        temperature: 85
      },
      enableAlerts: true
    },
    security: {
      requireAuth: false,
      autoLock: false,
      encryptLogs: true,
      secureMode: false
    },
    appearance: {
      theme: 'dark',
      accentColor: 'blue',
      showAnimations: true,
      compactMode: false,
      transparency: 80
    }
  });

  const [systemInfo, setSystemInfo] = useState({
    version: '2.1.0',
    buildDate: '2024-01-15',
    lastUpdate: '2024-01-10',
    uptime: '2d 14h 32m',
    installDate: '2023-12-01'
  });

  const updateSetting = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const updateThreshold = (metric: string, value: number[]) => {
    setSettings(prev => ({
      ...prev,
      monitoring: {
        ...prev.monitoring,
        alertThresholds: {
          ...prev.monitoring.alertThresholds,
          [metric]: value[0]
        }
      }
    }));
  };

  const exportSettings = () => {
    console.log('Exporting settings...');
    const settingsBlob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(settingsBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'system-insight-settings.json';
    a.click();
  };

  const resetToDefaults = () => {
    console.log('Resetting to defaults...');
    // Reset logic would go here
  };

  const checkForUpdates = () => {
    console.log('Checking for updates...');
  };

  return (
    <div className="space-y-6">
      {/* Settings Header */}
      <Card className="bg-gradient-tech shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Settings className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-lg">System Settings</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Configure monitoring, performance, and system behavior
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Version {systemInfo.version}</Badge>
              <Button onClick={exportSettings} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={resetToDefaults} variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Laptop className="h-5 w-5 text-primary" />
                  Startup & Behavior
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Start with Windows</p>
                    <p className="text-sm text-muted-foreground">Launch automatically when system starts</p>
                  </div>
                  <Switch
                    checked={settings.general.autoStart}
                    onCheckedChange={(checked) => updateSetting('general', 'autoStart', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Start Minimized</p>
                    <p className="text-sm text-muted-foreground">Start in system tray</p>
                  </div>
                  <Switch
                    checked={settings.general.startMinimized}
                    onCheckedChange={(checked) => updateSetting('general', 'startMinimized', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-Optimize System</p>
                    <p className="text-sm text-muted-foreground">Automatically optimize performance</p>
                  </div>
                  <Switch
                    checked={settings.general.autoOptimize}
                    onCheckedChange={(checked) => updateSetting('general', 'autoOptimize', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-warning" />
                  Notifications & Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show Notifications</p>
                    <p className="text-sm text-muted-foreground">Display system alerts and warnings</p>
                  </div>
                  <Switch
                    checked={settings.general.showNotifications}
                    onCheckedChange={(checked) => updateSetting('general', 'showNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto Check Updates</p>
                    <p className="text-sm text-muted-foreground">Automatically check for new versions</p>
                  </div>
                  <Switch
                    checked={settings.general.checkUpdates}
                    onCheckedChange={(checked) => updateSetting('general', 'checkUpdates', checked)}
                  />
                </div>

                <Button onClick={checkForUpdates} className="w-full" variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Check for Updates Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-warning" />
                  Performance Mode
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Performance Boost</p>
                    <p className="text-sm text-muted-foreground">Enable CPU and GPU boosting</p>
                  </div>
                  <Switch
                    checked={settings.performance.enableBoost}
                    onCheckedChange={(checked) => updateSetting('performance', 'enableBoost', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Game Mode</p>
                    <p className="text-sm text-muted-foreground">Optimize for gaming performance</p>
                  </div>
                  <Switch
                    checked={settings.performance.gameMode}
                    onCheckedChange={(checked) => updateSetting('performance', 'gameMode', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Memory Compression</p>
                    <p className="text-sm text-muted-foreground">Compress unused memory pages</p>
                  </div>
                  <Switch
                    checked={settings.performance.memoryCompression}
                    onCheckedChange={(checked) => updateSetting('performance', 'memoryCompression', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Power className="h-5 w-5 text-accent" />
                  Power Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Background Apps</p>
                    <p className="text-sm text-muted-foreground">Allow apps to run in background</p>
                  </div>
                  <Switch
                    checked={settings.performance.backgroundApps}
                    onCheckedChange={(checked) => updateSetting('performance', 'backgroundApps', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Power Saving Mode</p>
                    <p className="text-sm text-muted-foreground">Reduce power consumption</p>
                  </div>
                  <Switch
                    checked={settings.performance.powerSaving}
                    onCheckedChange={(checked) => updateSetting('performance', 'powerSaving', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <p className="font-medium">CPU Scheduling</p>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant={settings.performance.cpuScheduling === 'performance' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateSetting('performance', 'cpuScheduling', 'performance')}
                    >
                      Performance
                    </Button>
                    <Button
                      variant={settings.performance.cpuScheduling === 'balanced' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateSetting('performance', 'cpuScheduling', 'balanced')}
                    >
                      Balanced
                    </Button>
                    <Button
                      variant={settings.performance.cpuScheduling === 'efficiency' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateSetting('performance', 'cpuScheduling', 'efficiency')}
                    >
                      Efficiency
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Monitoring Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Refresh Rate</span>
                    <span>{settings.monitoring.refreshRate}ms</span>
                  </div>
                  <Slider
                    value={[settings.monitoring.refreshRate]}
                    onValueChange={(value) => updateSetting('monitoring', 'refreshRate', value[0])}
                    min={500}
                    max={5000}
                    step={100}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Log Performance Data</p>
                    <p className="text-sm text-muted-foreground">Save historical performance data</p>
                  </div>
                  <Switch
                    checked={settings.monitoring.logData}
                    onCheckedChange={(checked) => updateSetting('monitoring', 'logData', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Enable Alerts</p>
                    <p className="text-sm text-muted-foreground">Show alerts when thresholds exceeded</p>
                  </div>
                  <Switch
                    checked={settings.monitoring.enableAlerts}
                    onCheckedChange={(checked) => updateSetting('monitoring', 'enableAlerts', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Alert Thresholds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(settings.monitoring.alertThresholds).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize">{key} Warning</span>
                      <span>{value}%</span>
                    </div>
                    <Slider
                      value={[value]}
                      onValueChange={(newValue) => updateThreshold(key, newValue)}
                      min={50}
                      max={95}
                      step={5}
                      className="w-full"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-card shadow-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-accent" />
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Require Authentication</p>
                      <p className="text-sm text-muted-foreground">Require password to access settings</p>
                    </div>
                    <Switch
                      checked={settings.security.requireAuth}
                      onCheckedChange={(checked) => updateSetting('security', 'requireAuth', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Lock</p>
                      <p className="text-sm text-muted-foreground">Lock interface after inactivity</p>
                    </div>
                    <Switch
                      checked={settings.security.autoLock}
                      onCheckedChange={(checked) => updateSetting('security', 'autoLock', checked)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Encrypt Logs</p>
                      <p className="text-sm text-muted-foreground">Encrypt stored performance data</p>
                    </div>
                    <Switch
                      checked={settings.security.encryptLogs}
                      onCheckedChange={(checked) => updateSetting('security', 'encryptLogs', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Collect Telemetry</p>
                      <p className="text-sm text-muted-foreground">Share anonymous usage data</p>
                    </div>
                    <Switch
                      checked={settings.general.collectTelemetry}
                      onCheckedChange={(checked) => updateSetting('general', 'collectTelemetry', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="about" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5 text-primary" />
                  System Insight Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Version</p>
                    <p className="font-medium">{systemInfo.version}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Build Date</p>
                    <p className="font-medium">{systemInfo.buildDate}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Update</p>
                    <p className="font-medium">{systemInfo.lastUpdate}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Uptime</p>
                    <p className="font-medium">{systemInfo.uptime}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">Features:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Hardware Monitoring</Badge>
                    <Badge variant="secondary">Performance Tuning</Badge>
                    <Badge variant="secondary">System Health</Badge>
                    <Badge variant="secondary">Network Analytics</Badge>
                    <Badge variant="secondary">Storage Management</Badge>
                    <Badge variant="secondary">Audio Control</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Hardware Drivers</span>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Up to date
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">System Health</span>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Excellent
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Performance</span>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Optimized
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Security</span>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Protected
                    </Badge>
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  Run Full System Diagnostic
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};