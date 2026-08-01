import React from 'react';
import { Building2, UserCheck, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { PlantDetails, FoodCategory } from '../types/haccp';

interface PlantInfoFormProps {
  plantDetails: PlantDetails;
  onChange: (details: PlantDetails) => void;
  onAutofillSample?: () => void;
}

export const PlantInfoForm: React.FC<PlantInfoFormProps> = ({
  plantDetails,
  onChange
}) => {
  const [isExpanded, setIsExpanded] = React.useState(true);

  const handleChange = (field: keyof PlantDetails, value: string) => {
    onChange({
      ...plantDetails,
      [field]: value
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Header Bar */}
      <div
        className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-slate-900 text-white rounded-md">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Step 1: Food Business Operator (FBO) & Product Profile
            </h2>
            <p className="text-xs text-slate-500">
              {plantDetails.fbo_name || 'Unspecified FBO'} • {plantDetails.product_name || 'Unspecified Product'} ({plantDetails.product_category.toUpperCase()})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-slate-600 p-1">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* FBO Name */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              FBO / Unit Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={plantDetails.fbo_name}
              onChange={(e) => handleChange('fbo_name', e.target.value)}
              placeholder="e.g. Swastik Dairy & Foods Pvt. Ltd."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* FSSAI License */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              FSSAI License / Application No. <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={plantDetails.fssai_license_no}
                onChange={(e) => handleChange('fssai_license_no', e.target.value)}
                placeholder="e.g. 10021022000456 (14 digits)"
                className="w-full px-3 py-2 pl-8 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
              <ShieldCheck className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={plantDetails.product_name}
              onChange={(e) => handleChange('product_name', e.target.value)}
              placeholder="e.g. Pasteurized Standardized Toned Milk"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* HACCP Team Leader */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              HACCP Team Leader / QA Manager
            </label>
            <div className="relative">
              <input
                type="text"
                value={plantDetails.team_leader}
                onChange={(e) => handleChange('team_leader', e.target.value)}
                placeholder="e.g. Dr. Rajesh Sharma (QA Lead)"
                className="w-full px-3 py-2 pl-8 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
              <UserCheck className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Unit Address */}
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">
              Processing Plant Unit Address
            </label>
            <input
              type="text"
              value={plantDetails.unit_address}
              onChange={(e) => handleChange('unit_address', e.target.value)}
              placeholder="e.g. Plot No. 42, GIDC Industrial Estate, Anand, Gujarat - 388001"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Contact Email */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Contact Email</label>
            <input
              type="email"
              value={plantDetails.contact_email}
              onChange={(e) => handleChange('contact_email', e.target.value)}
              placeholder="qa@swastikdairy.in"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Contact Phone */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Contact Phone</label>
            <input
              type="text"
              value={plantDetails.contact_phone}
              onChange={(e) => handleChange('contact_phone', e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Intended Use */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Intended Use</label>
            <input
              type="text"
              value={plantDetails.intended_use}
              onChange={(e) => handleChange('intended_use', e.target.value)}
              placeholder="Direct consumption or culinary use"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Target Consumer */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Target Consumer Group</label>
            <input
              type="text"
              value={plantDetails.target_consumer}
              onChange={(e) => handleChange('target_consumer', e.target.value)}
              placeholder="General public including vulnerable groups"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Storage & Packaging */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Storage Conditions</label>
            <input
              type="text"
              value={plantDetails.storage_packaging}
              onChange={(e) => handleChange('storage_packaging', e.target.value)}
              placeholder="Refrigerated at 2°C to 4°C in food-grade LDPE pouches"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>

          {/* Shelf Life */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Declared Shelf Life</label>
            <input
              type="text"
              value={plantDetails.shelf_life}
              onChange={(e) => handleChange('shelf_life', e.target.value)}
              placeholder="2 days from date of packaging under refrigeration"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};
