import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Wifi,
  Globe,
  Download,
  Upload,
  Activity,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export const NetworkMonitor = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [networkStats, setNetworkStats] = useState({
    interface: 'Wi-Fi 6E',
    status: 'Connected',
    signal: 95,
    download: 125.3,
    upload: 45.7,
    ping: 12,
    totalDownload: 2.4,
    totalUpload: 0.8,
    apps: [
      { name: 'Chrome', download: 45.2, upload: 12.3, connections: 12 },
      { name: 'Steam', download: 32.1, upload: 2.1, connections: 3 },
      { name: 'Discord', download: 8.5, upload: 15.2, connections: 4 },
      { name: 'Spotify', download: 12.4, upload: 0.5, connections: 2 },
      { name: 'System', download: 5.1, upload: 3.2, connections: 8 }
    ]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setNetworkStats(prev => ({
        ...prev,
        download: Number((prev.download + (Math.random() - 0.5) * 20).toFixed(1)),
        upload: Number((prev.upload + (Math.random() - 0.5) * 10).toFixed(1)),
        ping: Math.floor(Math.random() * 10) + 8,
        totalDownload: Number((prev.totalDownload + Math.random() * 0.1).toFixed(1)),
        totalUpload: Number((prev.totalUpload + Math.random() * 0.05).toFixed(1)),
        apps: prev.apps.map(app => ({
          ...app,
          download: Number((app.download + (Math.random() - 0.5) * 5).toFixed(1)),
          upload: Number((app.upload + (Math.random() - 0.5) * 2).toFixed(1))
        }))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const runSpeedTest = () => {
    // Simulate speed test
    console.log('Running speed test...');
  };

  return (
    <div className="space-y-6">
      {/* Network Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connection Status</CardTitle>
            <Wifi className="h-4 w-4 text-network" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-lg font-bold">{networkStats.status}</span>
            </div>
            <p className="text-sm text-muted-foreground">{networkStats.interface}</p>
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Signal Strength</span>
                <span>{networkStats.signal}%</span>
              </div>
              <Progress value={networkStats.signal} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Download Speed</CardTitle>
            <Download className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent mb-2">
              {networkStats.download} Mbps
            </div>
            <p className="text-sm text-muted-foreground">
              Total: {networkStats.totalDownload} GB today
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upload Speed</CardTitle>
            <Upload className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary mb-2">
              {networkStats.upload} Mbps
            </div>
            <p className="text-sm text-muted-foreground">
              Total: {networkStats.totalUpload} GB today
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Speed Test & Controls */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Network Diagnostics
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                Ping: {networkStats.ping}ms
              </Badge>
              <Button variant="outline" size="sm" onClick={runSpeedTest}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Speed Test
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Latency</p>
              <p className="text-2xl font-bold">{networkStats.ping}ms</p>
              <Badge variant="secondary" className="mt-2">Excellent</Badge>
            </div>
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Jitter</p>
              <p className="text-2xl font-bold">2ms</p>
              <Badge variant="secondary" className="mt-2">Good</Badge>
            </div>
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Packet Loss</p>
              <p className="text-2xl font-bold">0%</p>
              <Badge variant="secondary" className="mt-2">Perfect</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Per-Application Network Usage */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Network Usage by Application
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {networkStats.apps.map((app, index) => (
              <div key={app.name} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="w-8 text-xs">
                    {index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium">{app.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {app.connections} active connections
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      Down
                    </p>
                    <p className="font-medium text-accent">{app.download} Mbps</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground flex items-center gap-1">
                      <Upload className="h-3 w-3" />
                      Up
                    </p>
                    <p className="font-medium text-primary">{app.upload} Mbps</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};