import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Check, ChevronDown, Search, Upload, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../hooks/useSiteConfig';

const INQUIRY_TYPES = [
  'Custom Embroidery',
  'Private Label Manufacturing',
  'White Label Manufacturing',
  'Bulk Product Development',
  'Other Business Inquiry',
] as const;

const PRODUCT_CATEGORIES = [
  'Tote Bags',
  'Cushion Covers',
  'T-Shirts',
  'Hoodies',
  'Dresses & Apparel',
  'Pouches & Purses',
  'Other / Multiple Products',
] as const;

const DESIGN_PREFERENCES = [
  {
    value: 'I have my own design.',
    label: 'Client-Supplied Artwork',
    hint: 'Ready logos, motifs, or vector files.',
  },
  {
    value: 'I need original design development.',
    label: 'Original Concept Development',
    hint: 'Bespoke artwork created around your brand.',
  },
  {
    value: 'I want to discuss design options.',
    label: 'Collaborative Consultation',
    hint: 'Explore placement, stitch styles & direction.',
  },
] as const;

const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.pdf', '.svg', '.ai', '.eps'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function mapInitialCategory(rawCategory: string): string[] {
  if (!rawCategory) return [];
  const normalized = rawCategory.trim();
  if ((PRODUCT_CATEGORIES as readonly string[]).includes(normalized)) {
    return [normalized];
  }
  if (normalized.toLowerCase() === 'dresses') {
    return ['Dresses & Apparel'];
  }
  return ['Other / Multiple Products'];
}

interface InquiryFormValues {
  companyName: string;
  contactPerson: string;
  email: string;
  country: string;
  websiteUrl: string;
  inquiryType: string;
  productCategories: string[];
  orderQuantity: string;
  designPreference: string;
  specifications: string;
  expectedTimeline: string;
  additionalRequirements: string;
}

interface InquiryFormProps {
  initialProductCategory?: string;
}

interface SubmissionSuccessState {
  referenceId: string;
  emailDispatched: boolean;
  message: string;
}

interface CountryComboboxProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  hasError: boolean;
}

function CountryCombobox({ id, value, onChange, onBlur, hasError }: CountryComboboxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((country) => country.toLowerCase().includes(q));
  }, [searchQuery]);

  useEffect(() => {
    if (open) {
      setHighlightedIndex(0);
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 15);
      return () => window.clearTimeout(timer);
    }
    setSearchQuery('');
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
        onBlur();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open, onBlur]);

  const handleSelect = (country: string) => {
    onChange(country);
    setOpen(false);
    onBlur();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredCountries.length ? Math.min(prev + 1, filteredCountries.length - 1) : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredCountries[highlightedIndex];
      if (target) {
        handleSelect(target);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      onBlur();
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-listbox`}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-[48px] bg-white border rounded-lg px-4 text-left font-sans text-[14.5px] flex items-center justify-between gap-2 transition-colors focus:outline-none ${
          hasError
            ? 'border-[#8C2D2D] focus:border-[#8C2D2D] focus:ring-2 focus:ring-[#8C2D2D]/15'
            : open
              ? 'border-[#B08A60] ring-2 ring-[#B08A60]/18'
              : 'border-[#0B1D38]/15 hover:border-[#0B1D38]/35 focus:border-[#B08A60] focus:ring-2 focus:ring-[#B08A60]/18'
        }`}
      >
        <span className={value ? 'text-[#0B1D38] truncate' : 'text-[#0B1D38]/42 truncate'}>
          {value || 'Select destination market'}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#0B1D38]/55 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#B08A60]' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 bg-white border border-[#B08A60]/45 rounded-xl shadow-[0_18px_40px_-16px_rgba(11,29,56,0.22)] overflow-hidden">
          <div className="p-2.5 border-b border-[#0B1D38]/10 bg-[#F7F4EE]">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#0B1D38]/50 absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search country..."
                aria-label="Search country"
                className="w-full h-[40px] bg-white border border-[#0B1D38]/15 rounded-lg pl-9 pr-8 font-sans text-[14px] text-[#0B1D38] placeholder:text-[#0B1D38]/45 focus:outline-none focus:border-[#B08A60]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-[#0B1D38]/50 hover:text-[#0B1D38]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <ul
            id={`${id}-listbox`}
            role="listbox"
            className="max-h-[240px] overflow-y-auto py-1.5"
          >
            {filteredCountries.length === 0 ? (
              <li className="px-4 py-3 font-sans text-[14px] text-[#0B1D38]/60">
                No matching country found.
              </li>
            ) : (
              filteredCountries.map((country, idx) => {
                const isSelected = value === country;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={country} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(country)}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      className={`w-full px-4 py-2.5 text-left font-sans text-[14px] flex items-center justify-between gap-2 transition-colors ${
                        isSelected
                          ? 'bg-[#0B1D38] text-white font-medium'
                          : isHighlighted
                            ? 'bg-[#F7F4EE] text-[#0B1D38]'
                            : 'text-[#0B1D38] hover:bg-[#F7F4EE]'
                      }`}
                    >
                      <span>{country}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#C8A477] shrink-0" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

const inputBaseClass = (hasError: boolean) =>
  `w-full h-[48px] bg-white border rounded-lg px-4 font-sans text-[14.5px] text-[#0B1D38] placeholder:text-[#0B1D38]/40 transition-colors focus:outline-none ${
    hasError
      ? 'border-[#8C2D2D] focus:border-[#8C2D2D] focus:ring-2 focus:ring-[#8C2D2D]/15'
      : 'border-[#0B1D38]/15 hover:border-[#0B1D38]/35 focus:border-[#B08A60] focus:ring-2 focus:ring-[#B08A60]/18'
  }`;

const textareaBaseClass = (hasError: boolean) =>
  `w-full bg-white border rounded-lg px-4 py-3 font-sans text-[14.5px] leading-[1.6] text-[#0B1D38] placeholder:text-[#0B1D38]/40 transition-colors focus:outline-none resize-y ${
    hasError
      ? 'border-[#8C2D2D] focus:border-[#8C2D2D] focus:ring-2 focus:ring-[#8C2D2D]/15'
      : 'border-[#0B1D38]/15 hover:border-[#0B1D38]/35 focus:border-[#B08A60] focus:ring-2 focus:ring-[#B08A60]/18'
  }`;

const labelClass =
  'block font-sans text-[13px] font-medium text-[#0B1D38]/90 mb-2 tracking-[0.01em]';
const errorTextClass = 'mt-1.5 font-sans text-[12.5px] font-medium text-[#8C2D2D]';

export function InquiryForm({ initialProductCategory = '' }: InquiryFormProps) {
  const siteConfig = useSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const submitLockRef = useRef<boolean>(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [successData, setSuccessData] = useState<SubmissionSuccessState | null>(null);

  // ========================= edit start ===========================

// Automatically return to a fresh inquiry form after 8 seconds.
useEffect(() => {
  if (!successData) return;

  const timer = window.setTimeout(() => {
    setSuccessData(null);
  }, 8000);

  return () => window.clearTimeout(timer);
}, [successData]);

  // ========================= edit end ===========================

  const initialCategories = useMemo(
    () => mapInitialCategory(initialProductCategory),
    [initialProductCategory]
  );

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    defaultValues: {
      companyName: '',
      contactPerson: '',
      email: '',
      country: '',
      websiteUrl: '',
      inquiryType: '',
      productCategories: initialCategories,
      orderQuantity: '',
      designPreference: '',
      specifications: '',
      expectedTimeline: '',
      additionalRequirements: '',
    },
  });

  useEffect(() => {
    if (initialCategories.length > 0) {
      setValue('productCategories', initialCategories);
    }
  }, [initialCategories, setValue]);

  const validateAndSetFile = (file: File | null | undefined) => {
    setFileError('');
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
      setFileError(
        'Unsupported file format. Accepted formats: PNG, JPG, JPEG, WEBP, PDF, SVG, AI, EPS.'
      );
      if (fileInputRef.current) fileInputRef.current.value = '';
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFileError('File exceeds the 10MB maximum upload limit.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    validateAndSetFile(droppedFile);
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmit = async (values: InquiryFormValues) => {
    if (fileError || submitLockRef.current) return;

    submitLockRef.current = true;
    setServerError('');
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('companyName', values.companyName.trim());
      formData.append('contactPerson', values.contactPerson.trim());
      formData.append('email', values.email.trim());
      formData.append('country', values.country);
      formData.append('websiteUrl', values.websiteUrl.trim());
      formData.append('inquiryType', values.inquiryType);
      formData.append('productCategory', values.productCategories.join(', '));
      formData.append('orderQuantity', values.orderQuantity.trim());
      formData.append('designPreference', values.designPreference);
      formData.append('specifications', values.specifications.trim());
      formData.append('expectedDeliveryDate', values.expectedTimeline.trim());
      formData.append('additionalRequirements', values.additionalRequirements.trim());

      if (selectedFile) {
        formData.append('designReference', selectedFile);
      }

      const response = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok || !payload.success) {
        throw new Error(
          payload.message || 'Unable to submit your inquiry. Please verify your entries.'
        );
      }

      setSuccessData({
        referenceId: payload.referenceId,
        emailDispatched: Boolean(payload.emailDispatched),
        message: payload.message,
      });
      reset();
      clearSelectedFile();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'A network error occurred while submitting your inquiry. Please try again.'
      );
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="py-4 sm:py-6 text-left max-w-2xl">
        <p className="font-sans text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#B08A60]">
          Inquiry Confirmed
        </p>
        <h2 className="mt-2 font-serif text-[30px] sm:text-[38px] font-normal text-[#0B1D38] leading-tight">
          Thank You for Your Project Brief.
        </h2>
        <p className="mt-3.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.7] text-[#0B1D38]/80">
          {successData.message}
        </p>

        <div className="mt-6 py-4 border-y border-[#B08A60]/25 flex flex-col sm:flex-row sm:items-center justify-start gap-2 sm:gap-5">
          <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#B08A60]">
            Reference ID
          </span>
          <span className="font-mono text-[17px] font-semibold text-[#0B1D38] tabular-nums break-all">
            {successData.referenceId}
          </span>
        </div>

        {!successData.emailDispatched && (
          <p className="mt-4 font-sans text-[13.5px] leading-[1.6] text-[#0B1D38]/68">
            Your project brief and attached reference file have been securely recorded with our
            inquiry desk. Outbound email forwarding activates once SMTP credentials are configured on
            the server.
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="h-[48px] px-7 rounded-lg bg-[#0B1D38] hover:bg-[#132B4F] text-white font-sans text-[12.5px] font-semibold tracking-[0.15em] uppercase transition-colors cursor-pointer"
          >
            Submit Another Inquiry
          </button>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[48px] px-7 rounded-lg bg-white border border-[#0B1D38]/22 hover:border-[#B08A60] text-[#0B1D38] font-sans text-[12.5px] font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center transition-colors"
            >
              Discuss on WhatsApp
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="min-w-0 text-left">
      {/* Unified Left-Aligned Sheet Subheader */}
      <div className="pb-6 sm:pb-7 border-b border-[#B08A60]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-left">
        <div>
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B08A60]">
            Project Quotation Dossier
          </p>
          <h2 className="mt-1.5 font-serif text-[28px] sm:text-[34px] font-normal text-[#0B1D38] leading-[1.1] tracking-[-0.015em]">
            Share Your Manufacturing Requirements
          </h2>
        </div>
        <p className="font-sans text-[12.5px] text-[#0B1D38]/60 shrink-0">
          Fields marked <span className="text-[#B08A60] font-semibold">*</span> are required
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-6 rounded-lg bg-[#8C2D2D]/8 border border-[#8C2D2D]/40 px-4 py-3.5 font-sans text-[14px] text-[#8C2D2D]"
        >
          {serverError}
        </div>
      )}

      {/* 01 · ORGANIZATION & CONTACT */}
      <section aria-labelledby="section-business-details" className="pt-7 pb-8 border-b border-[#B08A60]/22">
        <div className="flex items-baseline gap-2.5 mb-5">
          <span className="font-serif italic text-[19px] text-[#B08A60] tabular-nums leading-none">
            01
          </span>
          <h3
            id="section-business-details"
            className="font-serif text-[23px] sm:text-[25px] font-normal text-[#0B1D38]"
          >
            Organization &amp; Contact
          </h3>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-5">
            <div>
              <label htmlFor="companyName" className={labelClass}>
                Company / Brand Name <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="companyName"
                control={control}
                rules={{
                  required: 'Company or brand name is required.',
                  validate: (v) => v.trim().length > 0 || 'Company or brand name is required.',
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    id="companyName"
                    type="text"
                    placeholder="e.g., Atelier Solenne Ltd."
                    aria-invalid={Boolean(errors.companyName)}
                    className={inputBaseClass(Boolean(errors.companyName))}
                  />
                )}
              />
              {errors.companyName && <p className={errorTextClass}>{errors.companyName.message}</p>}
            </div>

            <div>
              <label htmlFor="contactPerson" className={labelClass}>
                Contact Person &amp; Role <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="contactPerson"
                control={control}
                rules={{
                  required: 'Contact person is required.',
                  validate: (v) => v.trim().length > 0 || 'Contact person is required.',
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    id="contactPerson"
                    type="text"
                    placeholder="Full name & designation"
                    aria-invalid={Boolean(errors.contactPerson)}
                    className={inputBaseClass(Boolean(errors.contactPerson))}
                  />
                )}
              />
              {errors.contactPerson && (
                <p className={errorTextClass}>{errors.contactPerson.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className={labelClass}>
                Business Email <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: 'Business email is required.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid business email address.',
                  },
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    id="email"
                    type="email"
                    placeholder="sourcing@yourbrand.com"
                    aria-invalid={Boolean(errors.email)}
                    className={inputBaseClass(Boolean(errors.email))}
                  />
                )}
              />
              {errors.email && <p className={errorTextClass}>{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="country" className={labelClass}>
                Country / Destination Market <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="country"
                control={control}
                rules={{ required: 'Please select your country.' }}
                render={({ field }) => (
                  <CountryCombobox
                    id="country"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    hasError={Boolean(errors.country)}
                  />
                )}
              />
              {errors.country && <p className={errorTextClass}>{errors.country.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-5">
            <div>
              <label htmlFor="inquiryType" className={labelClass}>
                Partnership Model <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="inquiryType"
                control={control}
                rules={{ required: 'Please select the type of inquiry.' }}
                render={({ field }) => (
                  <div className="relative">
                    <select
                      {...field}
                      id="inquiryType"
                      aria-invalid={Boolean(errors.inquiryType)}
                      className={`${inputBaseClass(Boolean(errors.inquiryType))} appearance-none pr-10 cursor-pointer ${
                        !field.value ? 'text-[#0B1D38]/42' : 'text-[#0B1D38]'
                      }`}
                    >
                      <option value="">Select partnership model</option>
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type} className="text-[#0B1D38]">
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#0B1D38]/55 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                )}
              />
              {errors.inquiryType && <p className={errorTextClass}>{errors.inquiryType.message}</p>}
            </div>

            <div>
              <label htmlFor="websiteUrl" className={labelClass}>
                Website / Brand Portfolio{' '}
                <span className="font-normal text-[#0B1D38]/50">(Optional)</span>
              </label>
              <Controller
                name="websiteUrl"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="websiteUrl"
                    type="url"
                    placeholder="https://yourbrand.com"
                    className={inputBaseClass(false)}
                  />
                )}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 · PRODUCTION SCOPE & ARTWORK */}
      <section aria-labelledby="section-project-requirements" className="pt-8 pb-8 border-b border-[#B08A60]/22">
        <div className="flex items-baseline gap-2.5 mb-5">
          <span className="font-serif italic text-[19px] text-[#B08A60] tabular-nums leading-none">
            02
          </span>
          <h3
            id="section-project-requirements"
            className="font-serif text-[23px] sm:text-[25px] font-normal text-[#0B1D38]"
          >
            Production Scope &amp; Artwork
          </h3>
        </div>

        <div className="space-y-6">
          {/* Product Categories */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
              <span id="product-categories-label" className="font-sans text-[13px] font-medium text-[#0B1D38]/90">
                Product Categories <span className="text-[#B08A60]">*</span>
              </span>
              <span className="font-sans text-[12px] text-[#0B1D38]/55">
                Select one or more categories
              </span>
            </div>

            <Controller
              name="productCategories"
              control={control}
              rules={{
                validate: (selected) =>
                  (Array.isArray(selected) && selected.length > 0) ||
                  'Please select at least one product category.',
              }}
              render={({ field }) => {
                const toggleCategory = (category: string) => {
                  const current = field.value || [];
                  if (current.includes(category)) {
                    field.onChange(current.filter((item) => item !== category));
                  } else {
                    field.onChange([...current, category]);
                  }
                };

                return (
                  <div
                    role="group"
                    aria-labelledby="product-categories-label"
                    className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 gap-2.5"
                  >
                    {PRODUCT_CATEGORIES.map((category) => {
                      const isSelected = (field.value || []).includes(category);
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleCategory(category)}
                          className={`min-h-[44px] px-3.5 py-2 rounded-lg border text-left font-sans text-[14px] flex items-center justify-between gap-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] ${
                            isSelected
                              ? 'bg-[#0B1D38] border-[#0B1D38] text-white font-medium'
                              : 'bg-white border-[#0B1D38]/14 text-[#0B1D38]/85 hover:border-[#B08A60]'
                          }`}
                        >
                          <span>{category}</span>
                          <span
                            aria-hidden="true"
                            className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#B08A60] border-[#B08A60] text-[#0B1D38]'
                                : 'border-[#0B1D38]/25 bg-transparent'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              }}
            />
            {errors.productCategories && (
              <p className={errorTextClass}>{errors.productCategories.message}</p>
            )}
          </div>

          {/* Volume + Target Delivery Timeline */}
          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-5">
            <div>
              <label htmlFor="orderQuantity" className={labelClass}>
                Estimated Order Volume (Units) <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="orderQuantity"
                control={control}
                rules={{
                  required: 'Estimated order quantity is required.',
                  validate: (val) => {
                    const num = Number(val);
                    if (!Number.isFinite(num) || num <= 0) {
                      return 'Please enter a positive numeric quantity.';
                    }
                    return true;
                  },
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    id="orderQuantity"
                    type="number"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    placeholder="e.g., 250 units"
                    aria-invalid={Boolean(errors.orderQuantity)}
                    className={`${inputBaseClass(Boolean(errors.orderQuantity))} tabular-nums`}
                  />
                )}
              />
              {errors.orderQuantity && (
                <p className={errorTextClass}>{errors.orderQuantity.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="expectedTimeline" className={labelClass}>
                Target Production Timeline{' '}
                <span className="font-normal text-[#0B1D38]/50">(Optional)</span>
              </label>
              <Controller
                name="expectedTimeline"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="expectedTimeline"
                    type="text"
                    placeholder="e.g., 6–8 weeks or target launch window"
                    className={inputBaseClass(false)}
                  />
                )}
              />
            </div>
          </div>

          {/* Design Approach */}
          <div>
            <span id="design-preference-label" className={labelClass}>
              Design Approach <span className="text-[#B08A60]">*</span>
            </span>

            <Controller
              name="designPreference"
              control={control}
              rules={{ required: 'Please select a design approach.' }}
              render={({ field }) => (
                <div
                  role="radiogroup"
                  aria-labelledby="design-preference-label"
                  className="grid grid-cols-1 min-[600px]:grid-cols-3 gap-3"
                >
                  {DESIGN_PREFERENCES.map((option) => {
                    const isSelected = field.value === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => field.onChange(option.value)}
                        className={`p-3.5 sm:p-4 rounded-lg border text-left flex items-start gap-3 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] ${
                          isSelected
                            ? 'bg-white border-[#B08A60] ring-1 ring-[#B08A60]'
                            : 'bg-white border-[#0B1D38]/14 hover:border-[#0B1D38]/32'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'border-[#0B1D38] bg-[#0B1D38]'
                              : 'border-[#0B1D38]/32 bg-white'
                          }`}
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#C8A477]" />}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block font-sans text-[13.5px] leading-snug ${
                              isSelected ? 'text-[#0B1D38] font-semibold' : 'text-[#0B1D38]/90 font-medium'
                            }`}
                          >
                            {option.label}
                          </span>
                          <span className="mt-1 block font-sans text-[12px] leading-[1.45] text-[#0B1D38]/60">
                            {option.hint}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            />
            {errors.designPreference && (
              <p className={errorTextClass}>{errors.designPreference.message}</p>
            )}
          </div>

          {/* Product Specifications + Inline Artwork Attachment */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7">
              <label htmlFor="specifications" className={labelClass}>
                Product &amp; Embroidery Specifications <span className="text-[#B08A60]">*</span>
              </label>
              <Controller
                name="specifications"
                control={control}
                rules={{
                  required: 'Please provide product and embroidery specifications.',
                  validate: (v) =>
                    v.trim().length > 0 || 'Please provide product and embroidery specifications.',
                }}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="specifications"
                    rows={4}
                    placeholder="Describe fabric weight, garment or accessory style, embroidery placement, thread colors, and private-label finishing details..."
                    aria-invalid={Boolean(errors.specifications)}
                    className={textareaBaseClass(Boolean(errors.specifications))}
                  />
                )}
              />
              {errors.specifications && (
                <p className={errorTextClass}>{errors.specifications.message}</p>
              )}
            </div>

            <div className="lg:col-span-5">
              <label htmlFor="designReference" className={labelClass}>
                Design Reference / Tech Pack{' '}
                <span className="font-normal text-[#0B1D38]/50">(Optional)</span>
              </label>

              <div
                onClick={(e) => {
                  const target = e.target as HTMLElement;

                  // Keep the Replace and Remove controls independent from the upload-box click.
                  if (target.closest('button')) return;

                  fileInputRef.current?.click();
                }}
                onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Upload design reference or tech pack"
                aria-describedby="designReference-help"
                onDragEnter={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(false);
                }}
                onDrop={handleDrop}
                className={`rounded-lg border border-dashed bg-white px-4 py-4 min-h-[122px] flex items-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] ${
                  fileError
                    ? 'border-[#8C2D2D]'
                    : isDragging
                      ? 'border-[#B08A60] bg-[#FAF7F1]'
                      : 'border-[#B08A60]/55 hover:border-[#B08A60]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="designReference"
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,.pdf,.svg,.ai,.eps"
                  onChange={handleFileChange}
                  className="sr-only"
                  tabIndex={-1}
                />

                {selectedFile ? (
                  <div className="w-full flex flex-col gap-2.5 min-w-0">
                    <div className="min-w-0">
                      <p className="font-sans text-[13.5px] font-medium text-[#0B1D38] truncate">
                        {selectedFile.name}
                      </p>
                      <p className="mt-0.5 font-sans text-[12px] text-[#0B1D38]/60 tabular-nums">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB · Ready to attach
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="font-sans text-[12.5px] font-medium text-[#0B1D38] underline hover:text-[#B08A60] cursor-pointer"
                      >
                        Replace file
                      </button>
                      <button
                        type="button"
                        onClick={clearSelectedFile}
                        aria-label="Remove selected file"
                        className="inline-flex items-center gap-1 font-sans text-[12.5px] font-medium text-[#8C2D2D] hover:underline cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 pointer-events-none">
                    <div className="w-9 h-9 rounded-lg bg-[#F7F4EE] border border-[#B08A60]/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Upload className="w-4 h-4 text-[#B08A60]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-sans text-[13.5px] leading-snug text-[#0B1D38]">
                        Drop artwork here or <span className="font-semibold underline decoration-[#B08A60] underline-offset-4">browse files</span>
                      </p>
                      <p id="designReference-help" className="mt-1 font-sans text-[12px] leading-[1.45] text-[#0B1D38]/58">
                        PNG, JPG, PDF, SVG, AI, EPS · Max 10MB
                      </p>
                    </div>
                  </div>
                )}
              </div>
              {fileError && <p className={errorTextClass}>{fileError}</p>}
            </div>
          </div>

          {/* Optional Additional Requirements */}
          <div>
            <label htmlFor="additionalRequirements" className={labelClass}>
              Packaging, Compliance or Additional Notes{' '}
              <span className="font-normal text-[#0B1D38]/50">(Optional)</span>
            </label>
            <Controller
              name="additionalRequirements"
              control={control}
              render={({ field }) => (
                <textarea
                  {...field}
                  id="additionalRequirements"
                  rows={2}
                  placeholder="Custom woven labels, swing tags, destination market standards, or specific questions..."
                  className={textareaBaseClass(false)}
                />
              )}
            />
          </div>
        </div>
      </section>

      {/* LEFT-ALIGNED EXECUTIVE SUBMISSION FOOTER INSIDE THE SINGLE BOX */}
      <div className="pt-8 border-t border-[#B08A60]/25 flex flex-col items-start text-left gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto sm:min-w-[290px] h-[52px] px-9 rounded-lg bg-[#0B1D38] hover:bg-[#132B4F] text-white font-sans text-[12.5px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
        >
          {submitting ? 'Submitting Project Inquiry...' : 'Submit Project Inquiry →'}
        </button>

        <div className="max-w-xl space-y-1.5">
          <p className="font-sans text-[13px] leading-[1.55] text-[#0B1D38]/68">
            Your business inquiry and uploaded artwork files remain strictly confidential and are
            reviewed solely for your quotation.
          </p>
          <p className="font-sans text-[13.5px] text-[#0B1D38]/82">
            Prefer a direct conversation?{' '}
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0B1D38] underline decoration-[#B08A60] underline-offset-4 hover:text-[#B08A60] transition-colors"
              >
                Chat via WhatsApp →
              </a>
            ) : (
              <a
                href="#whatsapp-config-note"
                className="font-medium text-[#0B1D38] underline decoration-[#B08A60] underline-offset-4 hover:text-[#B08A60] transition-colors"
              >
                Use Direct B2B Desk
              </a>
            )}
          </p>
        </div>
      </div>
    </form>
  );
}
