import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  Activity, 
  Zap,
  Globe,
  HardDrive,
  Network,
  Lock,
  Bug
} from 'lucide-react';

interface LiveThreat {
  id: string;
  type: 'spyware' | 'malware' | 'phishing' | 'suspicious';
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  timestamp: Date;
  status: 'active' | 'blocked' | 'investigating';
}

export const LiveSecurityMonitor = () => {
  const [liveThreats, setLiveThreats] = useState<LiveThreat[]>([]);
  const [securityScore, setSecurityScore] = useState(98);
  const [activeScans, setActiveScans] = useState(3);
  const [blockedAttempts, setBlockedAttempts] = useState(147);

  // Simulate live threat detection
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const threatTypes = ['spyware', 'malware', 'phishing', 'suspicious'] as const;
        const severities = ['low', 'medium', 'high', 'critical'] as const;
        const sources = [
          'Network Traffic',
          'File System Monitor',
          'Registry Watcher',
          'Process Monitor',
          'Web Protection',
          'Email Shield'
        ];

        const newThreat: LiveThreat = {
          id: Date.now().toString(),
          type: threatTypes[Math.floor(Math.random() * threatTypes.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          source: sources[Math.floor(Math.random() * sources.length)],
          timestamp: new Date(),
          status: Math.random() > 0.3 ? 'blocked' : 'investigating'
        };

        setLiveThreats(prev => [newThreat, ...prev.slice(0, 9)]);
        setBlockedAttempts(prev => prev + 1);
        
        // Adjust security score based on threat severity
        const scoreImpact = newThreat.severity === 'critical' ? -2 : 
                           newThreat.severity === 'high' ? -1 : 0;
        setSecurityScore(prev => Math.max(75, prev + scoreImpact));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getThreatIcon = (type: string) => {
    switch (type) {
      case 'spyware': return <Eye className="w-4 h-4" />;
      case 'malware': return <Bug className="w-4 h-4" />;
      case 'phishing': return <Globe className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-live-critical text-white animate-threat-alert';
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-live-warning text-black';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'blocked': return 'text-live-pulse';
      case 'investigating': return 'text-live-warning';
      case 'active': return 'text-live-critical';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Security Score */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-live-pulse/20 rounded-lg animate-live-pulse">
              <Shield className="w-5 h-5 text-live-pulse" />
            </div>
            Security Score
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-live-pulse mb-2">{securityScore}%</div>
            <Progress 
              value={securityScore} 
              className="h-3 bg-security-background border border-glass-border"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-2 bg-glass-bg rounded-lg border border-glass-border">
              <div className="text-live-pulse font-semibold">{activeScans}</div>
              <div className="text-security-muted">Active Scans</div>
            </div>
            <div className="text-center p-2 bg-glass-bg rounded-lg border border-glass-border">
              <div className="text-live-pulse font-semibold">{blockedAttempts}</div>
              <div className="text-security-muted">Blocked Today</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Protection Status */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-live-pulse/20 rounded-lg animate-glow-pulse">
              <Activity className="w-5 h-5 text-live-pulse" />
            </div>
            Live Protection
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-3">
          {[
            { name: 'Real-time Scanning', status: 'active' },
            { name: 'Web Protection', status: 'active' },
            { name: 'Email Shield', status: 'active' },
            { name: 'Network Monitor', status: 'active' },
          ].map((service, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-glass-bg rounded-lg border border-glass-border">
              <span className="text-security-foreground text-sm">{service.name}</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-live-pulse rounded-full animate-live-pulse" />
                <span className="text-live-pulse text-xs font-medium">ACTIVE</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* System Resources */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-security-accent/20 rounded-lg">
              <Zap className="w-5 h-5 text-security-accent" />
            </div>
            System Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-3">
          {[
            { name: 'CPU Usage', value: 12, icon: <Activity className="w-4 h-4" /> },
            { name: 'Memory', value: 8, icon: <HardDrive className="w-4 h-4" /> },
            { name: 'Network', value: 15, icon: <Network className="w-4 h-4" /> },
          ].map((resource, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-security-foreground">
                  {resource.icon}
                  {resource.name}
                </div>
                <span className="text-security-accent font-medium">{resource.value}%</span>
              </div>
              <Progress 
                value={resource.value} 
                className="h-2 bg-security-background border border-glass-border"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Live Threat Feed */}
      <Card className="lg:col-span-3 relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-live-critical/20 rounded-lg animate-live-pulse">
              <AlertTriangle className="w-5 h-5 text-live-critical" />
            </div>
            Live Threat Detection Feed
            <Badge className="bg-live-pulse text-black animate-live-pulse ml-auto">
              LIVE
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {liveThreats.length === 0 ? (
              <div className="text-center py-8">
                <Lock className="w-12 h-12 text-live-pulse mx-auto mb-2 animate-live-pulse" />
                <p className="text-live-pulse font-medium">System Secure</p>
                <p className="text-security-muted text-sm">No threats detected</p>
              </div>
            ) : (
              liveThreats.map((threat) => (
                <div 
                  key={threat.id} 
                  className="flex items-center justify-between p-3 bg-glass-bg rounded-lg border border-glass-border hover:border-security-accent/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${threat.severity === 'critical' ? 'bg-live-critical/20' : 'bg-security-accent/20'}`}>
                      {getThreatIcon(threat.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-security-foreground capitalize">{threat.type} Detected</p>
                        <Badge className={getSeverityColor(threat.severity)}>
                          {threat.severity}
                        </Badge>
                      </div>
                      <p className="text-xs text-security-muted">{threat.source} • {threat.timestamp.toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${getStatusColor(threat.status)}`}>
                      {threat.status.toUpperCase()}
                    </div>
                    {threat.status === 'blocked' && (
                      <div className="text-xs text-live-pulse">✓ Neutralized</div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};