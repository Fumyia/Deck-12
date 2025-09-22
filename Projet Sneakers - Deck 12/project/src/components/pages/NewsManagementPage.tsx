import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Calendar, User, Tag, Eye } from 'lucide-react';
import { useUser } from '../UserContext';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  image: string;
  date: string;
  featured: boolean;
  published: boolean;
}

interface NewsManagementPageProps {
  onNavigate: (page: string) => void;
}

const NewsManagementPage: React.FC<NewsManagementPageProps> = ({ onNavigate }) => {
  const { user } = useUser();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Product Launch',
    image: '',
    featured: false,
    published: true
  });

  const categories = ['Product Launch', 'Community', 'Behind the Scenes', 'Culture', 'Tips & Tricks'];

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = () => {
    const savedArticles = localStorage.getItem('newsArticles');
    if (savedArticles) {
      setArticles(JSON.parse(savedArticles));
    } else {
      // Initialize with demo articles
      const demoArticles: NewsArticle[] = [
        {
          id: '1',
          title: "New Pro Model Drop: Street Legend Collection",
          excerpt: "Three new colorways from our most requested pro skater collaborations are finally here. Limited quantities available.",
          content: "We're excited to announce the launch of our Street Legend Collection, featuring three exclusive colorways developed in collaboration with our sponsored pro skaters. Each shoe has been tested extensively on the streets and in skate parks worldwide.\n\nThe collection includes:\n- Midnight Black with purple accents\n- Street Gray with yellow highlights\n- Classic White with pink details\n\nLimited to 500 pairs of each colorway, these shoes feature our signature grip technology and reinforced ollie areas for maximum durability.",
          author: user?.name || "Admin",
          category: "Product Launch",
          image: "https://www.tactics.com/a/eqhw/r/wide-skate-shoes-1.jpg",
          date: new Date().toISOString().split('T')[0],
          featured: true,
          published: true
        },
        {
          id: '2',
          title: "Deck 12 Sponsors Local Skate Competition",
          excerpt: "We're proud to sponsor the annual Street Sessions competition happening downtown this weekend.",
          content: "Deck 12 is excited to be the main sponsor of this year's Street Sessions competition. The event will feature over 100 skaters from across the region competing in various categories.\n\nEvent details:\n- Date: This Saturday and Sunday\n- Location: Downtown Skate Plaza\n- Categories: Street, Vert, and Freestyle\n- Prize pool: $10,000\n\nCome out and support the local skate community! We'll have a booth set up with exclusive merchandise and special competition pricing on select shoes.",
          author: user?.name || "Admin",
          category: "Community",
          image: "https://prmeng.rosselcdn.net/sites/default/files/dpistyles_v2/prm_16_9_856w/2022/07/10/node_324260/39091510/public/2022/07/10/B9731484302Z.1_20220710190445_000%2BGLVKSFOC7.2-0.jpg?itok=w-zwFm_j1657472713",
          date: new Date().toISOString().split('T')[0],
          featured: false,
          published: true
        }
      ];
      setArticles(demoArticles);
      localStorage.setItem('newsArticles', JSON.stringify(demoArticles));
    }
  };

  const saveArticles = (updatedArticles: NewsArticle[]) => {
    setArticles(updatedArticles);
    localStorage.setItem('newsArticles', JSON.stringify(updatedArticles));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const articleData: NewsArticle = {
      id: editingArticle?.id || Date.now().toString(),
      ...formData,
      author: user?.name || 'Admin',
      date: editingArticle?.date || new Date().toISOString().split('T')[0]
    };

    let updatedArticles;
    if (editingArticle) {
      updatedArticles = articles.map(article => 
        article.id === editingArticle.id ? articleData : article
      );
    } else {
      updatedArticles = [articleData, ...articles];
    }

    saveArticles(updatedArticles);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      category: 'Product Launch',
      image: '',
      featured: false,
      published: true
    });
    setIsEditing(false);
    setEditingArticle(null);
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      image: article.image,
      featured: article.featured,
      published: article.published
    });
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      const updatedArticles = articles.filter(article => article.id !== id);
      saveArticles(updatedArticles);
    }
  };

  const togglePublished = (id: string) => {
    const updatedArticles = articles.map(article =>
      article.id === id ? { ...article, published: !article.published } : article
    );
    saveArticles(updatedArticles);
  };

  if (!user || user.role !== 'administrator') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-6">Only administrators can manage news articles.</p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
              News Management
            </h1>
            <p className="text-gray-300">Create, edit, and manage news articles</p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400 flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Article
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article Form */}
          {isEditing && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-gray-900 uppercase tracking-wide">
                    {editingArticle ? 'Edit Article' : 'New Article'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="p-2 text-gray-600 hover:text-gray-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Excerpt
                    </label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Content
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      required
                      rows={8}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="text-sm font-bold text-gray-700">Featured Article</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.published}
                        onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                        className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="text-sm font-bold text-gray-700">Published</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400 flex items-center justify-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingArticle ? 'Update Article' : 'Create Article'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Articles List */}
          <div className={isEditing ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <div className="space-y-6">
              {articles.map((article) => (
                <div key={article.id} className="bg-white rounded-none shadow-2xl border-2 border-purple-600 overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 text-xs font-black uppercase tracking-wide rounded-full ${
                            article.published ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {article.published ? 'Published' : 'Draft'}
                          </span>
                          {article.featured && (
                            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-black uppercase tracking-wide rounded-full">
                              Featured
                            </span>
                          )}
                          <span className="bg-gray-100 text-gray-800 px-3 py-1 text-xs font-black uppercase tracking-wide rounded-full">
                            {article.category}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(article)}
                            className="p-2 text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => togglePublished(article.id)}
                            className="p-2 text-green-600 hover:text-green-800 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(article.id)}
                            className="p-2 text-red-600 hover:text-red-800 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-wide">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="h-4 w-4 mr-1" />
                        <span className="mr-4">{article.author}</span>
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {articles.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">No Articles</h3>
                  <p className="text-gray-300 mb-6 font-medium">
                    Create your first news article to get started.
                  </p>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
                  >
                    Create Article
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsManagementPage;