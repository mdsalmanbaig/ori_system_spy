import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Thermometer,
  Zap,
  AlertTriangle,
  CheckCircle,
  Activity,
  Shield,
  Battery,
  Fan,
  Cpu,
  MemoryStick
} from 'lucide-react';

export const SystemHealth = () => {
  const [healthData, setHealthData] = useState({
    overall: 92,
    temperatures: {
      cpu: 72,
      gpu: 68,
      motherboard: 45,
      nvme: 52
    },
    voltages: {
      cpu: 1.25,
      memory: 1.35,
      '12v': 12.08,
      '5v': 5.02,
      '3.3v': 3.31
    },
    fans: {
      cpu: 1850,
      case1: 1200,
      case2: 1150,
      gpu: 2100
    },
    power: {
      consumption: 245,
      efficiency: 87,
      battery: 85,
      charging: false
    },
    motherboard: {
      model: 'ASUS ROG STRIX Z690-E',
      bios: 'Version 2.18.1234',
      chipset: 'Intel Z690',
      status: 'Healthy'
    }
  });

  const [alerts, setAlerts] = useState([
    { type: 'info', message: 'System performance is optimal', timestamp: new Date() },
    { type: 'warning', message: 'CPU temperature slightly elevated', timestamp: new Date(Date.now() - 300000) }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHealthData(prev => ({
        ...prev,
        temperatures: {
          cpu: Math.floor(Math.random() * 15) + 65,
          gpu: Math.floor(Math.random() * 10) + 60,
          motherboard: Math.floor(Math.random() * 10) + 40,
          nvme: Math.floor(Math.random() * 8) + 48
        },
        fans: {
          cpu: Math.floor(Math.random() * 300) + 1700,
          case1: Math.floor(Math.random() * 200) + 1100,
          case2: Math.floor(Math.random() * 200) + 1100,
          gpu: Math.floor(Math.random() * 400) + 1900
        },
        power: {
          ...prev.power,
          consumption: Math.floor(Math.random() * 50) + 220,
          battery: Math.floor(Math.random() * 10) + 80
        }
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getTemperatureStatus = (temp: number) => {
    if (temp < 60) return { color: 'text-accent', variant: 'secondary' as const };
    if (temp < 80) return { color: 'text-warning', variant: 'outline' as const };
    return { color: 'text-destructive', variant: 'destructive' as const };
  };

  const runSystemDiagnostic = () => {
    console.log('Running comprehensive system diagnostic...');
  };

  const runStressTest = () => {
    console.log('Starting system stress test...');
  };

  return (
    <div className="space-y-6">
      {/* System Health Overview */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              System Health Overview
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-lg px-3 py-1">
                Overall Score: {healthData.overall}%
              </Badge>
              <Button variant="outline" size="sm" onClick={runSystemDiagnostic}>
                Run Diagnostic
              </Button>
              <Button variant="outline" size="sm" onClick={runStressTest}>
                Stress Test
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <CheckCircle className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">System Status</p>
              <p className="font-bold text-accent">Healthy</p>
            </div>
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <Thermometer className="h-8 w-8 text-warning mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Avg Temperature</p>
              <p className="font-bold">59°C</p>
            </div>
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Power Draw</p>
              <p className="font-bold">{healthData.power.consumption}W</p>
            </div>
            <div className="text-center p-4 bg-muted/20 rounded-lg">
              <Activity className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Uptime</p>
              <p className="font-bold">2d 14h 32m</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperatures */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-temp" />
              System Temperatures
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(healthData.temperatures).map(([component, temp]) => {
              const status = getTemperatureStatus(temp);
              return (
                <div key={component} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-muted-foreground" />
                    <span className="capitalize font-medium">{component}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${status.color}`}>{temp}°C</span>
                    <Badge variant={status.variant} className="text-xs">
                      {temp < 60 ? 'Normal' : temp < 80 ? 'Warm' : 'Hot'}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Fan Speeds */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Fan className="h-5 w-5 text-primary" />
              Fan Speeds
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(healthData.fans).map(([fan, rpm]) => (
              <div key={fan} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Fan className="h-4 w-4 text-muted-foreground" />
                  <span className="capitalize font-medium">{fan} Fan</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{rpm} RPM</span>
                  <Badge variant="secondary" className="text-xs">
                    {rpm > 2000 ? 'High' : rpm > 1500 ? 'Medium' : 'Low'}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Voltages */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-warning" />
              System Voltages
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(healthData.voltages).map(([rail, voltage]) => (
              <div key={rail} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-muted-foreground" />
                  <span className="uppercase font-medium">{rail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{voltage}V</span>
                  <Badge variant="secondary" className="text-xs">Normal</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Power & Battery */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Battery className="h-5 w-5 text-accent" />
              Power Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Power Consumption</span>
              <span className="font-bold">{healthData.power.consumption}W</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">PSU Efficiency</span>
              <span className="font-bold">{healthData.power.efficiency}%</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Battery Level</span>
                <span className="font-bold">{healthData.power.battery}%</span>
              </div>
              <Progress value={healthData.power.battery} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {healthData.power.charging ? 'Charging' : 'On battery power'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Motherboard Info */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MemoryStick className="h-5 w-5 text-primary" />
            Motherboard Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Model</p>
              <p className="font-medium">{healthData.motherboard.model}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">BIOS Version</p>
              <p className="font-medium">{healthData.motherboard.bios}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Chipset</p>
              <p className="font-medium">{healthData.motherboard.chipset}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <Badge variant="secondary">{healthData.motherboard.status}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            System Alerts & Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                {alert.type === 'warning' ? (
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">
                    {alert.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};