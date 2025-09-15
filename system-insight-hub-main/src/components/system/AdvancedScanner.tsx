import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { 
  Scan, 
  HardDrive, 
  Globe, 
  FileX, 
  Shield, 
  Bug,
  Eye,
  Activity,
  Database,
  Clock,
  Zap,
  Settings
} from 'lucide-react';

export const AdvancedScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanTypes, setScanTypes] = useState({
    quickScan: true,
    fullScan: false,
    rootkitScan: true,
    registryScan: true,
    memoryScan: true,
    networkScan: false,
    behaviorScan: true
  });

  const scanOptions = [
    {
      key: 'quickScan',
      name: 'Quick Scan',
      description: 'Scan common threat locations',
      icon: <Zap className="w-4 h-4" />,
      time: '2-5 minutes'
    },
    {
      key: 'fullScan',
      name: 'Full System Scan',
      description: 'Complete system analysis',
      icon: <HardDrive className="w-4 h-4" />,
      time: '30-60 minutes'
    },
    {
      key: 'rootkitScan',
      name: 'Rootkit Detection',
      description: 'Deep system-level threats',
      icon: <Bug className="w-4 h-4" />,
      time: '10-15 minutes'
    },
    {
      key: 'registryScan',
      name: 'Registry Analysis',
      description: 'Windows registry threats',
      icon: <Database className="w-4 h-4" />,
      time: '5-10 minutes'
    },
    {
      key: 'memoryScan',
      name: 'Memory Scan',
      description: 'Active process analysis',
      icon: <Activity className="w-4 h-4" />,
      time: '3-7 minutes'
    },
    {
      key: 'networkScan',
      name: 'Network Monitor',
      description: 'Network traffic analysis',
      icon: <Globe className="w-4 h-4" />,
      time: 'Continuous'
    },
    {
      key: 'behaviorScan',
      name: 'Behavior Analysis',
      description: 'AI-powered threat detection',
      icon: <Eye className="w-4 h-4" />,
      time: 'Real-time'
    }
  ];

  const startAdvancedScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const enabledScans = Object.entries(scanTypes).filter(([_, enabled]) => enabled);
    const totalSteps = enabledScans.length * 20;
    
    for (let i = 0; i <= totalSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setScanProgress((i / totalSteps) * 100);
    }
    
    setIsScanning(false);
  };

  const toggleScanType = (key: keyof typeof scanTypes) => {
    setScanTypes(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getEstimatedTime = () => {
    const enabled = Object.entries(scanTypes).filter(([_, enabled]) => enabled);
    if (enabled.length === 1 && enabled[0][0] === 'quickScan') return '2-5 minutes';
    if (enabled.some(([key]) => key === 'fullScan')) return '30-60 minutes';
    return '10-20 minutes';
  };

  return (
    <div className="space-y-6">
      {/* Scan Configuration */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-security-accent/20 rounded-lg">
              <Settings className="w-5 h-5 text-security-accent" />
            </div>
            Advanced Scan Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scanOptions.map((option) => (
              <div 
                key={option.key}
                className="flex items-center justify-between p-4 bg-glass-bg rounded-lg border border-glass-border hover:border-security-accent/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-security-accent/20 rounded-lg">
                    {option.icon}
                  </div>
                  <div>
                    <p className="font-medium text-security-foreground">{option.name}</p>
                    <p className="text-xs text-security-muted">{option.description}</p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {option.time}
                    </Badge>
                  </div>
                </div>
                <Switch
                  checked={scanTypes[option.key as keyof typeof scanTypes]}
                  onCheckedChange={() => toggleScanType(option.key as keyof typeof scanTypes)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Scan Controls */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-live-pulse/20 rounded-lg animate-live-pulse">
              <Scan className="w-5 h-5 text-live-pulse" />
            </div>
            Scan Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-security-foreground">
                {Object.values(scanTypes).filter(Boolean).length} scan types selected
              </p>
              <p className="text-sm text-security-muted">
                Estimated time: {getEstimatedTime()}
              </p>
            </div>
            <Button
              onClick={startAdvancedScan}
              disabled={isScanning || Object.values(scanTypes).every(v => !v)}
              className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
            >
              {isScanning ? (
                <>
                  <Scan className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  Start Advanced Scan
                </>
              )}
            </Button>
          </div>

          {isScanning && (
            <div className="space-y-3">
              <div className="relative">
                <Progress value={scanProgress} className="h-4 bg-security-background border border-glass-border" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-security-accent/30 to-transparent animate-scan-line" />
              </div>
              <div className="grid grid-cols-4 gap-4 text-xs">
                <div className="text-center p-2 bg-glass-bg rounded border border-glass-border">
                  <FileX className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Files Scanned</p>
                  <p className="text-security-foreground font-mono">24,573</p>
                </div>
                <div className="text-center p-2 bg-glass-bg rounded border border-glass-border">
                  <Database className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Registry Keys</p>
                  <p className="text-security-foreground font-mono">5,241</p>
                </div>
                <div className="text-center p-2 bg-glass-bg rounded border border-glass-border">
                  <Activity className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Processes</p>
                  <p className="text-security-foreground font-mono">147</p>
                </div>
                <div className="text-center p-2 bg-glass-bg rounded border border-glass-border">
                  <Globe className="w-4 h-4 mx-auto mb-1 text-security-accent" />
                  <p className="text-security-muted">Network Cons</p>
                  <p className="text-security-foreground font-mono">23</p>
                </div>
              </div>
              <p className="text-center text-security-muted text-sm">
                Advanced threat analysis in progress... {Math.round(scanProgress)}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scan History */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <Clock className="w-5 h-5 text-security-accent" />
            Recent Scan History
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3">
            {[
              { type: 'Full System Scan', time: '2 hours ago', threats: 0, status: 'complete' },
              { type: 'Quick Scan', time: '6 hours ago', threats: 2, status: 'complete' },
              { type: 'Rootkit Scan', time: '1 day ago', threats: 1, status: 'complete' },
              { type: 'Memory Scan', time: '2 days ago', threats: 0, status: 'complete' },
            ].map((scan, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-glass-bg rounded-lg border border-glass-border">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${scan.threats > 0 ? 'bg-live-warning' : 'bg-live-pulse'}`} />
                  <div>
                    <p className="font-medium text-security-foreground">{scan.type}</p>
                    <p className="text-xs text-security-muted">{scan.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={scan.threats > 0 ? 'bg-live-warning text-black' : 'bg-live-pulse text-black'}>
                    {scan.threats} threats
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};