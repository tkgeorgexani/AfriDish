import React, { useState } from 'react';
import { 
  Megaphone, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Share2, 
  Target, 
  Calendar, 
  DollarSign,
  Users,
  TrendingUp,
  Copy,
  ExternalLink,
  Gift,
  Percent,
  Tag,
  Clock,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO, addDays } from 'date-fns';

const MarketingPromotions = ({ businessData }) => {
  const [activeTab, setActiveTab] = useState('promotions');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);

  const [promotions, setPromotions] = useState([
    {
      id: 'PROMO-001',
      title: 'Happy Hour Special',
      description: '20% off all beverages from 3-6 PM',
      type: 'discount',
      discountType: 'percentage',
      discountValue: 20,
      minOrderValue: 0,
      startDate: '2024-03-25T15:00:00Z',
      endDate: '2024-03-31T18:00:00Z',
      status: 'active',
      usageCount: 45,
      usageLimit: 100,
      targetAudience: 'all',
      channels: ['website', 'social'],
      revenue: 890.50
    },
    {
      id: 'PROMO-002',
      title: 'New Customer Welcome',
      description: '$10 off your first order of $30 or more',
      type: 'discount',
      discountType: 'fixed',
      discountValue: 10,
      minOrderValue: 30,
      startDate: '2024-03-20T00:00:00Z',
      endDate: '2024-04-20T23:59:59Z',
      status: 'active',
      usageCount: 23,
      usageLimit: 50,
      targetAudience: 'new',
      channels: ['email', 'website'],
      revenue: 1250.75
    },
    {
      id: 'PROMO-003',
      title: 'Weekend Family Deal',
      description: 'Buy 2 main courses, get 1 kids meal free',
      type: 'bogo',
      discountType: 'bogo',
      discountValue: 0,
      minOrderValue: 0,
      startDate: '2024-03-23T00:00:00Z',
      endDate: '2024-03-30T23:59:59Z',
      status: 'paused',
      usageCount: 12,
      usageLimit: 30,
      targetAudience: 'families',
      channels: ['social', 'flyers'],
      revenue: 456.20
    }
  ]);

  const [newPromotion, setNewPromotion] = useState({
    title: '',
    description: '',
    type: 'discount',
    discountType: 'percentage',
    discountValue: 0,
    minOrderValue: 0,
    startDate: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
    endDate: format(addDays(new Date(), 7), "yyyy-MM-dd'T'HH:mm"),
    usageLimit: 100,
    targetAudience: 'all',
    channels: ['website']
  });

  const statusConfig = {
    active: { color: 'bg-green-100 text-green-800 border-green-200', label: 'Active' },
    paused: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Paused' },
    expired: { color: 'bg-red-100 text-red-800 border-red-200', label: 'Expired' },
    scheduled: { color: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Scheduled' }
  };

  const typeIcons = {
    discount: Percent,
    bogo: Gift,
    freebie: Gift,
    loyalty: Target
  };

  const socialMediaPosts = [
    {
      id: 1,
      platform: 'Instagram',
      content: 'Happy Hour is here! 🍻 20% off all beverages from 3-6 PM. Tag a friend who needs a drink! #HappyHour #Drinks',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
      scheduled: '2024-03-27T14:30:00Z',
      status: 'scheduled',
      engagement: { likes: 0, comments: 0, shares: 0 }
    },
    {
      id: 2,
      platform: 'Facebook',
      content: 'New to our restaurant? Welcome! Get $10 off your first order of $30 or more. We can\'t wait to serve you! 🍽️',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      scheduled: '2024-03-26T18:00:00Z',
      status: 'published',
      engagement: { likes: 24, comments: 3, shares: 5 }
    }
  ];

  const handleCreatePromotion = () => {
    const id = `PROMO-${String(promotions.length + 1).padStart(3, '0')}`;
    setPromotions([...promotions, { 
      ...newPromotion, 
      id, 
      status: 'active',
      usageCount: 0,
      revenue: 0
    }]);
    setNewPromotion({
      title: '',
      description: '',
      type: 'discount',
      discountType: 'percentage',
      discountValue: 0,
      minOrderValue: 0,
      startDate: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
      endDate: format(addDays(new Date(), 7), "yyyy-MM-dd'T'HH:mm"),
      usageLimit: 100,
      targetAudience: 'all',
      channels: ['website']
    });
    setShowCreateModal(false);
  };

  const togglePromotionStatus = (id) => {
    setPromotions(promotions.map(promo => 
      promo.id === id 
        ? { ...promo, status: promo.status === 'active' ? 'paused' : 'active' }
        : promo
    ));
  };

  const PromotionCard = ({ promotion }) => {
    const TypeIcon = typeIcons[promotion.type];
    const statusInfo = statusConfig[promotion.status];

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <TypeIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{promotion.title}</h3>
              <p className="text-sm text-gray-600">{promotion.description}</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.color}`}>
            {statusInfo.label}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Usage</p>
            <p className="text-sm font-semibold text-gray-900">
              {promotion.usageCount}/{promotion.usageLimit}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
              <div 
                className="bg-blue-500 h-1 rounded-full" 
                style={{ width: `${(promotion.usageCount / promotion.usageLimit) * 100}%` }}
              ></div>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Revenue</p>
            <p className="text-sm font-semibold text-green-600">${promotion.revenue.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Discount</p>
            <p className="text-sm font-semibold text-gray-900">
              {promotion.discountType === 'percentage' 
                ? `${promotion.discountValue}%` 
                : `$${promotion.discountValue}`}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Ends</p>
            <p className="text-sm font-semibold text-gray-900">
              {format(parseISO(promotion.endDate), 'MMM dd')}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {promotion.channels.map((channel, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs capitalize">
                {channel}
              </span>
            ))}
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => togglePromotionStatus(promotion.id)}
              className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                promotion.status === 'active' 
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {promotion.status === 'active' ? 'Pause' : 'Activate'}
            </button>
            <button
              onClick={() => setSelectedPromotion(promotion)}
              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <Edit3 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const CreatePromotionModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Create New Promotion</h2>
          <button 
            onClick={() => setShowCreateModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={newPromotion.title}
                onChange={(e) => setNewPromotion({...newPromotion, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter promotion title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={newPromotion.description}
                onChange={(e) => setNewPromotion({...newPromotion, description: e.target.value})}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe your promotion"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={newPromotion.type}
                  onChange={(e) => setNewPromotion({...newPromotion, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="discount">Discount</option>
                  <option value="bogo">Buy One Get One</option>
                  <option value="freebie">Free Item</option>
                  <option value="loyalty">Loyalty Reward</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount Type</label>
                <select
                  value={newPromotion.discountType}
                  onChange={(e) => setNewPromotion({...newPromotion, discountType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount Value</label>
                <input
                  type="number"
                  value={newPromotion.discountValue}
                  onChange={(e) => setNewPromotion({...newPromotion, discountValue: parseFloat(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Order Value</label>
                <input
                  type="number"
                  value={newPromotion.minOrderValue}
                  onChange={(e) => setNewPromotion({...newPromotion, minOrderValue: parseFloat(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="datetime-local"
                  value={newPromotion.startDate}
                  onChange={(e) => setNewPromotion({...newPromotion, startDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="datetime-local"
                  value={newPromotion.endDate}
                  onChange={(e) => setNewPromotion({...newPromotion, endDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usage Limit</label>
              <input
                type="number"
                value={newPromotion.usageLimit}
                onChange={(e) => setNewPromotion({...newPromotion, usageLimit: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <select
                value={newPromotion.targetAudience}
                onChange={(e) => setNewPromotion({...newPromotion, targetAudience: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Customers</option>
                <option value="new">New Customers</option>
                <option value="returning">Returning Customers</option>
                <option value="vip">VIP Customers</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={() => setShowCreateModal(false)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreatePromotion}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Create Promotion
          </button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marketing & Promotions</h1>
          <p className="text-gray-600 mt-1">Create and manage promotional campaigns</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Promotion</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
        <button
          onClick={() => setActiveTab('promotions')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'promotions' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
          }`}
        >
          Promotions
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'social' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
          }`}
        >
          Social Media
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'analytics' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
          }`}
        >
          Analytics
        </button>
      </div>

      {/* Content */}
      {activeTab === 'promotions' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Promotions</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {promotions.filter(p => p.status === 'active').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Tag className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Usage</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {promotions.reduce((sum, p) => sum + p.usageCount, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue Generated</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${promotions.reduce((sum, p) => sum + p.revenue, 0).toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Conversion</p>
                  <p className="text-2xl font-bold text-gray-900">12.5%</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Promotions List */}
          <div className="space-y-4">
            <AnimatePresence>
              {promotions.map(promotion => (
                <PromotionCard key={promotion.id} promotion={promotion} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {activeTab === 'social' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Posts</h3>
            <div className="space-y-4">
              {socialMediaPosts.map(post => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    <img src={post.image} alt="Post" className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{post.platform}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          post.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {post.status}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm mb-2">{post.content}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{format(parseISO(post.scheduled), 'MMM dd, yyyy HH:mm')}</span>
                        <div className="flex space-x-4">
                          <span>❤️ {post.engagement.likes}</span>
                          <span>💬 {post.engagement.comments}</span>
                          <span>🔄 {post.engagement.shares}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create Promotion Modal */}
      {showCreateModal && <CreatePromotionModal />}
    </div>
  );
};

export default MarketingPromotions;
