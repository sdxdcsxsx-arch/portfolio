'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Search, Download, Calendar, Filter } from 'lucide-react';

type Submission = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  subject: string;
  message: string;
  project_type: string | null;
  submitted_at: string;
};

export default function AdminSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: ''
  });
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/admin');
        return;
      }

      // Fetch submissions
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (error) {
        console.error('Error fetching submissions:', error);
        return;
      }

      setSubmissions(data);
      setLoading(false);
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push('/admin');
      // Force a router refresh to ensure session state is updated
      router.refresh();
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  // Filter and search submissions
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const matchesSearch = searchTerm.toLowerCase() === '' ||
        submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.message.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = filterType === 'all' ||
        submission.project_type === filterType;

      const submissionDate = new Date(submission.submitted_at);
      const matchesDate = (dateRange.start === '' || new Date(dateRange.start) <= submissionDate) &&
        (dateRange.end === '' || new Date(dateRange.end) >= submissionDate);

      return matchesSearch && matchesType && matchesDate;
    });
  }, [submissions, searchTerm, filterType, dateRange]);

  // Export to CSV
  const handleExport = () => {
    const headers = ['Name', 'Email', 'Company', 'Subject', 'Message', 'Project Type', 'Submitted At'];
    const csvContent = [
      headers.join(','),
      ...filteredSubmissions.map(s => [
        `"${s.name}"`,
        `"${s.email}"`,
        `"${s.company || ''}"`,
        `"${s.subject}"`,
        `"${s.message.replace(/"/g, '""')}"`,
        `"${s.project_type || ''}"`,
        `"${new Date(s.submitted_at).toLocaleString()}"`,
      ].join(','))
    ].join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `contact-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">Contact Form Submissions</h1>
          <div className="flex gap-4">
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-card p-4 rounded-lg mb-6 space-y-4">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search submissions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="min-w-[200px]">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Project Types</option>
                <option value="consultation">Consultation</option>
                <option value="leadership">Leadership</option>
                <option value="speaking">Speaking</option>
                <option value="collaboration">Collaboration</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex gap-2 min-w-[200px]">
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {filteredSubmissions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No submissions found matching your criteria
            </div>
          ) : (
            filteredSubmissions.map((submission) => (
            <div
              key={submission.id}
              className="bg-card p-6 rounded-xl shadow-sm border"
            >
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">{submission.name}</h3>
                  <p className="text-muted-foreground">{submission.email}</p>
                  {submission.company && (
                    <p className="text-muted-foreground">{submission.company}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    {new Date(submission.submitted_at).toLocaleString()}
                  </p>
                  {submission.project_type && (
                    <span className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded-full mt-1">
                      {submission.project_type}
                    </span>
                  )}
                </div>
              </div>
              <h4 className="font-medium text-foreground mb-2">{submission.subject}</h4>
              <p className="text-muted-foreground whitespace-pre-wrap">{submission.message}</p>
            </div>
          )))}
        </div>
      </div>
    </div>
  );
}
