import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Scan, 
  Database, 
  Eye,
  Settings,
  Clock,
  Bug,
  Wifi,
  Lock,
  Trash2,
  Activity,
  Globe,
  FileX,
  ShieldCheck,
  Zap,
  Monitor,
  HardDrive
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { LiveSecurityMonitor } from './LiveSecurityMonitor';
import { AdvancedScanner } from './AdvancedScanner';
import { ThreatAnalyzer } from './ThreatAnalyzer';
import { QuarantineManager } from './QuarantineManager';
import { SecurityReports } from './SecurityReports';

interface ThreatData {
  id: string;
  name: string;
  type: 'spyware' | 'malware' | 'adware' | 'trojan' | 'keylogger';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  detected: Date;
  quarantined: boolean;
}

export const SpywareDetection = () => {
  const { toast } = useToast();
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [realTimeProtection, setRealTimeProtection] = useState(true);
  const [autoQuarantine, setAutoQuarantine] = useState(true);
  const [threats, setThreats] = useState<ThreatData[]>([
    {
      id: '1',
      name: 'Suspicious Registry Entry',
      type: 'spyware',
      severity: 'medium',
      location: 'HKEY_CURRENT_USER\\Software\\Unknown',
      detected: new Date(),
      quarantined: false
    },
    {
      id: '2',
      name: 'Keylogger.exe',
      type: 'keylogger',
      severity: 'critical',
      location: 'C:\\Windows\\Temp\\kl.exe',
      detected: new Date(Date.now() - 3600000),
      quarantined: true
    }
  ]);

  const startScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning process
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setScanProgress(i);
    }
    
    setIsScanning(false);
    
    // Simulate finding new threats
    if (Math.random() > 0.7) {
      const newThreat: ThreatData = {
        id: Date.now().toString(),
        name: 'Suspicious Network Activity',
        type: 'spyware',
        severity: 'high',
        location: 'Network Traffic Monitor',
        detected: new Date(),
        quarantined: false
      };
      
      setThreats(prev => [newThreat, ...prev]);
      
      toast({
        title: "⚠️ Security Alert",
        description: "New spyware detected! Immediate action required.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "✅ Scan Complete",
        description: "No new threats detected. System is secure.",
      });
    }
  };

  const quarantineThreat = (threatId: string) => {
    setThreats(prev => prev.map(threat => 
      threat.id === threatId 
        ? { ...threat, quarantined: true }
        : threat
    ));
    
    toast({
      title: "🛡️ Threat Quarantined",
      description: "Threat has been safely isolated and neutralized.",
    });
  };

  const removeThreat = (threatId: string) => {
    setThreats(prev => prev.filter(threat => threat.id !== threatId));
    
    toast({
      title: "🗑️ Threat Removed",
      description: "Threat has been permanently deleted from system.",
    });
  };

  const startQuickScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Quick scan - faster progress
    for (let i = 0; i <= 100; i += 20) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setScanProgress(i);
    }
    
    setIsScanning(false);
    
    toast({
      title: "⚡ Quick Scan Complete",
      description: "Quick scan completed successfully.",
    });
  };

  const quarantineAllThreats = () => {
    const activeThreats = threats.filter(t => !t.quarantined);
    if (activeThreats.length === 0) return;
    
    setThreats(prev => prev.map(threat => ({ ...threat, quarantined: true })));
    
    toast({
      title: "🛡️ All Threats Quarantined",
      description: `${activeThreats.length} threats have been safely isolated.`,
    });
  };

  const removeAllThreats = () => {
    const quarantinedThreats = threats.filter(t => t.quarantined);
    if (quarantinedThreats.length === 0) return;
    
    setThreats(prev => prev.filter(threat => !threat.quarantined));
    
    toast({
      title: "🗑️ All Quarantined Items Removed",
      description: `${quarantinedThreats.length} threats permanently deleted.`,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-threat-critical text-threat-critical-foreground';
      case 'high': return 'bg-threat-high text-threat-high-foreground';
      case 'medium': return 'bg-threat-medium text-threat-medium-foreground';
      case 'low': return 'bg-threat-low text-threat-low-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'spyware': return <Eye className="w-4 h-4" />;
      case 'malware': return <Bug className="w-4 h-4" />;
      case 'keylogger': return <Lock className="w-4 h-4" />;
      case 'trojan': return <Shield className="w-4 h-4" />;
      case 'adware': return <AlertTriangle className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  // Real-time protection simulation
  useEffect(() => {
    if (!realTimeProtection) return;

    const interval = setInterval(() => {
      if (Math.random() > 0.95) { // 5% chance every 10 seconds
        const suspiciousActivities = [
          'Suspicious registry modification detected',
          'Unknown process accessing sensitive data',
          'Suspicious network connection attempt',
          'Keylogger activity detected',
          'Suspicious file encryption activity'
        ];
        
        toast({
          title: "🚨 Real-time Protection Alert",
          description: suspiciousActivities[Math.floor(Math.random() * suspiciousActivities.length)],
          variant: "destructive",
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [realTimeProtection, toast]);

  const activeThreatCount = threats.filter(t => !t.quarantined).length;
  const criticalThreatCount = threats.filter(t => t.severity === 'critical' && !t.quarantined).length;

  return (
    <div className="space-y-6">
      {/* Live Security Monitor */}
      <LiveSecurityMonitor />

      {/* Security Status Alert */}
      {activeThreatCount > 0 && (
        <Alert className="border-threat-critical bg-threat-critical/10 backdrop-blur-md animate-threat-alert">
          <AlertTriangle className="h-4 w-4 text-threat-critical animate-live-pulse" />
          <AlertDescription className="text-threat-critical">
            <strong>🚨 SECURITY RISK DETECTED!</strong> {activeThreatCount} active threats found. 
            {criticalThreatCount > 0 && ` ${criticalThreatCount} critical threats require immediate attention.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Advanced Security Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-security-foreground">
              <div className="p-2 bg-security-accent/20 rounded-lg animate-glow-pulse">
                <ShieldCheck className="w-5 h-5 text-security-accent" />
              </div>
              Protection Status
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-center">
              <div className="text-3xl font-bold text-live-pulse mb-2">ACTIVE</div>
              <div className="text-sm text-security-muted">Real-time protection enabled</div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-security-foreground">
              <div className="p-2 bg-live-critical/20 rounded-lg">
                <Bug className="w-5 h-5 text-live-critical" />
              </div>
              Threats Detected
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-center">
              <div className="text-3xl font-bold text-live-critical mb-2">{activeThreatCount}</div>
              <div className="text-sm text-security-muted">Requiring attention</div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-security-foreground">
              <div className="p-2 bg-live-pulse/20 rounded-lg">
                <Database className="w-5 h-5 text-live-pulse" />
              </div>
              Quarantined
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-center">
              <div className="text-3xl font-bold text-live-pulse mb-2">{threats.filter(t => t.quarantined).length}</div>
              <div className="text-sm text-security-muted">Safely isolated</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Scan Card */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-security-accent/20 rounded-lg">
              <Scan className="w-5 h-5 text-security-accent" />
            </div>
            Advanced System Scanner
            {isScanning && (
              <Badge className="bg-live-pulse text-black animate-live-pulse ml-auto">
                SCANNING
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-security-foreground">
                Last scan: {new Date().toLocaleString()}
              </p>
              <p className="text-xs text-security-muted">
                {threats.length} threats in database
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={startScan} 
                disabled={isScanning}
                className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
              >
                {isScanning ? <Scan className="w-4 h-4 animate-spin" /> : <Scan className="w-4 h-4" />}
                {isScanning ? 'Deep Scanning...' : 'Full System Scan'}
              </Button>
          <Button 
            variant="outline" 
            onClick={startQuickScan}
            disabled={isScanning}
            className="border-glass-border bg-glass-bg hover:bg-glass-highlight"
          >
            <Zap className="w-4 h-4" />
            Quick Scan
          </Button>
            </div>
          </div>
          
          {isScanning && (
            <div className="space-y-3">
              <div className="relative">
                <Progress value={scanProgress} className="h-3 bg-security-background border border-glass-border" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-security-accent/30 to-transparent animate-scan-line" />
              </div>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="text-center">
                  <FileX className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Files: 15,247</p>
                </div>
                <div className="text-center">
                  <HardDrive className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Registry: 3,421</p>
                </div>
                <div className="text-center">
                  <Monitor className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Processes: 127</p>
                </div>
              </div>
              <p className="text-xs text-security-muted text-center">
                Deep scanning system components... {scanProgress}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="threats" className="space-y-4">
        <TabsList className="grid w-full grid-cols-7 bg-glass-bg border-glass-border backdrop-blur-md">
          <TabsTrigger value="threats" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Active Threats
          </TabsTrigger>
          <TabsTrigger value="quarantine" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Quarantine
          </TabsTrigger>
          <TabsTrigger value="advanced" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Advanced Scan
          </TabsTrigger>
          <TabsTrigger value="analyzer" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            AI Analysis
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Protection Settings
          </TabsTrigger>
          <TabsTrigger value="logs" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Security Logs
          </TabsTrigger>
          <TabsTrigger value="reports" className="data-[state=active]:bg-security-accent data-[state=active]:text-security-accent-foreground">
            Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="threats" className="space-y-4">
          <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-2 text-security-foreground">
                <AlertTriangle className="w-5 h-5 text-live-critical animate-live-pulse" />
                Active Security Threats
                {activeThreatCount > 0 && (
                  <Badge className="bg-live-critical text-white animate-threat-alert">
                    {activeThreatCount} ACTIVE
                  </Badge>
                )}
                {activeThreatCount > 1 && (
                  <Button
                    size="sm"
                    onClick={quarantineAllThreats}
                    className="bg-security-accent hover:bg-security-accent/90 ml-auto"
                  >
                    <Shield className="w-4 h-4 mr-1" />
                    Quarantine All
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              {threats.filter(t => !t.quarantined).length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-live-pulse mx-auto mb-4 animate-live-pulse" />
                  <p className="text-live-pulse font-medium text-lg">System Secure</p>
                  <p className="text-security-muted text-sm">No active threats detected</p>
                  <div className="mt-4 p-3 bg-glass-bg rounded-lg border border-glass-border">
                    <p className="text-xs text-security-muted">Last deep scan: {new Date().toLocaleString()}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {threats.filter(t => !t.quarantined).map((threat) => (
                    <div key={threat.id} className="relative overflow-hidden flex items-center justify-between p-4 bg-glass-bg rounded-lg border border-glass-border hover:border-live-critical/50 transition-all">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${threat.severity === 'critical' ? 'bg-live-critical/20 animate-threat-alert' : 'bg-security-accent/20'}`}>
                          {getTypeIcon(threat.type)}
                        </div>
                        <div>
                          <p className="font-medium text-security-foreground">{threat.name}</p>
                          <p className="text-xs text-security-muted">{threat.location}</p>
                          <p className="text-xs text-live-warning">Detected: {threat.detected.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getSeverityColor(threat.severity)}>
                          {threat.severity.toUpperCase()}
                        </Badge>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => quarantineThreat(threat.id)}
                            className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
                          >
                            <Shield className="w-4 h-4 mr-1" />
                            Quarantine
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => removeThreat(threat.id)}
                            className="shadow-shadow-glow-danger"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {threat.severity === 'critical' && (
                        <div className="absolute inset-0 border-2 border-live-critical/30 rounded-lg animate-threat-alert pointer-events-none" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <AdvancedScanner />
        </TabsContent>

        <TabsContent value="quarantine" className="space-y-4">
          <QuarantineManager />
        </TabsContent>

        <TabsContent value="analyzer" className="space-y-4">
          <ThreatAnalyzer />
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card className="bg-security-card border-security-border">
            <CardHeader>
              <CardTitle className="text-security-foreground">Protection Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-security-foreground">Real-time Protection</p>
                  <p className="text-sm text-security-muted">Monitor system activity in real-time</p>
                </div>
                <Switch 
                  checked={realTimeProtection} 
                  onCheckedChange={setRealTimeProtection}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-security-foreground">Auto Quarantine</p>
                  <p className="text-sm text-security-muted">Automatically isolate detected threats</p>
                </div>
                <Switch 
                  checked={autoQuarantine} 
                  onCheckedChange={setAutoQuarantine}
                />
              </div>

              <div className="space-y-3">
                <p className="font-medium text-security-foreground">Scheduled Scans</p>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm">Daily</Button>
                  <Button variant="outline" size="sm" className="bg-security-accent text-security-accent-foreground">Weekly</Button>
                  <Button variant="outline" size="sm">Monthly</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card className="bg-security-card border-security-border">
            <CardHeader>
              <CardTitle className="text-security-foreground">Security Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: '2 minutes ago', event: 'Real-time scan completed', type: 'info' },
                  { time: '15 minutes ago', event: 'Threat quarantined: Keylogger.exe', type: 'success' },
                  { time: '1 hour ago', event: 'Suspicious registry entry detected', type: 'warning' },
                  { time: '3 hours ago', event: 'System scan initiated', type: 'info' },
                ].map((log, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded">
                    <Clock className="w-4 h-4 text-security-muted" />
                    <div className="flex-1">
                      <p className="text-sm text-security-foreground">{log.event}</p>
                      <p className="text-xs text-security-muted">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <SecurityReports />
        </TabsContent>
      </Tabs>
    </div>
  );
};