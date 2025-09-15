import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '../components/ThemeToggle';
import { Users, LogOut, MapPin, Calendar, Clock, FileText } from 'lucide-react';

const CandidateDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const dashboardRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.from(dashboardRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out"
    });

    tl.from(cardsRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.4");
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const activities = [
    {
      title: "Profile Completed",
      description: "Your profile is 100% complete",
      time: "Today",
      status: "completed"
    },
    {
      title: "Application Submitted",
      description: "Your trucking license application has been submitted",
      time: "2 days ago",
      status: "pending"
    },
    {
      title: "Document Verification",
      description: "Identity documents are being verified",
      time: "3 days ago",
      status: "in-progress"
    }
  ];

  const upcomingTasks = [
    {
      title: "Medical Examination",
      description: "Required medical checkup for trucking license",
      date: "2024-01-15",
      priority: "high"
    },
    {
      title: "Driving Test",
      description: "Practical driving test for heavy vehicles",
      date: "2024-01-20",
      priority: "medium"
    },
    {
      title: "Safety Training",
      description: "Complete safety training course",
      date: "2024-01-25",
      priority: "low"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Candidate Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome back, {user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div ref={dashboardRef} className="container mx-auto px-4 py-8">
        {/* Profile Summary */}
        <Card ref={addToRefs} className="mb-8 border-border/50">
          <CardHeader>
            <CardTitle>Profile Summary</CardTitle>
            <CardDescription>Your current status and progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full w-fit mx-auto mb-2">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold">Profile Status</h3>
                <Badge variant="outline" className="mt-1 bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">Complete</Badge>
              </div>
              <div className="text-center">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full w-fit mx-auto mb-2">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold">Application Status</h3>
                <Badge variant="outline" className="mt-1 bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800">Under Review</Badge>
              </div>
              <div className="text-center">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full w-fit mx-auto mb-2">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-sm text-muted-foreground mt-1">Europe Region</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card ref={addToRefs} className="border-border/50">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest activities and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border/30">
                    <div className={`p-2 rounded-full ${
                      activity.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                      activity.status === 'pending' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                      'bg-blue-100 dark:bg-blue-900/20'
                    }`}>
                      <div className={`h-2 w-2 rounded-full ${
                        activity.status === 'completed' ? 'bg-green-600' :
                        activity.status === 'pending' ? 'bg-yellow-600' :
                        'bg-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card ref={addToRefs} className="border-border/50">
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
              <CardDescription>Tasks that require your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTasks.map((task, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border border-border/50">
                    <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{task.title}</h4>
                        <Badge 
                          variant={task.priority === 'high' ? 'destructive' : 
                                  task.priority === 'medium' ? 'default' : 'secondary'}
                        >
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">Due: {task.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card ref={addToRefs} className="cursor-pointer hover:shadow-lg transition-shadow border-border/50 hover:border-primary/30">
            <CardHeader className="text-center">
              <CardTitle>Update Profile</CardTitle>
              <CardDescription>Modify your personal information</CardDescription>
            </CardHeader>
          </Card>

          <Card ref={addToRefs} className="cursor-pointer hover:shadow-lg transition-shadow border-border/50 hover:border-primary/30">
            <CardHeader className="text-center">
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>Submit required documentation</CardDescription>
            </CardHeader>
          </Card>

          <Card ref={addToRefs} className="cursor-pointer hover:shadow-lg transition-shadow border-border/50 hover:border-primary/30">
            <CardHeader className="text-center">
              <CardTitle>Schedule Test</CardTitle>
              <CardDescription>Book your driving examination</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;