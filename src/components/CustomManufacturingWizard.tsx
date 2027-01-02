import React, { useState } from 'react';
import {
  Sparkles, CheckCircle2, ArrowRight, ArrowLeft, Send, ShieldCheck,
  Layers, Palette, Scissors, PackageCheck, FileText, Award, Mail,
  ShoppingBag, Shirt, User, Home, AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitToGoogleSheet } from '../utils/googleScript';
import { validateComprehensiveLead } from '../utils/formValidation';
import { CountrySelect } from './CountrySelect';
import { PhoneInputWithCountry } from './PhoneInputWithCountry';

export const CustomManufacturingWizard: React.FC = () => {
  const { showToast } = useApp();
  const [step, setStep] = useState<number>(1);
  const [formError, setFormError] = useState<string | null>(null);

  // Form State
  const [category, setCategory] = useState('Quilted Bags & Pouches');
  const [fabric, setFabric] = useState('100% Pure Cambric 60s Cotton');
  const [technique, setTechnique] = useState('Heritage Wooden Hand Block Print');
  const [quantity, setQuantity] = useState('100 - 300 pieces');
  const [customServices, setCustomServices] = useState<string[]>([
    'Custom Wooden Block Carving',
    'Pre-production Fit Sample Approval'
  ]);
  const [techPackNotes, setTechPackNotes] = useState('');
  const [contactName, setContactName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { id: 'Quilted Tote Bags', title: 'Quilted Tote Bags', desc: 'Ruffle Totes, Shoulder Bags, Everyday Carryalls, Laptop Sleeves', icon: ShoppingBag },
    { id: 'Sling Bags & Duffles', title: 'Sling Bags & Duffles', desc: 'Travel Duffles, Slings, Backpacks, Mom Bags', icon: Shirt },
    { id: 'Pouches & Vanity Sets', title: 'Pouches & Vanity Sets', desc: 'Cosmetic Vanity Trios, Flat Pouches, Hair Styler Cases', icon: User },
    { id: 'Custom Block Printing', title: 'Custom Block Printing', desc: 'Exclusive Block Prints & Custom Fabric Rolls', icon: Scissors },
    { id: 'Home & Living', title: 'Home Textiles', desc: 'Cushion Covers, Table Runners, Placemats, Napkins', icon: Home },
  ];

  const fabrics = [
    { id: '100% Pure Cambric 60s Cotton', name: '60s Pure Cambric Cotton', gsm: '85 GSM', desc: 'Fine, breathable cotton ideal for quilted accessories and lining' },
    { id: 'Jaipur Mulmul Cotton (Muslin)', name: 'Pure Mulmul Muslin Cotton', gsm: '70 GSM', desc: 'Soft hand block cotton for lightweight layering and table textiles' },
    { id: 'Quilted Pure Cotton Sheeting', name: 'Quilted Cotton Sheeting', gsm: '180 GSM', desc: 'Soft hand-block printed pure cotton quilted with breathable cotton filling' },
    { id: 'Heavy Cotton Canvas / Duck (Quilted)', name: 'Heavy Canvas 280+ GSM', gsm: '280 GSM', desc: 'Sturdy weave with poly-cotton batting, specialized for duffles & vanity boxes' },
    { id: 'Organic Linen Cotton Blend', name: 'Organic Linen Cotton', gsm: '120 GSM', desc: 'Textural cotton-linen weave suited for table runners, cushions, and carryalls' },
  ];

  const techniques = [
    { id: 'Heritage Wooden Hand Block Print', name: 'Jaipur Wooden Hand Block Print', desc: 'Single or multi-color hand block carved in Sheesham wood by master artisans' },
    { id: 'Bagru Dabu Mud Resist & Natural Indigo', name: 'Bagru Dabu Mud Resist Indigo', desc: 'Ancient clay-resist method, dipped in natural fermentation indigo vats' },
    { id: 'Sanganeri Delicate Botanical Print', name: 'Sanganeri Botanical Precision', desc: 'Fine-line floral bootis and royal bel motifs with crisp sharpness' },
    { id: 'Natural Vegetable & Mineral Eco Dyeing', name: 'Botanical / Natural Herbal Dye', desc: 'Natural dyes using pomegranate rind, madder root, turmeric & iron' },
    { id: 'Screen Printing (High Volume / Sharp Patterns)', name: 'Precision Flatbed Screen Print', desc: 'Cost-effective for high volume (500m+) or multi-tone geometric patterns' },
  ];

  const toggleService = (srv: string) => {
    setCustomServices(prev =>
      prev.includes(srv) ? prev.filter(s => s !== srv) : [...prev, srv]
    );
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validation = validateComprehensiveLead({
      name: contactName,
      email,
      phone,
      countryCode,
      product: category,
      company: brandName,
      message: techPackNotes,
    });

    if (!validation.isValid) {
      const err = validation.error || 'Please provide genuine contact details.';
      setFormError(err);
      showToast(err, 'error');
      return;
    }

    const res = await submitToGoogleSheet({
      formType: 'Custom Manufacturing Studio Brief',
      name: contactName,
      brand: brandName || 'N/A',
      email,
      phone: `${countryCode} ${phone}`,
      country,
      category,
      fabric,
      technique,
      quantity,
      customServices: customServices.join(', ') || 'None specified',
      techPackNotes: techPackNotes || 'N/A',
      submittedAt: new Date().toISOString()
    });
    if (!res.success) {
      const err = res.error || 'Unable to submit custom brief. Please try again.';
      setFormError(err);
      showToast(err, 'error');
      return;
    }
    setIsSubmitted(true);
    showToast('Custom Manufacturing brief created successfully! Our tech-pack team is reviewing it.', 'success');
  };

  return (
    <div className="bg-[#FAF5EE] border border-[#D4AF37]/45 rounded-3xl shadow-sm overflow-hidden text-[#241A16]">
      {/* Progress Bar */}
      <div className="bg-[#FAF0EB] px-6 py-6 border-b-2 border-[#D4AF37]/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-jaipur-jaali opacity-30 pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF0EB] border border-[#EACAC0] rounded-full text-[#9B332C] text-[10px] font-royal-title uppercase tracking-widest mb-1.5 font-bold">
              <Sparkles className="w-3 h-3 text-[#9B332C]" />
              <span>Jaipur OEM &amp; Custom Atelier</span>
            </div>
            <h3 className="font-royal-heading text-xl md:text-2xl text-[#241A16] font-bold tracking-wide">
              Custom Manufacturing Studio
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map(s => (
              <div
                key={s}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-royal-title font-bold transition-all ${step === s
                  ? 'bg-[#9B332C] text-white ring-4 ring-[#9B332C]/20 scale-105 shadow-md'
                  : step > s
                    ? 'bg-[#B81D5B] text-white border border-[#D4AF37]/50'
                    : 'bg-[#FAF5EE] text-[#241A16]/60 border border-[#D4AF37]/35'
                  }`}
              >
                {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
            ))}
          </div>
        </div>
      </div>

      {isSubmitted ? (
        <div className="p-8 md:p-12 text-center max-w-2xl mx-auto space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-emerald-300">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h4 className="font-royal-heading text-3xl font-bold text-[#0B241C]">
            Manufacturing Brief Received!
          </h4>
          <p className="text-stone-700 font-royal-body leading-relaxed text-sm md:text-base">
            Thank you <strong className="text-[#0B241C]">{contactName}</strong> from <strong className="text-[#0B241C]">{brandName || 'your brand'}</strong>.
            Our master sampling master and technical merchandising team in Jaipur will analyze your specifications and email you an exact cost breakdown, sampling timeline, and fabric swatches at <strong>{email}</strong> within 24 hours.
          </p>

          <div className="bg-[#F5EDE1] p-6 rounded-2xl border border-[#D4AF37]/35 text-left text-xs font-royal-body space-y-2 shadow-sm">
            <div className="font-royal-title text-sm font-bold text-[#164335] border-b border-[#D4AF37]/30 pb-2">
              Royal Brief Summary Preview:
            </div>
            <p><strong>Category:</strong> {category}</p>
            <p><strong>Base Fabric:</strong> {fabric}</p>
            <p><strong>Artisan Technique:</strong> {technique}</p>
            <p><strong>Estimated Batch:</strong> {quantity}</p>
            <p><strong>Bespoke Add-ons:</strong> {customServices.join(', ')}</p>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => { setIsSubmitted(false); setStep(1); }}
              className="btn-royal-gold py-3.5 px-8 font-royal-title text-xs font-bold uppercase tracking-widest rounded-xl shadow-xl transition-all"
            >
              Start Another Project Brief
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 md:p-10 font-royal-body">
          {/* STEP 1: CATEGORY & BASE FABRIC */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">1</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Select Product Line / Category
                  </h4>
                </div>
                <p className="text-xs text-stone-600 mb-4 font-royal-body">Choose what you want our Jaipur workshops to manufacture for your brand.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategory(c.id)}
                      className={`p-4 rounded-2xl border text-left transition-all ${category === c.id
                        ? 'border-2 border-[#9B332C] bg-[#FAF0EB] text-[#241A16] shadow-md scale-[1.02]'
                        : 'border-[#D4AF37]/30 bg-[#F5EDE1] hover:border-[#9B332C] text-[#241A16]'
                        }`}
                    >
                      <c.icon className="w-6 h-6 mb-2 text-[#9B332C]" />
                      <div className="font-royal-title font-bold text-sm text-[#241A16]">{c.title}</div>
                      <div className={`text-[11px] mt-1 leading-snug ${category === c.id ? 'text-[#9B332C] font-semibold' : 'text-stone-600'}`}>{c.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">2</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Base Fabric Choice
                  </h4>
                </div>
                <p className="text-xs text-stone-600 mb-4 font-royal-body">All fabrics are sustainably woven and pre-shrunk in Jaipur.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fabrics.map(f => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFabric(f.id)}
                      className={`p-4 rounded-2xl border text-left transition-all ${fabric === f.id
                        ? 'border-2 border-[#9B332C] bg-[#FAF0EB] text-[#241A16] shadow-md'
                        : 'border-[#D4AF37]/30 bg-[#F5EDE1] hover:border-[#9B332C] text-[#241A16]'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-royal-title font-bold text-sm text-[#241A16]">{f.name}</span>
                        <span className="text-[10px] bg-[#FAF0EB] text-[#9B332C] border border-[#EACAC0] px-2.5 py-0.5 rounded-full font-mono font-bold">{f.gsm}</span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1">{f.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="pill-btn-rani px-7 py-3 text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center gap-2"
                >
                  <span>Next: Technique &amp; Printing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PRINTING / DYEING & VOLUME */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">3</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Select Artisan Technique or Print Style
                  </h4>
                </div>
                <p className="text-xs text-stone-600 mb-4 font-royal-body">Choose heritage artisan hand crafts or modern precision printing.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {techniques.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTechnique(t.id)}
                      className={`p-4 rounded-2xl border text-left transition-all ${technique === t.id
                        ? 'border-2 border-[#9B332C] bg-[#FAF0EB] text-[#241A16] shadow-md'
                        : 'border-[#D4AF37]/30 bg-[#F5EDE1] hover:border-[#9B332C] text-[#241A16]'
                        }`}
                    >
                      <div className="font-royal-title font-bold text-sm text-[#241A16]">{t.name}</div>
                      <p className="text-xs text-stone-600 mt-1">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">4</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Target Batch Quantity
                  </h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    'Sample Prototyping (1-5 pcs)',
                    'Micro Batch (30-99 pcs)',
                    'Wholesale Run (100-499 pcs)',
                    'Volume Export (500 - 5,000+ pcs)'
                  ].map(q => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className={`p-3.5 rounded-xl border text-center font-royal-title font-bold text-xs transition-all ${quantity === q
                        ? 'border-2 border-[#9B332C] bg-[#FAF0EB] text-[#9B332C] shadow-md'
                        : 'border-[#D4AF37]/30 bg-[#F5EDE1] text-[#241A16] hover:border-[#9B332C]'
                        }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="pill-btn-outline px-6 py-3 text-xs uppercase font-bold rounded-full flex items-center gap-2 text-[#241A16] border border-[#D4AF37]/45 bg-[#FAF5EE]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="pill-btn-rani px-7 py-3 text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center gap-2"
                >
                  <span>Next: Branding &amp; Custom Add-ons</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CUSTOM BRANDING & SPECS */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">5</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Manufacturing Add-ons &amp; Finishing Specifications
                  </h4>
                </div>
                <p className="text-xs text-stone-600 mb-4 font-royal-body">Select all customizations and finishing touches you need prepared.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Custom Wooden Block Carving', desc: 'Hand-carve your exclusive motif into Sheesham wood blocks' },
                    { title: 'Fabric Pre-Shrinking & Soft Wash Finishing', desc: 'Steam processing and organic bio-wash for zero residual shrinkage' },
                    { title: 'Hand Kantha Quilting Alignment', desc: 'Even multi-layer diamond or linear running stitch quilting' },
                    { title: 'Custom YKK Hardware & Pullers', desc: 'Antique brass or matte gold metal zippers with embossed pullers' },
                    { title: 'Individual Export Polybag Packing', desc: '100% biodegradable or sealed bags with SKU stickers' },
                    { title: 'Pre-production Fit Sample Approval', desc: 'Courier prototype sample to your studio before bulk cutting' }
                  ].map(srv => {
                    const isChecked = customServices.includes(srv.title);
                    return (
                      <button
                        key={srv.title}
                        type="button"
                        onClick={() => toggleService(srv.title)}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${isChecked
                          ? 'border-2 border-[#9B332C] bg-[#FAF0EB] text-[#241A16] shadow-sm'
                          : 'border-[#D4AF37]/30 bg-[#F5EDE1] text-[#241A16] hover:border-[#9B332C]'
                          }`}
                      >
                        <div className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center flex-shrink-0 ${isChecked ? 'bg-[#9B332C] text-white' : 'border border-[#D4AF37]/60 bg-[#FAF5EE]'}`}>
                          {isChecked && <CheckCircle2 className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-royal-title font-bold text-xs text-[#241A16]">{srv.title}</div>
                          <div className="text-[11px] text-stone-600 mt-0.5 font-royal-body">{srv.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-royal-title uppercase tracking-wider text-[#241A16] font-bold mb-1.5">
                  6. Technical Brief &amp; Sizing Details (Optional)
                </label>
                <textarea
                  rows={3}
                  value={techPackNotes}
                  onChange={e => setTechPackNotes(e.target.value)}
                  placeholder="Describe your design inspirations, Pantone shade codes, sizing breakdown (XS to 3XL), or specific garment dimensions..."
                  className="w-full p-3.5 bg-[#FAF5EE] border border-[#D4AF37]/35 rounded-2xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C]"
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="pill-btn-outline px-6 py-3 text-xs uppercase font-bold rounded-full flex items-center gap-2 text-[#241A16] border border-[#D4AF37]/45 bg-[#FAF5EE]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="pill-btn-rani px-7 py-3 text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center gap-2"
                >
                  <span>Next: Contact Details &amp; Submit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONTACT & SUBMISSION */}
          {step === 4 && (
            <form onSubmit={handleFinish} className="space-y-6 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-[#9B332C] text-white flex items-center justify-center text-xs font-royal-title font-bold">7</span>
                  <h4 className="font-royal-title text-lg font-bold text-[#241A16]">
                    Your Contact &amp; Brand Information
                  </h4>
                </div>
                <p className="text-xs text-stone-600 mb-4 font-royal-body">Where should our export department send the formal quotation and tech proposal?</p>

                {formError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-royal-title uppercase tracking-wider text-[#241A16] font-bold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radhika Mehta"
                      value={contactName}
                      onChange={e => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-royal-title uppercase tracking-wider text-[#241A16] font-bold mb-1">
                      Brand / Studio Name <span className="text-stone-400 font-normal lowercase">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Jaipur Indigo Co."
                      value={brandName}
                      onChange={e => setBrandName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-royal-title uppercase tracking-wider text-[#241A16] font-bold mb-1">
                      Official Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="buyer@brand.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF5EE] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C]"
                    />
                  </div>

                  <div>
                    <CountrySelect
                      value={country}
                      onChange={setCountry}
                      required={false}
                      label="Destination Country (Optional)"
                      selectClassName="bg-[#FAF5EE]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <PhoneInputWithCountry
                      phone={phone}
                      countryCode={countryCode}
                      onPhoneChange={setPhone}
                      onCountryCodeChange={setCountryCode}
                      required={true}
                      label="WhatsApp / Contact Number *"
                    />
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-[#FAF0EB] p-5 rounded-2xl border border-[#D4AF37]/35 text-xs space-y-1.5 shadow-sm">
                <div className="font-royal-title font-bold text-[#9B332C] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>Brief Specification Snapshot:</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-stone-700 pt-1 font-royal-body">
                  <div><strong>Product:</strong> {category}</div>
                  <div><strong>Fabric:</strong> {fabric.split(' ')[0]} {fabric.split(' ')[1]}</div>
                  <div><strong>Technique:</strong> {technique.split(' ')[0]}</div>
                  <div><strong>Batch Volume:</strong> {quantity}</div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="pill-btn-outline px-6 py-3 text-xs uppercase font-bold rounded-full flex items-center gap-2 text-[#241A16] border border-[#D4AF37]/45 bg-[#FAF5EE]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="pill-btn-rani px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-full shadow-lg flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Custom Manufacturing Brief</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
