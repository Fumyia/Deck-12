import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const NewsPage: React.FC = () => {
  const newsArticles = [
    {
      id: 1,
      title: "New Pro Model Drop: Street Legend Collection",
      excerpt: "Three new colorways from our most requested pro skater collaborations are finally here. Limited quantities available.",
      date: "2024-01-15",
      author: "Marcus Johnson",
      category: "Product Launch",
      image: "https://www.tactics.com/a/eqhw/r/wide-skate-shoes-1.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Deck 12 Sponsors Local Skate Competition",
      excerpt: "We're proud to sponsor the annual Street Sessions competition happening downtown this weekend.",
      date: "2024-01-12",
      author: "Sarah Chen",
      category: "Community",
      image: "https://prmeng.rosselcdn.net/sites/default/files/dpistyles_v2/prm_16_9_856w/2022/07/10/node_324260/39091510/public/2022/07/10/B9731484302Z.1_20220710190445_000%2BGLVKSFOC7.2-0.jpg?itok=w-zwFm_j1657472713"
    },
    {
      id: 3,
      title: "Behind the Scenes: How We Test Our Sneakers",
      excerpt: "Take a look at our rigorous testing process that ensures every pair can handle the streets.",
      date: "2024-01-10",
      author: "David Rodriguez",
      category: "Behind the Scenes",
      image: "https://www.commeuncamion.com/content/uploads/cache/2021/03/bexley-nouvelle-collection/3484226227.jpg"
    },
    {
      id: 4,
      title: "Skate Culture: The Evolution of Street Style",
      excerpt: "From the 70s to now, how skateboarding has influenced fashion and street culture worldwide.",
      date: "2024-01-08",
      author: "Alex Thompson",
      category: "Culture",
      image: "https://i.ytimg.com/vi/e2VUvxLH-m4/maxresdefault.jpg"
    },
    {
      id: 5,
      title: "Winter Skating: Gear Up for Cold Sessions",
      excerpt: "Essential tips and gear recommendations for skating through the winter months.",
      date: "2024-01-05",
      author: "Jamie Wilson",
      category: "Tips & Tricks",
      image: "https://cdn.skatedeluxe.com/images/categories/2023/OG-Banner/Schuhe/skateboard-shoes-skateshoes.jpg"
    }
  ];

  const categories = ["All", "Product Launch", "Community", "Behind the Scenes", "Culture", "Tips & Tricks"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">NEWS</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">CULTURE</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Street
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> News</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Stay updated with the latest drops, skate culture news, and behind-the-scenes content from Deck 12.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 bg-black/80 text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 rounded-none font-black uppercase tracking-wide transition-all duration-300 border border-purple-500 hover:border-yellow-400"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none shadow-2xl overflow-hidden border-2 border-purple-600">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={newsArticles[0].image}
                  alt={newsArticles[0].title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 text-sm font-black uppercase tracking-wide">
                    Featured
                  </span>
                  <span className="ml-4 text-sm text-gray-600 flex items-center">
                    <Tag className="h-4 w-4 mr-1" />
                    {newsArticles[0].category}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 uppercase tracking-wide">
                  {newsArticles[0].title}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed font-medium">
                  {newsArticles[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="h-4 w-4 mr-2" />
                    <span className="mr-4">{newsArticles[0].author}</span>
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{newsArticles[0].date}</span>
                  </div>
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.slice(1).map((article) => (
              <div key={article.id} className="bg-white rounded-none shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-l-4 border-purple-600">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="bg-gray-900 text-white px-2 py-1 text-xs font-black uppercase tracking-wide">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsPage;