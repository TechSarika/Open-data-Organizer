import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  Info, 
  Home as HomeIcon, 
  Search, 
  Menu, 
  X, 
  ChevronRight,
  Github,
  Twitter,
  Linkedin,
  ExternalLink,
  Bookmark,
  Download,
  Eye,
  ArrowRight,
  Filter,
  Grid,
  List as ListIcon,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  TrendingUp,
  Users,
  FileText,
  Activity,
  Heart,
  GraduationCap,
  Coins,
  Leaf,
  Building2,
  Scale,
  Sprout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

import { MOCK_DATASETS, SOURCE_STATUSES, CHART_DATA_EDUCATION, CHART_DATA_GDP, CHART_DATA_CATEGORIES } from './data/mockData';
import { Dataset, Category, DataFormat, DataSource, LocationLevel } from './types';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Datasets', path: '/datasets', icon: Database },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Database className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-primary leading-none">OpenData</span>
            <span className="text-[10px] text-accent font-medium tracking-widest uppercase">Organizer</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-accent ${location.pathname === link.path ? 'text-accent' : 'text-slate-600'}`}
            >
              {link.name}
            </Link>
          ))}
          <Button size="sm" className="bg-accent hover:bg-accent/90">Get Started</Button>
        </div>

        {/* Mobile Nav Trigger */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-8 mt-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`flex items-center gap-4 text-lg font-medium transition-colors hover:text-accent ${location.pathname === link.path ? 'text-accent' : 'text-slate-600'}`}
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
              <Button className="bg-accent hover:bg-accent/90 w-full">Get Started</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="bg-primary p-1.5 rounded-lg">
              <Database className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-primary">OpenData Organizer</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Empowering citizens and researchers with clean, standardized, and accessible government data for a more informed public.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-200">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-200">
              <Github className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-200">
              <Linkedin className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li><Link to="/datasets" className="hover:text-accent transition-colors">Dataset Catalog</Link></li>
            <li><Link to="/dashboard" className="hover:text-accent transition-colors">Visual Dashboard</Link></li>
            <li><Link to="/api" className="hover:text-accent transition-colors">API Access</Link></li>
            <li><Link to="/docs" className="hover:text-accent transition-colors">Documentation</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6">Resources</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Support</Link></li>
            <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6">SDG Alignment</h4>
          <div className="flex flex-wrap gap-3">
            <div className="bg-[#00689D] text-white p-3 rounded-md w-20 h-20 flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold">SDG 16</span>
              <span className="text-[8px] leading-tight">Peace, Justice & Strong Institutions</span>
            </div>
            <div className="bg-[#19486A] text-white p-3 rounded-md w-20 h-20 flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold">SDG 17</span>
              <span className="text-[8px] leading-tight">Partnerships for the Goals</span>
            </div>
          </div>
        </div>
      </div>
      
      <Separator className="mb-8" />
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <p>© 2026 Open Data Organizer. All rights reserved.</p>
        <p>Developed by R. Lasya Devi & V. Sarika | CSE Department</p>
      </div>
    </div>
  </footer>
);

const CategoryCard = ({ category, icon: Icon, color, onClick }: { category: string, icon: any, color: string, onClick: () => void, key?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    onClick={onClick}
    className="bg-card-bg p-6 rounded-xl cursor-pointer border border-transparent hover:border-accent/20 hover:shadow-lg transition-all flex flex-col items-center text-center gap-3 group"
  >
    <div className={`p-3 rounded-full ${color} text-white group-hover:scale-110 transition-transform`}>
      <Icon className="w-6 h-6" />
    </div>
    <span className="font-semibold text-slate-800">{category}</span>
  </motion.div>
);

const DatasetCard = ({ dataset, viewMode = 'grid' }: { dataset: Dataset, viewMode?: 'grid' | 'list', key?: string }) => {
  const navigate = useNavigate();
  
  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast.success("Dataset saved to bookmarks!");
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast.info(`Preparing your ${dataset.format} download...`);
  };

  if (viewMode === 'list') {
    return (
      <Card 
        className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden group"
        onClick={() => navigate(`/datasets/${dataset.id}`)}
      >
        <div className="flex flex-col md:flex-row items-center p-4 gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-slate-900 group-hover:text-accent transition-colors">{dataset.title}</h3>
              {dataset.isNew && <Badge className="bg-green-500 hover:bg-green-600 text-[10px] h-4 px-1">NEW</Badge>}
            </div>
            <p className="text-slate-500 text-sm line-clamp-1">{dataset.description}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Badge variant="outline" className="text-primary border-primary/20">{dataset.source}</Badge>
            <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-none">{dataset.category}</Badge>
            <Badge variant="secondary" className="text-[10px]">{dataset.format}</Badge>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleBookmark}>
              <Bookmark className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleDownload}>
              <Download className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline" className="h-8">Preview</Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card 
      className="hover:shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col h-full group border-slate-200"
      onClick={() => navigate(`/datasets/${dataset.id}`)}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="text-primary border-primary/20">{dataset.source}</Badge>
          <div className="flex gap-1">
            {dataset.isNew && <Badge className="bg-green-500 hover:bg-green-600 text-[10px] h-4 px-1">NEW</Badge>}
            <Badge variant="secondary" className="text-[10px]">{dataset.format}</Badge>
          </div>
        </div>
        <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-accent transition-colors line-clamp-2 min-h-[3.5rem]">
          {dataset.title}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-xs">
          {dataset.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-4 flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-none text-[10px]">{dataset.category}</Badge>
          <Badge variant="outline" className="text-[10px] text-slate-500">{dataset.location}</Badge>
        </div>
        <div className="flex justify-between items-center text-[10px] text-slate-400">
          <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {dataset.lastUpdated}</span>
          <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {dataset.rowCount.toLocaleString()} records</span>
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex justify-between border-t border-slate-100 bg-slate-50/50 p-3">
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-accent" onClick={handleBookmark}>
            <Bookmark className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-accent" onClick={handleDownload}>
            <Download className="w-4 h-4" />
          </Button>
        </div>
        <Button size="sm" variant="ghost" className="h-8 text-xs gap-1 group-hover:text-accent">
          Preview <Eye className="w-3 h-3" />
        </Button>
      </CardFooter>
    </Card>
  );
};

// --- Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/datasets?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    { name: 'Health', icon: Heart, color: 'bg-red-500' },
    { name: 'Education', icon: GraduationCap, color: 'bg-blue-500' },
    { name: 'Economy', icon: Coins, color: 'bg-green-500' },
    { name: 'Environment', icon: Leaf, color: 'bg-emerald-500' },
    { name: 'Infrastructure', icon: Building2, color: 'bg-orange-500' },
    { name: 'Population', icon: Users, color: 'bg-purple-500' },
    { name: 'Justice', icon: Scale, color: 'bg-slate-700' },
    { name: 'Agriculture', icon: Sprout, color: 'bg-amber-600' },
  ];

  const recentDatasets = MOCK_DATASETS.slice(0, 5);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent"></div>
          <div className="grid grid-cols-12 h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20 aspect-square"></div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Explore. Analyze. Understand <br /> <span className="text-accent">Government Data.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              One platform to search, visualize, and download public datasets from national and local government sources.
            </p>

            <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative mb-12">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" />
                <Input 
                  placeholder="Search datasets... e.g., 'population', 'health', 'education'" 
                  className="pl-12 py-7 text-lg bg-white border-none shadow-2xl rounded-2xl focus-visible:ring-accent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 rounded-xl px-6">
                  Search
                </Button>
              </div>
            </form>

            <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-white/80">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-accent">20+</span>
                <span className="text-xs uppercase tracking-widest font-medium">Datasets</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-accent">10+</span>
                <span className="text-xs uppercase tracking-widest font-medium">Categories</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-accent">5</span>
                <span className="text-xs uppercase tracking-widest font-medium">Gov Sources</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-accent">Weekly</span>
                <span className="text-xs uppercase tracking-widest font-medium">Updates</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Browse by Category</h2>
              <p className="text-slate-500">Quickly find data across various government sectors.</p>
            </div>
            <Button variant="ghost" className="text-accent hover:text-accent/80 font-semibold gap-2" onClick={() => navigate('/datasets')}>
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat) => (
              <CategoryCard 
                key={cat.name} 
                category={cat.name} 
                icon={cat.icon} 
                color={cat.color} 
                onClick={() => navigate(`/datasets?category=${cat.name}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Recently Added Datasets</h2>
              <p className="text-slate-500">Stay updated with the latest public information.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full"><ChevronRight className="w-4 h-4 rotate-180" /></Button>
              <Button variant="outline" size="icon" className="rounded-full"><ChevronRight className="w-4 h-4" /></Button>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
            {recentDatasets.map((dataset) => (
              <div key={dataset.id} className="min-w-[300px] max-w-[350px]">
                <DatasetCard dataset={dataset} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">How It Works</h2>
            <p className="text-slate-500">Our automated pipeline ensures you get the most reliable and usable government data.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            {[
              { title: 'Collect', desc: 'We aggregate data from multiple national and local government portals via APIs and scrapers.', icon: Database },
              { title: 'Clean', desc: 'Our system standardizes formats, handles missing values, and ensures metadata accuracy.', icon: RefreshCw },
              { title: 'Visualize', desc: 'Turn raw numbers into interactive charts, maps, and dashboards for easy understanding.', icon: LayoutDashboard },
            ].map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center relative z-10">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 text-accent">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{i + 1}. {step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-accent rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Ready to dive into the data?</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-10 relative z-10">
              Join thousands of researchers, journalists, and citizens using Open Data Organizer to drive public knowledge.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Button size="lg" className="bg-white text-accent hover:bg-white/90 font-bold px-8" onClick={() => navigate('/datasets')}>
                Explore Datasets
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8" onClick={() => navigate('/dashboard')}>
                View Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CatalogPage = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('q') || '';
  const initialCategory = queryParams.get('category');

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);

  useEffect(() => {
    setSearchQuery(queryParams.get('q') || '');
    const cat = queryParams.get('category');
    if (cat) setSelectedCategories([cat]);
  }, [location.search]);

  const categories: Category[] = ['Health', 'Education', 'Economy', 'Environment', 'Infrastructure', 'Population', 'Justice', 'Agriculture'];
  const formats: DataFormat[] = ['CSV', 'JSON', 'XML', 'Excel'];
  const sources: DataSource[] = ['data.gov', 'Census Bureau', 'WHO', 'World Bank', 'Local Portals'];

  const filteredDatasets = MOCK_DATASETS.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(d.category);
    const matchesFormat = selectedFormats.length === 0 || selectedFormats.includes(d.format);
    const matchesSource = selectedSources.length === 0 || selectedSources.includes(d.source);
    return matchesSearch && matchesCategory && matchesFormat && matchesSource;
  });

  const toggleFilter = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary">Dataset Catalog</h1>
            <p className="text-slate-500">Found {filteredDatasets.length} datasets matching your criteria</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-white">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`rounded-none h-9 w-9 ${viewMode === 'grid' ? 'bg-slate-100 text-accent' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={`rounded-none h-9 w-9 ${viewMode === 'list' ? 'bg-slate-100 text-accent' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <ListIcon className="w-4 h-4" />
              </Button>
            </div>
            <Select defaultValue="recent">
              <SelectTrigger className="w-[180px] h-9 bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="downloaded">Most Downloaded</SelectItem>
                <SelectItem value="alphabetical">Alphabetical</SelectItem>
                <SelectItem value="relevant">Most Relevant</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <div key={cat} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`cat-${cat}`} 
                          checked={selectedCategories.includes(cat)}
                          onCheckedChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                        />
                        <label htmlFor={`cat-${cat}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                          {cat}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Data Format</h4>
                  <div className="space-y-2">
                    {formats.map(fmt => (
                      <div key={fmt} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`fmt-${fmt}`} 
                          checked={selectedFormats.includes(fmt)}
                          onCheckedChange={() => toggleFilter(selectedFormats, setSelectedFormats, fmt)}
                        />
                        <label htmlFor={`fmt-${fmt}`} className="text-sm font-medium leading-none cursor-pointer">
                          {fmt}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Source</h4>
                  <div className="space-y-2">
                    {sources.map(src => (
                      <div key={src} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`src-${src}`} 
                          checked={selectedSources.includes(src)}
                          onCheckedChange={() => toggleFilter(selectedSources, setSelectedSources, src)}
                        />
                        <label htmlFor={`src-${src}`} className="text-sm font-medium leading-none cursor-pointer">
                          {src}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full text-xs"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedFormats([]);
                    setSelectedSources([]);
                    setSearchQuery('');
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Dataset Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input 
                placeholder="Search datasets within catalog..." 
                className="pl-10 bg-white border-slate-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredDatasets.length > 0 ? (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
                {filteredDatasets.map(dataset => (
                  <DatasetCard key={dataset.id} dataset={dataset} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                <Database className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-900">No datasets found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query.</p>
              </div>
            )}
            
            {/* Pagination Mock */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="bg-accent text-white border-accent">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const kpis = [
    { label: 'Total Datasets', value: '23', change: '+2 this week', icon: Database },
    { label: 'Records Processed', value: '1.2M+', change: '+150k monthly', icon: FileText },
    { label: 'Data Refresh', value: 'Today, 6:00 AM', icon: RefreshCw },
    { label: 'Active Sources', value: '7', change: '1 delayed', icon: Activity },
  ];

  const COLORS = ['#2196F3', '#1E3A5F', '#4CAF50', '#FF9800', '#9C27B0', '#F44336', '#607D8B'];

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary">Data Insights Dashboard</h1>
            <p className="text-slate-500">Real-time overview of government data trends and platform health.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-white"><Download className="w-4 h-4" /> Export Report</Button>
            <Button className="bg-accent hover:bg-accent/90 gap-2"><RefreshCw className="w-4 h-4" /> Refresh Data</Button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-400">{kpi.label}</CardTitle>
                <kpi.icon className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{kpi.value}</div>
                {kpi.change && (
                  <p className={`text-[10px] mt-1 font-medium ${kpi.change.includes('delayed') ? 'text-red-500' : 'text-green-500'}`}>
                    {kpi.change}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bar Chart */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold text-primary">Education Enrollment by State (2023)</CardTitle>
                <CardDescription>Percentage of eligible students enrolled in higher education.</CardDescription>
              </div>
              <Select defaultValue="2023">
                <SelectTrigger className="w-[100px] h-8">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CHART_DATA_EDUCATION} layout="vertical" margin={{ left: 40, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={12} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" fill="#2196F3" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Line Chart */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold text-primary">GDP Growth Rate Trend (2015–2024)</CardTitle>
                <CardDescription>Annual percentage growth comparing national vs. state averages.</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">National</Badge>
                <Badge variant="outline" className="bg-accent/5 text-accent border-accent/20">State Avg</Badge>
              </div>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CHART_DATA_GDP}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} unit="%" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Line type="monotone" dataKey="national" stroke="#1E3A5F" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="state" stroke="#2196F3" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pie Chart */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-primary">Dataset Distribution by Category</CardTitle>
              <CardDescription>Proportion of available datasets across different government sectors.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHART_DATA_CATEGORIES}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {CHART_DATA_CATEGORIES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend layout="vertical" align="right" verticalAlign="middle" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Data Freshness Panel */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-primary">Data Freshness Panel</CardTitle>
              <CardDescription>Monitoring the health and update status of integrated data sources.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-xs uppercase tracking-wider font-bold">Source</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-bold">Last Fetched</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-bold">Status</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-bold text-right">Next Update</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SOURCE_STATUSES.map((source) => (
                    <TableRow key={source.name}>
                      <TableCell className="font-medium text-slate-900">{source.name}</TableCell>
                      <TableCell className="text-slate-500 text-xs">{source.lastFetched}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${source.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`}></div>
                          <span className={`text-xs font-medium ${source.status === 'Active' ? 'text-green-600' : 'text-amber-600'}`}>{source.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-slate-500 text-xs">{source.nextUpdate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const DatasetDetailPage = () => {
  const { id } = useLocation().pathname.split('/').pop() as any;
  const navigate = useNavigate();
  const dataset = MOCK_DATASETS.find(d => d.id === id) || MOCK_DATASETS[0];

  const handleBookmark = () => toast.success("Dataset saved to bookmarks!");
  const handleDownload = (fmt: string) => toast.info(`Preparing your ${fmt} download...`);

  // Mock table data
  const tableHeaders = ['State/Region', 'Year', 'Value', 'Unit', 'Growth %', 'Status'];
  const tableRows = [
    ['Maharashtra', '2023', '45.2', 'Units', '+5.2%', 'Verified'],
    ['Tamil Nadu', '2023', '42.8', 'Units', '+4.8%', 'Verified'],
    ['Karnataka', '2023', '40.5', 'Units', '+3.9%', 'Verified'],
    ['Gujarat', '2023', '38.2', 'Units', '+4.1%', 'Verified'],
    ['Kerala', '2023', '36.5', 'Units', '+2.5%', 'Verified'],
    ['Uttar Pradesh', '2023', '34.8', 'Units', '+6.2%', 'Verified'],
    ['West Bengal', '2023', '32.1', 'Units', '+3.1%', 'Verified'],
    ['Rajasthan', '2023', '30.5', 'Units', '+4.5%', 'Verified'],
    ['Punjab', '2023', '28.2', 'Units', '+2.8%', 'Verified'],
    ['Haryana', '2023', '26.5', 'Units', '+3.5%', 'Verified'],
  ];

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <Button variant="ghost" className="mb-6 gap-2 text-slate-500 hover:text-accent" onClick={() => navigate('/datasets')}>
          <ChevronRight className="w-4 h-4 rotate-180" /> Back to Catalog
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant="outline" className="text-primary border-primary/20">{dataset.source}</Badge>
                <Badge className="bg-accent/10 text-accent border-none">{dataset.category}</Badge>
                <Badge variant="secondary">{dataset.format}</Badge>
                <span className="text-xs text-slate-400 ml-auto flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" /> Updated {dataset.lastUpdated}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-primary mb-4">{dataset.title}</h1>
              <p className="text-slate-600 leading-relaxed mb-8">{dataset.description}</p>
              
              <div className="flex flex-wrap gap-3">
                <Button className="bg-accent hover:bg-accent/90 gap-2" onClick={() => handleDownload('CSV')}>
                  <Download className="w-4 h-4" /> Download CSV
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => handleDownload('JSON')}>
                  <Download className="w-4 h-4" /> Download JSON
                </Button>
                <Button variant="ghost" className="gap-2 border border-slate-200">
                  <ExternalLink className="w-4 h-4" /> View Source
                </Button>
                <Button variant="ghost" size="icon" className="border border-slate-200" onClick={handleBookmark}>
                  <Bookmark className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Data Preview Table */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg font-bold text-primary">Data Preview</CardTitle>
                  <span className="text-xs text-slate-500">Showing first 10 of {dataset.rowCount.toLocaleString()} rows</span>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/30">
                      {tableHeaders.map(h => <TableHead key={h} className="text-xs font-bold uppercase tracking-wider">{h}</TableHead>)}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tableRows.map((row, i) => (
                      <TableRow key={i}>
                        {row.map((cell, j) => (
                          <TableCell key={j} className={j === 0 ? 'font-medium' : 'text-slate-600'}>
                            {j === 5 ? <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 text-[10px]">{cell}</Badge> : cell}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="justify-center p-4 bg-slate-50/30 border-t border-slate-100">
                <Button variant="ghost" className="text-accent text-xs font-bold">Show More Records</Button>
              </CardFooter>
            </Card>

            {/* Quick Visualization */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-primary">Quick Visualization</CardTitle>
                <CardDescription>Auto-generated preview based on sample data.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tableRows.map(r => ({ name: r[0], value: parseFloat(r[2]) }))}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                    <YAxis axisLine={false} tickLine={false} fontSize={10} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="value" fill="#2196F3" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Metadata Sidebar */}
          <div className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-400">Metadata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Publisher</h4>
                  <p className="text-sm text-slate-600">{dataset.publisher}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Coverage</h4>
                  <p className="text-sm text-slate-600">{dataset.location}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Time Period</h4>
                  <p className="text-sm text-slate-600">{dataset.timePeriod}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Rows & Columns</h4>
                  <p className="text-sm text-slate-600">{dataset.rowCount.toLocaleString()} rows × {dataset.columnCount} columns</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">License</h4>
                  <p className="text-sm text-slate-600">{dataset.license}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-1">Tags</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {dataset.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm bg-primary text-white">
              <CardHeader>
                <CardTitle className="text-sm font-bold">Need help with this data?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300 mb-4">Our team can help you understand the methodology or provide custom exports.</p>
                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 text-xs">Contact Data Steward</Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Related Datasets */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-primary mb-8">Related Datasets</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_DATASETS.filter(d => d.id !== dataset.id && d.category === dataset.category).slice(0, 3).map(d => (
              <DatasetCard key={d.id} dataset={d} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="pt-24 pb-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-accent/10 text-accent border-none mb-4">OUR MISSION</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Turning Government Data Into Public Knowledge</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Open Data Organizer is a civic-tech initiative dedicated to making government information accessible, understandable, and actionable for every citizen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">Project Overview</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              In an era of digital governance, vast amounts of data are generated every day. However, this data is often siloed, inconsistently formatted, or difficult to find. Open Data Organizer bridges this gap by aggregating datasets from multiple government portals, cleaning them for usability, and providing intuitive visualizations.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Standardized Formats</h4>
                  <p className="text-sm text-slate-500">All data is converted to machine-readable CSV and JSON formats.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Real-time Monitoring</h4>
                  <p className="text-sm text-slate-500">We track source health and update frequency to ensure data freshness.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <h2 className="text-2xl font-bold text-primary mb-6">Technology Stack</h2>
            <div className="grid grid-cols-2 gap-4">
              {['Python', 'Pandas', 'Google Sheets', 'Streamlit', 'Plotly', 'Beautiful Soup', 'Zapier', 'React', 'Tailwind CSS'].map(tech => (
                <div key={tech} className="bg-white p-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="mb-20" />

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'R. Lasya Devi', role: 'Lead Developer', dept: 'CSE, IV-B' },
              { name: 'V. Sarika', role: 'Data Engineer', dept: 'CSE, IV-B' },
            ].map(member => (
              <Card key={member.name} className="border-slate-200 shadow-sm text-center p-8 hover:shadow-md transition-shadow">
                <div className="w-24 h-24 bg-slate-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-1">{member.name}</h3>
                <p className="text-accent font-medium text-sm mb-2">{member.role}</p>
                <p className="text-slate-500 text-xs">{member.dept} | College Name Placeholder</p>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center p-8 bg-slate-50 rounded-2xl border border-slate-100">
            <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Project Mentor</h4>
            <p className="text-xl font-bold text-primary">Mr. P Suresh Kumar</p>
          </div>
        </div>

        <div className="bg-primary text-white p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-bold mb-8">SDG Alignment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#00689D] p-3 rounded-lg font-bold text-xl">16</div>
                <h3 className="font-bold text-lg">Peace, Justice & Strong Institutions</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Promoting the rule of law and ensuring equal access to justice. Our platform enhances transparency and accountability by making public data accessible to all.
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#19486A] p-3 rounded-lg font-bold text-xl">17</div>
                <h3 className="font-bold text-lg">Partnerships for the Goals</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Strengthening the means of implementation and revitalizing the global partnership for sustainable development through data-driven collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/datasets" element={<CatalogPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/datasets/:id" element={<DatasetDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}
