import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Send, 
  FileText, 
  CheckCircle2, 
  Globe, 
  Printer, 
  Building, 
  Mail, 
  User, 
  ArrowRight, 
  ShieldCheck,
  Sparkles,
  AlertCircle,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { InstagramIcon } from './InstagramIcon';
import { resolveProductImage, resolveWebpImage } from '../utils/imageUtils';
import { submitToGoogleSheet } from '../utils/googleScript';
import { validateComprehensiveLead } from '../utils/formValidation';
import { buildWhatsAppBasketEnquiryUrl } from '../utils/whatsapp';
import { CountrySelect } from './CountrySelect';
import { PhoneInputWithCountry } from './PhoneInputWithCountry';

export const InquiryDrawer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { 
    inquiryItems, 
    isInquiryDrawerOpen, 
    closeInquiryDrawer, 
    removeFromInquiry, 
    updateInquiryQuantity, 
    clearInquiry, 
    showToast,
    openPolicyModal 
  } = useApp();

  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rfqSubmittedId, setRfqSubmittedId] = useState<string | null>(null);

  if (!isInquiryDrawerOpen) return null;

  const totalQuantity = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  const triggerConfetti = async () => {
    try {
      const confettiModule = await import('canvas-confetti');
      const confettiFn = confettiModule.default || confettiModule;
      confettiFn({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  const handleSubmitOfficialRfq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError(null);

    const validation = validateComprehensiveLead({
      name: contactName,
      email,
      phone,
      countryCode,
      product: inquiryItems.map(item => item.product.name),
      company: companyName,
      message: notes,
    });

    if (!validation.isValid) {
      const err = validation.error || 'Please provide genuine contact details.';
      setFormError(err);
      showToast(err, 'error');
      return;
    }

    setIsSubmitting(true);
    const generatedId = `RFQ-RT-${Math.floor(100000 + Math.random() * 900000)}`;
    const res = await submitToGoogleSheet({
      formType: 'Official Wholesale RFQ Drawer',
      rfqId: generatedId,
      name: contactName,
      company: companyName || 'N/A',
      email,
      phone: `${countryCode} ${phone}`,
      country,
      notes: notes || 'N/A',
      totalQuantity,
      items: inquiryItems.map(item => ({
        id: item.product.id,
        sku: item.product.sku,
        name: item.product.name,
        quantity: item.quantity,
        moq: item.product.moq
      })),
      submittedAt: new Date().toISOString()
    });

    setIsSubmitting(false);
    if (!res.success) {
      const err = res.error || 'Unable to submit quotation request. Please try again.';
      setFormError(err);
      showToast(err, 'error');
      return;
    }

    setRfqSubmittedId(generatedId);
    triggerConfetti();
    showToast(`Quotation inquiry #${generatedId} submitted successfully!`, 'success');
  };

  const handlePrintQuotation = () => {
    window.print();
  };

  const handleReset = () => {
    setRfqSubmittedId(null);
    clearInquiry();
    closeInquiryDrawer();
  };

  return (
    <div 
      id="inquiry-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 animate-fade-in font-royal-body"
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-xl bg-[#FAF5EE] shadow-2xl flex flex-col justify-between overflow-hidden border-l border-[#D4AF37]/35">
          
          {/* Header */}
          <div className="p-5 bg-[#FAF0EB] text-[#241A16] border-b border-[#D4AF37]/35 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF0EB] border border-[#EACAC0] flex items-center justify-center shadow-sm">
                <ShoppingBag className="w-5 h-5 text-[#9B332C]" />
              </div>
              <div>
                <h3 id="inquiry-drawer-title" className="font-royal-title text-base font-bold text-[#241A16] uppercase tracking-wider flex items-center gap-1.5">
                  <span>Wholesale RFQ Basket</span>
                </h3>
                <span className="text-[11px] text-stone-600 font-medium">
                  {inquiryItems.length} Products | {totalQuantity} Total Units Selected
                </span>
              </div>
            </div>

            <button 
              onClick={closeInquiryDrawer}
              className="p-2 rounded-full text-stone-600 hover:text-white hover:bg-[#9B332C] transition-colors"
              aria-label="Close inquiry drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {rfqSubmittedId ? (
              /* Success State */
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-[#FAF0EB] border border-[#EACAC0] text-[#9B332C] rounded-full mx-auto flex items-center justify-center shadow-xl">
                  <CheckCircle2 className="w-10 h-10 text-[#9B332C]" />
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-[#9B332C] uppercase tracking-widest font-royal-title">
                    Request Received
                  </span>
                  <h4 className="font-playfair text-xl font-bold text-[#241A16]">
                    Wholesale RFQ #{rfqSubmittedId}
                  </h4>
                  <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed font-light">
                    Thank you, <strong>{contactName}</strong> ({companyName || 'B2B Client'}). Our export desk in Jaipur will review your items and follow up within 4-6 business hours.
                  </p>
                </div>

                <div className="bg-[#F5EDE1] p-4 rounded-2xl border border-[#D4AF37]/35 text-left space-y-2 text-xs shadow-sm">
                  <div className="flex justify-between pb-2 border-b border-[#D4AF37]/25 font-bold text-[#241A16] font-royal-title">
                    <span>Summary Overview</span>
                    <span>{totalQuantity} Units</span>
                  </div>
                  <div className="text-stone-700 space-y-1 font-light">
                    <p>• <strong>Buyer:</strong> {contactName} ({email})</p>
                    <p>• <strong>Company:</strong> {companyName || 'B2B Client'}</p>
                    <p>• <strong>Destination:</strong> {country}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-4">
                  <a
                    href="https://www.instagram.com/ramamtextiles"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full pill-btn-rose py-3 flex items-center justify-center gap-2 shadow rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    <InstagramIcon className="w-4 h-4 text-white" />
                    <span>Send RFQ to @ramamtextiles on Instagram</span>
                  </a>

                  <button
                    onClick={handlePrintQuotation}
                    className="w-full pill-btn-rani py-2.5 flex items-center justify-center gap-1.5 shadow rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    <Printer className="w-4 h-4 text-white" />
                    <span>Download / Print RFQ Summary</span>
                  </button>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full py-2 text-xs font-bold text-[#9B332C] hover:underline font-royal-title"
                >
                  Start New Inquiry or Continue Browsing
                </button>
              </div>
            ) : inquiryItems.length === 0 ? (
              /* Empty Basket State */
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#FDF0F3] rounded-full mx-auto flex items-center justify-center text-[#C8376B] border border-[#F3CAD6] shadow-inner">
                  <ShoppingBag className="w-8 h-8 opacity-60 text-[#C8376B]" />
                </div>
                <h4 className="font-playfair text-lg text-[#1F1612] font-bold">
                  Your Wholesale Basket is Empty
                </h4>
                <p className="text-xs text-stone-600 max-w-xs mx-auto font-light">
                  Browse our quilted bags, vanity pouches, and home textiles to add items to your wholesale quotation inquiry.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => {
                      closeInquiryDrawer();
                      onNavigate('/shop');
                    }}
                    className="pill-btn-rose text-xs px-6 py-2.5"
                  >
                    Browse Catalog
                  </button>
                  <button
                    onClick={() => {
                      closeInquiryDrawer();
                      onNavigate('/custom-manufacturing');
                    }}
                    className="pill-btn-outline text-xs px-6 py-2.5"
                  >
                    Custom Project
                  </button>
                </div>
              </div>
            ) : (
              /* Itemized Product List */
              <>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-stone-200">
                    <span className="text-xs font-bold text-[#1F1612] uppercase tracking-wider font-royal-title">
                      Selected Items ({inquiryItems.length})
                    </span>
                    <button
                      onClick={clearInquiry}
                      className="text-[11px] text-[#C8376B] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear All</span>
                    </button>
                  </div>

                  {inquiryItems.map((item) => (
                    <div 
                      key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="bg-[#FAF5EE] p-3.5 rounded-2xl border border-[#D4AF37]/35 flex gap-3 shadow-sm relative group hover:border-[#D4AF37] transition-all"
                    >
                      <picture className="w-16 h-20 shrink-0 block">
                        <source srcSet={resolveWebpImage(item.product.images[0])} type="image/webp" />
                        <img 
                          src={resolveProductImage(item.product.images[0])} 
                          alt={item.product.name}
                          width="64"
                          height="80"
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-20 rounded-xl object-cover border border-[#D4AF37]/30 shrink-0 shadow-sm"
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            if (!target.dataset.fallbackTried) {
                              target.dataset.fallbackTried = 'true';
                              target.src = resolveProductImage('/products/duffle-kantha-patchwork.jpg');
                            }
                          }}
                        />
                      </picture>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h5 className="font-playfair text-xs font-bold text-[#241A16] line-clamp-1">
                              {item.product.name}
                            </h5>
                            <button
                              onClick={() => removeFromInquiry(item.product.id, item.selectedColor, item.selectedSize)}
                              className="text-stone-400 hover:text-[#9B332C] p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[10px] text-stone-600 block mt-0.5">
                            SKU: {item.product.sku} | Color: <strong>{item.selectedColor}</strong> | Size: <strong>{item.selectedSize}</strong>
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#D4AF37]/20">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateInquiryQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 5)}
                              className="w-6 h-6 rounded-full bg-[#EFE4D6] text-[#241A16] font-bold text-xs flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#241A16] transition-colors"
                            >
                              -
                            </button>
                            <span className="w-12 text-center text-xs font-bold text-[#241A16]">
                              {item.quantity} pcs
                            </span>
                            <button
                              onClick={() => updateInquiryQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 5)}
                              className="w-6 h-6 rounded-full bg-[#EFE4D6] text-[#241A16] font-bold text-xs flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#241A16] transition-colors"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-[10px] text-[#9B332C] font-bold bg-[#F7ECE5] border border-[#9B332C]/30 px-2.5 py-0.5 rounded-full font-royal-title">
                            Catalogue MOQ
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Buyer Information Form */}
                <form onSubmit={handleSubmitOfficialRfq} className="bg-[#FAF5EE] p-5 rounded-[24px] border border-[#D4AF37]/35 space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#D4AF37]/25">
                    <Building className="w-4 h-4 text-[#9B332C]" />
                    <span className="text-xs font-bold text-[#241A16] uppercase tracking-wider font-royal-title">
                      Buyer &amp; Delivery Information
                    </span>
                  </div>

                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#241A16] uppercase mb-0.5 font-royal-title">
                        Your Full Name *
                      </label>
                      <input 
                        type="text" 
                        value={contactName}
                        onChange={e => setContactName(e.target.value)}
                        placeholder="e.g. Elena Rossi"
                        className="w-full px-3 py-2 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C] focus:bg-[#FAF5EE]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#241A16] uppercase mb-0.5 font-royal-title">
                        Company / Boutique Name <span className="text-stone-400 font-normal lowercase">(Optional)</span>
                      </label>
                      <input 
                        type="text" 
                        value={companyName}
                        onChange={e => setCompanyName(e.target.value)}
                        placeholder="e.g. Silk &amp; Sand Studios"
                        className="w-full px-3 py-2 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C] focus:bg-[#FAF5EE]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#241A16] uppercase mb-0.5 font-royal-title">
                      Official Business Email *
                    </label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="buyer@domain.com"
                      className="w-full px-3 py-2 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C] focus:bg-[#FAF5EE]"
                      required
                    />
                  </div>

                  <div>
                    <CountrySelect
                      value={country}
                      onChange={setCountry}
                      required={false}
                      label="Destination Country (Optional)"
                      selectClassName="bg-[#F5EDE1]"
                    />
                  </div>

                  <div>
                    <PhoneInputWithCountry
                      phone={phone}
                      countryCode={countryCode}
                      onPhoneChange={setPhone}
                      onCountryCodeChange={setCountryCode}
                      required={true}
                      label="WhatsApp / Contact Number *"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#241A16] uppercase mb-0.5 font-royal-title">
                      Specific Notes / Target Timeline <span className="text-stone-400 font-normal lowercase">(Optional)</span>
                    </label>
                    <textarea 
                      rows={2}
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      placeholder="Add specific color combinations, packaging instructions or target delivery dates..."
                      className="w-full px-3 py-2 bg-[#F5EDE1] border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C] focus:bg-[#FAF5EE]"
                    ></textarea>
                  </div>

                  {/* Milestone Policy Callout */}
                  <div className="p-2.5 rounded-xl bg-[#FAF0EB] border border-[#EACAC0] text-[11px] text-[#241A16] flex items-center justify-between">
                    <span className="font-semibold text-stone-700">60% Advance • 40% Pre-Dispatch (WhatsApp Video Proof)</span>
                    <button 
                      type="button" 
                      onClick={() => openPolicyModal('privacy')} 
                      className="text-[#9B332C] underline font-bold text-[10px] cursor-pointer shrink-0 ml-2"
                    >
                      Policy Details
                    </button>
                  </div>

                  {/* Submission Buttons */}
                  <div className="pt-1 space-y-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full pill-btn-rose py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-full shadow-lg"
                    >
                      <FileText className="w-4 h-4 text-white" />
                      <span>{isSubmitting ? 'Generating Quotation Ticket...' : 'Submit Official Wholesale RFQ'}</span>
                    </button>

                    <a
                      href={buildWhatsAppBasketEnquiryUrl(inquiryItems)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-full shadow transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-white" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href="https://www.instagram.com/ramamtextiles"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full pill-btn-rani py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-full shadow"
                    >
                      <InstagramIcon className="w-4 h-4 text-white" />
                      <span>Quick Inquiry via Instagram DM</span>
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Footer Security Badge */}
          <div className="p-3 bg-[#EFE4D6] border-t border-[#D4AF37]/30 text-center text-[11px] text-stone-700 flex items-center justify-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#9B332C]" />
            <span>Confidential B2B Pricing • Direct Manufacturer Rates • FOB Jaipur</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InquiryDrawer;
