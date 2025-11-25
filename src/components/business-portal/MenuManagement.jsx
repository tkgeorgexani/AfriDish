import React, { useState, useRef } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Star,
  DollarSign,
  Image as ImageIcon,
  Save,
  X,
  Upload,
  FileText,
  Loader2,
  Check,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MenuManagement = ({ businessData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scannedItems, setScannedItems] = useState([]);
  const [scanStep, setScanStep] = useState('upload'); // upload, scanning, review

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled to perfection with herbs and lemon',
      price: 24.99,
      category: 'main',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=200&fit=crop',
      available: true,
      featured: true,
      allergens: ['fish'],
      preparationTime: 15
    },
    {
      id: 2,
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce with parmesan cheese and croutons',
      price: 12.99,
      category: 'appetizer',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop',
      available: true,
      featured: false,
      allergens: ['dairy', 'gluten'],
      preparationTime: 5
    },
    {
      id: 3,
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
      price: 8.99,
      category: 'dessert',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=200&fit=crop',
      available: false,
      featured: true,
      allergens: ['dairy', 'eggs', 'gluten'],
      preparationTime: 12
    },
    {
      id: 4,
      name: 'Craft Beer Selection',
      description: 'Local craft beers on tap, ask your server for today\'s selection',
      price: 6.99,
      category: 'beverage',
      image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop',
      available: true,
      featured: false,
      allergens: ['gluten'],
      preparationTime: 1
    }
  ]);

  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'main',
    image: '',
    available: true,
    featured: false,
    allergens: [],
    preparationTime: 10
  });

  // Category State
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Items' },
    { id: 'appetizer', name: 'Appetizers' },
    { id: 'main', name: 'Main Courses' },
    { id: 'dessert', name: 'Desserts' },
    { id: 'beverage', name: 'Beverages' }
  ]);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    const newId = newCategoryName.toLowerCase().replace(/\s+/g, '-');
    setCategories([...categories, { id: newId, name: newCategoryName }]);
    setNewCategoryName('');
    setIsAddingCategory(false);
  };

  const allergenOptions = ['dairy', 'eggs', 'fish', 'shellfish', 'nuts', 'peanuts', 'soy', 'gluten'];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = (itemData = newItem) => {
    const id = Math.max(...menuItems.map(item => item.id), 0) + 1;
    setMenuItems([...menuItems, { ...itemData, id, price: parseFloat(itemData.price) }]);
    setNewItem({
      name: '',
      description: '',
      price: '',
      category: 'main',
      image: '',
      available: true,
      featured: false,
      allergens: [],
      preparationTime: 10
    });
    setShowAddModal(false);
  };

  const handleEditItem = (item) => {
    setEditingItem({ ...item, price: item.price.toString() });
  };

  const handleUpdateItem = (itemData = editingItem) => {
    setMenuItems(menuItems.map(item =>
      item.id === itemData.id
        ? { ...itemData, price: parseFloat(itemData.price) }
        : item
    ));
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const toggleAvailability = (id) => {
    setMenuItems(menuItems.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  const toggleFeatured = (id) => {
    setMenuItems(menuItems.map(item =>
      item.id === id ? { ...item, featured: !item.featured } : item
    ));
  };

  const handleAllergenChange = (allergen, isEditing = false) => {
    const target = isEditing ? editingItem : newItem;
    const setter = isEditing ? setEditingItem : setNewItem;

    const updatedAllergens = target.allergens.includes(allergen)
      ? target.allergens.filter(a => a !== allergen)
      : [...target.allergens, allergen];

    setter({ ...target, allergens: updatedAllergens });
  };

  // --- Scanning Logic ---
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setScanStep('scanning');
    setIsScanning(true);

    // Simulate scanning progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        setScanStep('review');
        // Simulate extracted items
        setScannedItems([
          {
            id: 'scan-1',
            name: 'Truffle Mushroom Risotto',
            description: 'Creamy arborio rice with wild mushrooms and truffle oil',
            price: 18.50,
            category: 'main',
            available: true,
            featured: false,
            allergens: ['dairy'],
            preparationTime: 20
          },
          {
            id: 'scan-2',
            name: 'Spicy Calamari',
            description: 'Fried squid rings served with spicy marinara sauce',
            price: 14.00,
            category: 'appetizer',
            available: true,
            featured: true,
            allergens: ['shellfish', 'gluten'],
            preparationTime: 15
          }
        ]);
      }
    }, 300);
  };

  const handleImportScannedItems = () => {
    const newItems = scannedItems.map((item, index) => ({
      ...item,
      id: Math.max(...menuItems.map(i => i.id), 0) + index + 1,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop' // Placeholder
    }));
    setMenuItems([...menuItems, ...newItems]);
    setShowScanModal(false);
    setScanStep('upload');
    setScannedItems([]);
    setScanProgress(0);
  };

  const ScanModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-cartaai-red" />
              AI Menu Scanner
            </h2>
            <p className="text-sm text-gray-500">Upload your menu PDF or image to automatically extract items</p>
          </div>
          <button onClick={() => setShowScanModal(false)} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {scanStep === 'upload' && (
            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors relative">
              <input
                type="file"
                accept=".pdf,.jpg,.png,.jpeg"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Click or Drag to Upload Menu</h3>
                <p className="text-gray-500 mt-2 max-w-sm mx-auto">
                  Support for PDF, PNG, and JPG files. We'll analyze the document and extract dish names, descriptions, and prices.
                </p>
              </div>
            </div>
          )}

          {scanStep === 'scanning' && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    className="text-gray-200 stroke-current"
                    strokeWidth="8"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  ></circle>
                  <circle
                    className="text-cartaai-red progress-ring__circle stroke-current transition-all duration-300 ease-in-out"
                    strokeWidth="8"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * scanProgress) / 100}
                    transform="rotate(-90 50 50)"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-700">{scanProgress}%</span>
                </div>
              </div>
              <h3 className="text-lg font-medium text-gray-900 animate-pulse">Analyzing Document...</h3>
              <p className="text-gray-500 mt-2">Identifying items, prices, and descriptions</p>
            </div>
          )}

          {scanStep === 'review' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Found {scannedItems.length} Items</h3>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center">
                  <Check className="w-3 h-3 mr-1" /> Analysis Complete
                </span>
              </div>

              <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2">
                {scannedItems.map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-4 hover:border-blue-300 transition-colors">
                    <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center shrink-0">
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <input
                          value={item.name}
                          onChange={(e) => {
                            const newItems = [...scannedItems];
                            newItems[idx].name = e.target.value;
                            setScannedItems(newItems);
                          }}
                          className="font-medium text-gray-900 border-none p-0 focus:ring-0 w-full"
                        />
                        <div className="flex items-center text-green-600 font-bold ml-2 whitespace-nowrap">
                          <span className="text-xs mr-1">MKW</span>
                          <input
                            value={item.price}
                            type="number"
                            onChange={(e) => {
                              const newItems = [...scannedItems];
                              newItems[idx].price = e.target.value;
                              setScannedItems(newItems);
                            }}
                            className="w-20 text-right border-none p-0 focus:ring-0 bg-transparent"
                          />
                        </div>
                      </div>
                      <input
                        value={item.description}
                        onChange={(e) => {
                          const newItems = [...scannedItems];
                          newItems[idx].description = e.target.value;
                          setScannedItems(newItems);
                        }}
                        className="text-sm text-gray-500 w-full border-none p-0 focus:ring-0 mt-1"
                      />
                      <div className="flex gap-2 mt-2">
                        <select
                          value={item.category}
                          onChange={(e) => {
                            const newItems = [...scannedItems];
                            newItems[idx].category = e.target.value;
                            setScannedItems(newItems);
                          }}
                          className="text-xs border border-gray-200 rounded px-2 py-1"
                        >
                          {categories.slice(1).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => setScannedItems(scannedItems.filter((_, i) => i !== idx))}
                      className="text-gray-400 hover:text-red-500 self-center"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => {
                    setScanStep('upload');
                    setScannedItems([]);
                  }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Discard
                </button>
                <button
                  onClick={handleImportScannedItems}
                  className="px-6 py-2 bg-cartaai-red text-white rounded-lg hover:bg-cartaai-red/90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Import {scannedItems.length} Items
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );

  const ItemModal = ({ item, onSave, onClose, title }) => {
    const [localItem, setLocalItem] = useState({ ...item });
    const [isCreatingCategory, setIsCreatingCategory] = useState(false);
    const [newCatName, setNewCatName] = useState('');

    const handleSave = () => {
      let finalItem = { ...localItem };

      if (isCreatingCategory && newCatName.trim()) {
        const newId = newCatName.toLowerCase().replace(/\s+/g, '-');
        // Add new category if it doesn't exist
        if (!categories.find(c => c.id === newId)) {
          setCategories(prev => [...prev, { id: newId, name: newCatName }]);
        }
        finalItem.category = newId;
      }

      onSave(finalItem);
    };

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
                <input
                  type="text"
                  value={localItem.name}
                  onChange={(e) => setLocalItem({ ...localItem, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter item name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={localItem.description}
                  onChange={(e) => setLocalItem({ ...localItem, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your dish"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (MKW)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={localItem.price}
                    onChange={(e) => setLocalItem({ ...localItem, price: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  {isCreatingCategory ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="New Category Name"
                        autoFocus
                      />
                      <button
                        onClick={() => setIsCreatingCategory(false)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                        title="Cancel"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <select
                      value={localItem.category}
                      onChange={(e) => {
                        if (e.target.value === 'NEW_CATEGORY') {
                          setIsCreatingCategory(true);
                        } else {
                          setLocalItem({ ...localItem, category: e.target.value });
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.slice(1).map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                      <option value="NEW_CATEGORY" className="font-medium text-blue-600">+ Create New Category</option>
                    </select>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preparation Time (minutes)</label>
                <input
                  type="number"
                  value={localItem.preparationTime}
                  onChange={(e) => setLocalItem({ ...localItem, preparationTime: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="10"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <div className="space-y-2">
                  <input
                    type="url"
                    value={localItem.image}
                    onChange={(e) => setLocalItem({ ...localItem, image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/image.jpg"
                  />
                  <button className="w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Image
                  </button>
                </div>
                {localItem.image && (
                  <img src={localItem.image} alt="Preview" className="w-full h-32 object-cover rounded-lg mt-2" />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allergens</label>
                <div className="grid grid-cols-2 gap-2">
                  {allergenOptions.map(allergen => (
                    <label key={allergen} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localItem.allergens.includes(allergen)}
                        onChange={() => {
                          const newAllergens = localItem.allergens.includes(allergen)
                            ? localItem.allergens.filter(a => a !== allergen)
                            : [...localItem.allergens, allergen];
                          setLocalItem({ ...localItem, allergens: newAllergens });
                        }}
                        className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 capitalize">{allergen}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localItem.available}
                    onChange={(e) => setLocalItem({ ...localItem, available: e.target.checked })}
                    className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-gray-900">Available for order</span>
                    <span className="block text-xs text-gray-500">Item is currently in stock</span>
                  </div>
                </label>

                <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localItem.featured}
                    onChange={(e) => setLocalItem({ ...localItem, featured: e.target.checked })}
                    className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-gray-900">Featured item</span>
                    <span className="block text-xs text-gray-500">Highlight this item on your menu</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 p-6 border-t border-gray-100 bg-gray-50">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-cartaai-red text-white rounded-lg hover:bg-cartaai-red/90 transition-colors flex items-center space-x-2 font-medium"
            >
              <Save className="w-4 h-4" />
              <span>{title.includes('Add') ? 'Add Item' : 'Update Item'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 w-full space-y-6 mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-sm text-gray-500">Organize your menu items and categories</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => setShowScanModal(true)}
            className="flex-1 md:flex-none px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2 shadow-sm"
          >
            <FileText className="w-4 h-4" />
            <span>Scan Menu</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex-1 md:flex-none px-4 py-2 bg-cartaai-red text-white rounded-lg hover:bg-cartaai-red/90 transition-colors flex items-center justify-center space-x-2 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Menu</span>
          </button>
        </div>
      </div>

      {/* Categories & Search Bar */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search for a dish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cartaai-red/20 focus:border-cartaai-red transition-all shadow-sm"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category.id
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* List View Items */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col md:flex-row min-h-[10rem]"
            >
              {/* Image Side (Left) */}
              <div className="w-full md:w-48 h-48 md:h-auto shrink-0 relative order-1 md:order-1">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                <div className="absolute bottom-3 left-3 text-white font-bold md:hidden">
                  {item.category}
                </div>
              </div>

              {/* Content Side (Right) */}
              <div className="flex-1 p-5 flex flex-col justify-between order-2 md:order-2">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                        {item.featured && (
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                      <p className="text-gray-500 text-sm line-clamp-2 max-w-xl">{item.description}</p>
                    </div>
                    <div className="text-lg font-bold text-gray-900 md:hidden">
                      MKW {item.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium capitalize border border-gray-200">
                      {categories.find(c => c.id === item.category)?.name || item.category}
                    </span>
                    <span className="flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium border border-blue-100">
                      <ClockIcon className="w-3 h-3 mr-1" />
                      {item.preparationTime} min
                    </span>
                    {item.allergens.map(allergen => (
                      <span key={allergen} className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded-md font-medium border border-orange-100 capitalize">
                        {allergen}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="hidden md:block font-bold text-lg text-gray-900">
                      MKW {item.price.toLocaleString()}
                    </div>
                    <label className="flex items-center cursor-pointer">
                      <div className={`w-8 h-4 rounded-full relative transition-colors ${item.available ? 'bg-green-500' : 'bg-gray-300'}`}>
                        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${item.available ? 'translate-x-4' : 'translate-x-0'}`} />
                      </div>
                      <span className="ml-2 text-xs font-medium text-gray-600">
                        {item.available ? 'In Stock' : 'Sold Out'}
                      </span>
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={item.available}
                        onChange={() => toggleAvailability(item.id)}
                      />
                    </label>
                  </div>

                  <div className="flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditItem(item)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Try adjusting your search or add a new item to this category.
          </p>
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <ItemModal
          item={newItem}
          onSave={handleAddItem}
          onClose={() => setShowAddModal(false)}
          title="Add New Menu Item"
        />
      )}

      {showScanModal && <ScanModal />}

      {editingItem && (
        <ItemModal
          item={editingItem}
          onSave={handleUpdateItem}
          onClose={() => setEditingItem(null)}
          title="Edit Menu Item"
        />
      )}
    </div>
  );
};

const ClockIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default MenuManagement;
