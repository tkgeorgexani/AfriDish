import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Camera,
  Save,
  Edit3,
  Globe,
  Instagram,
  Facebook,
  Twitter,
  Plus,
  X,
  Upload
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

const BusinessProfile = ({ businessData, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: businessData?.businessName || 'Delicious Bistro',
    logo: businessData?.logo || 'https://images.unsplash.com/photo-1568376794508-d5296f27e38e?w=200&h=200&fit=crop',
    description: 'A cozy restaurant serving authentic cuisine with fresh ingredients and exceptional service.',
    location: businessData?.location || 'Downtown, City Center',
    phone: '+1 (555) 123-4567',
    email: businessData?.email || 'info@deliciousbistro.com',
    website: 'www.deliciousbistro.com',
    socialMedia: {
      instagram: '@deliciousbistro',
      facebook: 'DeliciousBistroOfficial',
      twitter: '@deliciousbistro'
    },
    operatingHours: {
      monday: { open: '09:00', close: '22:00', closed: false },
      tuesday: { open: '09:00', close: '22:00', closed: false },
      wednesday: { open: '09:00', close: '22:00', closed: false },
      thursday: { open: '09:00', close: '22:00', closed: false },
      friday: { open: '09:00', close: '23:00', closed: false },
      saturday: { open: '10:00', close: '23:00', closed: false },
      sunday: { open: '10:00', close: '21:00', closed: false }
    },
    photos: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop'
    ]
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleHoursChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      operatingHours: {
        ...prev.operatingHours,
        [day]: {
          ...prev.operatingHours[day],
          [field]: value
        }
      }
    }));
  };

  const handleSave = () => {
    onUpdate({ ...businessData, ...formData });
    setIsEditing(false);
  };

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="p-4 md:p-8 w-full space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business Profile</h1>
          <p className="text-sm text-gray-500">Manage your restaurant's public information and settings</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          {isEditing ? (
            <>
              <Button variant="outline" size="sm" onClick={() => setIsEditing(false)} className="flex-1 sm:flex-none">
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave} className="bg-cartaai-red hover:bg-cartaai-red/90 text-white flex-1 sm:flex-none">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => setIsEditing(true)} className="bg-cartaai-red hover:bg-cartaai-red/90 text-white w-full sm:w-auto">
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Main Info */}
        <div className="xl:col-span-2 space-y-6">

          {/* Basic Information Card */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Building2 className="w-5 h-5 text-cartaai-red" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo Section */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-2">
                <div className="relative group shrink-0">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-50">
                    <img
                      src={formData.logo}
                      alt="Business Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isEditing && (
                    <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full">
                      <Camera className="w-6 h-6 mb-1" />
                      <span className="text-[10px] font-medium uppercase tracking-wide">Change</span>
                      <input type="file" className="hidden" accept="image/*" />
                    </label>
                  )}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-medium text-gray-900">Business Logo</h3>
                  <p className="text-sm text-gray-500 mt-1 max-w-md">
                    This logo will appear on your profile, menu, and receipts.
                    Recommended size: 512x512px (Square).
                  </p>
                  {isEditing && (
                    <Button variant="outline" size="sm" className="mt-3 relative overflow-hidden">
                      <Upload className="w-3 h-3 mr-2" />
                      Upload New Logo
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                    </Button>
                  )}
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500 uppercase tracking-wider">Business Name</Label>
                  {isEditing ? (
                    <Input
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      className="h-9"
                    />
                  ) : (
                    <div className="font-medium text-gray-900 text-base">
                      {formData.businessName}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500 uppercase tracking-wider">Email Address</Label>
                  {isEditing ? (
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="h-9"
                    />
                  ) : (
                    <div className="font-medium text-gray-900 text-base">
                      {formData.email}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500 uppercase tracking-wider">Phone Number</Label>
                  {isEditing ? (
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="h-9"
                    />
                  ) : (
                    <div className="font-medium text-gray-900 text-base">
                      {formData.phone}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500 uppercase tracking-wider">Location</Label>
                  {isEditing ? (
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="h-9"
                    />
                  ) : (
                    <div className="font-medium text-gray-900 text-base flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {formData.location}
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div className="space-y-1.5">
                <Label className="text-xs text-gray-500 uppercase tracking-wider">Description</Label>
                {isEditing ? (
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                  />
                ) : (
                  <div className="text-gray-700 leading-relaxed">
                    {formData.description}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Operating Hours Card */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="w-5 h-5 text-cartaai-red" />
                Operating Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {days.map((day) => (
                  <div key={day} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 px-2 rounded-md transition-colors">
                    <div className="w-32">
                      <span className="font-medium text-gray-700 capitalize text-sm">{day}</span>
                    </div>

                    {isEditing ? (
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={!formData.operatingHours[day].closed}
                            onCheckedChange={(checked) => handleHoursChange(day, 'closed', !checked)}
                            className="scale-75"
                          />
                          <span className="text-xs text-gray-500 w-10">
                            {formData.operatingHours[day].closed ? 'Closed' : 'Open'}
                          </span>
                        </div>

                        {!formData.operatingHours[day].closed && (
                          <div className="flex items-center gap-2">
                            <Input
                              type="time"
                              value={formData.operatingHours[day].open}
                              onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                              className="w-28 h-8 text-xs"
                            />
                            <span className="text-gray-400">-</span>
                            <Input
                              type="time"
                              value={formData.operatingHours[day].close}
                              onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                              className="w-28 h-8 text-xs"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-600">
                        {formData.operatingHours[day].closed ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                            Closed
                          </span>
                        ) : (
                          <span className="font-mono text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-100">
                            {formData.operatingHours[day].open} - {formData.operatingHours[day].close}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Branding & Social */}
        <div className="space-y-6">

          {/* Profile Strength Card - Moved to Top */}
          <Card className="bg-gray-900 text-white border-0 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cartaai-red/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <CardHeader className="pb-2 relative z-10">
              <CardTitle className="text-white text-base">Profile Strength</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
              <div className="flex justify-between items-end">
                <span className="text-4xl font-bold tracking-tight">85%</span>
                <span className="text-xs text-gray-400 mb-1.5">Excellent!</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5">
                <div className="bg-green-500 h-1.5 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Add 2 more photos to reach 100% completion.
              </p>
            </CardContent>
          </Card>

          {/* Photos Card */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Camera className="w-5 h-5 text-cartaai-red" />
                Photos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {formData.photos.map((photo, index) => (
                  <div key={index} className="relative group aspect-square rounded-md overflow-hidden bg-gray-100">
                    <img
                      src={photo}
                      alt={`Business photo ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {isEditing && (
                      <button className="absolute top-1.5 right-1.5 bg-black/50 hover:bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm">
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}

                {isEditing && (
                  <button className="aspect-square border-2 border-dashed border-gray-200 rounded-md flex flex-col items-center justify-center text-gray-400 hover:border-cartaai-red hover:text-cartaai-red transition-all hover:bg-red-50/50">
                    <Upload className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-medium uppercase tracking-wide">Upload</span>
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Social Media Card */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Globe className="w-5 h-5 text-cartaai-red" />
                Online Presence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider">
                  <Globe className="w-3 h-3" /> Website
                </Label>
                {isEditing ? (
                  <Input
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://"
                    className="h-9"
                  />
                ) : (
                  <a href={`https://${formData.website}`} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 hover:underline block truncate">
                    {formData.website}
                  </a>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider">
                  <Instagram className="w-3 h-3" /> Instagram
                </Label>
                {isEditing ? (
                  <Input
                    name="socialMedia.instagram"
                    value={formData.socialMedia.instagram}
                    onChange={handleInputChange}
                    placeholder="@username"
                    className="h-9"
                  />
                ) : (
                  <div className="text-sm font-medium text-gray-900">{formData.socialMedia.instagram}</div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider">
                  <Facebook className="w-3 h-3" /> Facebook
                </Label>
                {isEditing ? (
                  <Input
                    name="socialMedia.facebook"
                    value={formData.socialMedia.facebook}
                    onChange={handleInputChange}
                    placeholder="Page Name"
                    className="h-9"
                  />
                ) : (
                  <div className="text-sm font-medium text-gray-900">{formData.socialMedia.facebook}</div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider">
                  <Twitter className="w-3 h-3" /> Twitter / X
                </Label>
                {isEditing ? (
                  <Input
                    name="socialMedia.twitter"
                    value={formData.socialMedia.twitter}
                    onChange={handleInputChange}
                    placeholder="@username"
                    className="h-9"
                  />
                ) : (
                  <div className="text-sm font-medium text-gray-900">{formData.socialMedia.twitter}</div>
                )}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
