import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Users,
  Globe,
  Database
} from 'lucide-react';

interface SecurityReport {
  id: string;
  title: string;
  date: Date;
  type: 'daily' | 'weekly' | 'monthly';
  status: 'generated' | 'pending' | 'error';
  size: string;
  threats: number;
  scans: number;
}

export const SecurityReports = () => {
  const [reports, setReports] = useState<SecurityReport[]>([
    {
      id: '1',
      title: 'Weekly Security Summary',
      date: new Date(),
      type: 'weekly',
      status: 'generated',
      size: '2.4 MB',
      threats: 12,
      scans: 47
    },
    {
      id: '2',
      title: 'Daily Activity Report',
      date: new Date(Date.now() - 86400000),
      type: 'daily',
      status: 'generated',
      size: '856 KB',
      threats: 3,
      scans: 8
    },
    {
      id: '3',
      title: 'Monthly Compliance Report',
      date: new Date(Date.now() - 7 * 86400000),
      type: 'monthly',
      status: 'pending',
      size: '0 KB',
      threats: 0,
      scans: 0
    }
  ]);

  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = async (type: 'daily' | 'weekly' | 'monthly') => {
    setIsGenerating(true);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newReport: SecurityReport = {
      id: Date.now().toString(),
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Security Report`,
      date: new Date(),
      type,
      status: 'generated',
      size: `${Math.random() * 5 + 1}`.slice(0, 3) + ' MB',
      threats: Math.floor(Math.random() * 20),
      scans: Math.floor(Math.random() * 50) + 10
    };

    setReports(prev => [newReport, ...prev]);
    setIsGenerating(false);
  };

  const downloadReport = (reportId: string) => {
    console.log(`Downloading report ${reportId}`);
    // Simulate download
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'generated': return 'text-live-pulse';
      case 'pending': return 'text-live-warning';
      case 'error': return 'text-live-critical';
      default: return 'text-security-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'generated': return <CheckCircle className="w-4 h-4 text-live-pulse" />;
      case 'pending': return <Clock className="w-4 h-4 text-live-warning animate-spin" />;
      case 'error': return <AlertTriangle className="w-4 h-4 text-live-critical" />;
      default: return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'daily': return 'bg-live-pulse/20 text-live-pulse';
      case 'weekly': return 'bg-security-accent/20 text-security-accent';
      case 'monthly': return 'bg-live-warning/20 text-live-warning';
      default: return 'bg-security-muted/20 text-security-muted';
    }
  };

  // Mock statistics
  const stats = {
    totalThreats: 127,
    blockedToday: 23,
    scansCompleted: 89,
    systemUptime: '99.7%'
  };

  return (
    <div className="space-y-6">
      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Shield className="w-8 h-8 text-live-critical mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">{stats.totalThreats}</div>
            <div className="text-sm text-security-muted">Total Threats Blocked</div>
            <div className="flex items-center justify-center mt-2 text-xs text-live-pulse">
              <TrendingDown className="w-3 h-3 mr-1" />
              12% this week
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Activity className="w-8 h-8 text-security-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">{stats.blockedToday}</div>
            <div className="text-sm text-security-muted">Blocked Today</div>
            <div className="flex items-center justify-center mt-2 text-xs text-live-warning">
              <TrendingUp className="w-3 h-3 mr-1" />
              5% increase
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <BarChart3 className="w-8 h-8 text-live-pulse mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">{stats.scansCompleted}</div>
            <div className="text-sm text-security-muted">Scans Completed</div>
            <div className="flex items-center justify-center mt-2 text-xs text-live-pulse">
              <CheckCircle className="w-3 h-3 mr-1" />
              All successful
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Clock className="w-8 h-8 text-live-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">{stats.systemUptime}</div>
            <div className="text-sm text-security-muted">System Uptime</div>
            <div className="flex items-center justify-center mt-2 text-xs text-live-pulse">
              <TrendingUp className="w-3 h-3 mr-1" />
              Excellent
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-security-accent/20 rounded-lg">
              <FileText className="w-5 h-5 text-security-accent" />
            </div>
            Generate Security Report
            {isGenerating && (
              <Badge className="bg-live-pulse text-black animate-live-pulse ml-auto">
                GENERATING
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => generateReport('daily')}
              disabled={isGenerating}
              className="h-16 flex flex-col items-center justify-center bg-glass-bg border border-glass-border hover:border-security-accent/50 hover:bg-glass-highlight"
              variant="outline"
            >
              <Calendar className="w-5 h-5 mb-1 text-security-accent" />
              <span className="text-security-foreground">Daily Report</span>
              <span className="text-xs text-security-muted">Last 24 hours</span>
            </Button>
            
            <Button
              onClick={() => generateReport('weekly')}
              disabled={isGenerating}
              className="h-16 flex flex-col items-center justify-center bg-glass-bg border border-glass-border hover:border-security-accent/50 hover:bg-glass-highlight"
              variant="outline"
            >
              <BarChart3 className="w-5 h-5 mb-1 text-security-accent" />
              <span className="text-security-foreground">Weekly Report</span>
              <span className="text-xs text-security-muted">Last 7 days</span>
            </Button>
            
            <Button
              onClick={() => generateReport('monthly')}
              disabled={isGenerating}
              className="h-16 flex flex-col items-center justify-center bg-glass-bg border border-glass-border hover:border-security-accent/50 hover:bg-glass-highlight"
              variant="outline"
            >
              <PieChart className="w-5 h-5 mb-1 text-security-accent" />
              <span className="text-security-foreground">Monthly Report</span>
              <span className="text-xs text-security-muted">Last 30 days</span>
            </Button>
          </div>

          {isGenerating && (
            <div className="mt-4 space-y-2">
              <Progress value={75} className="h-2 bg-security-background border border-glass-border" />
              <p className="text-center text-security-muted text-sm">
                Analyzing security data and generating report...
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Report History */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <Database className="w-5 h-5 text-security-accent" />
            Report History
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3">
            {reports.map((report) => (
              <div 
                key={report.id}
                className="flex items-center justify-between p-4 bg-glass-bg rounded-lg border border-glass-border hover:border-security-accent/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-security-accent/20 rounded-lg">
                    <FileText className="w-4 h-4 text-security-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-security-foreground">{report.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-security-muted">
                        {report.date.toLocaleDateString()} • {report.size}
                      </p>
                      <Badge className={getTypeColor(report.type)}>
                        {report.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-xs text-security-muted">
                      <span>{report.threats} threats analyzed</span>
                      <span>{report.scans} scans included</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {getStatusIcon(report.status)}
                    <span className={`text-sm font-medium ${getStatusColor(report.status)}`}>
                      {report.status.toUpperCase()}
                    </span>
                  </div>
                  {report.status === 'generated' && (
                    <Button
                      size="sm"
                      onClick={() => downloadReport(report.id)}
                      className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Summary */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <CheckCircle className="w-5 h-5 text-live-pulse" />
            Compliance Status
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {[
                { name: 'Data Protection', score: 98, status: 'compliant' },
                { name: 'Access Control', score: 95, status: 'compliant' },
                { name: 'Audit Logging', score: 87, status: 'warning' },
                { name: 'Incident Response', score: 92, status: 'compliant' }
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-security-foreground">{item.name}</span>
                    <span className={item.status === 'compliant' ? 'text-live-pulse' : 'text-live-warning'}>
                      {item.score}%
                    </span>
                  </div>
                  <Progress 
                    value={item.score} 
                    className="h-2 bg-security-background border border-glass-border"
                  />
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-glass-bg rounded-lg border border-glass-border">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-live-pulse" />
                  <span className="text-sm font-medium text-live-pulse">Overall Compliance</span>
                </div>
                <div className="text-2xl font-bold text-security-foreground">93%</div>
                <p className="text-xs text-security-muted mt-1">
                  Meeting industry standards for cybersecurity
                </p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-security-foreground">Next Audit</p>
                <p className="text-sm text-security-muted">Scheduled for March 15, 2024</p>
                <div className="flex items-center gap-2 text-xs text-live-pulse">
                  <Clock className="w-3 h-3" />
                  45 days remaining
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};