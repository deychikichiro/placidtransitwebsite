"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Icon from "@/components/Icon";

type OptionCard = { label: string; icon: string; value: string };

interface Step {
  id: string;
  type: "choice" | "multichoice" | "text" | "tel" | "email" | "date";
  question: string;
  hint?: string;
  options?: OptionCard[];
  placeholder?: string;
  required?: boolean;
}

const steps: Step[] = [
  {
    id: "service",
    type: "choice",
    question: "What type of move do you need?",
    hint: "Select the one that best describes your situation.",
    options: [
      { label: "Local Move", icon: "home", value: "Local Move" },
      { label: "Regional Move", icon: "truck", value: "Regional Move" },
      { label: "Commercial", icon: "building", value: "Commercial Move" },
      { label: "Specialty Item", icon: "piano", value: "Specialty Move" },
      { label: "Junk Removal", icon: "trash", value: "Junk Removal" },
      { label: "Packing Only", icon: "package", value: "Packing & Unpacking" },
    ],
  },
  {
    id: "date",
    type: "date",
    question: "When are you planning to move?",
    hint: "Give us your best estimate — even a rough timeframe helps.",
    placeholder: "Select a date",
  },
  {
    id: "from",
    type: "text",
    question: "Where are you moving FROM?",
    hint: "City, zip code, or full address.",
    placeholder: "e.g. Chicago, IL 60601",
  },
  {
    id: "to",
    type: "text",
    question: "Where are you moving TO?",
    hint: "City, zip code, or full address.",
    placeholder: "e.g. Schaumburg, IL 60173",
  },
  {
    id: "size",
    type: "choice",
    question: "How big is your current space?",
    hint: "This helps us estimate the crew size and truck needed.",
    options: [
      { label: "Studio", icon: "bed", value: "Studio" },
      { label: "1 Bedroom", icon: "bed", value: "1 Bedroom" },
      { label: "2 Bedrooms", icon: "bed", value: "2 Bedrooms" },
      { label: "3 Bedrooms", icon: "home", value: "3 Bedrooms" },
      { label: "4+ Bedrooms", icon: "home", value: "4+ Bedrooms" },
      { label: "Office / Commercial", icon: "building", value: "Office/Commercial" },
    ],
  },
  {
    id: "special",
    type: "multichoice",
    question: "Any special items?",
    hint: "Select all that apply — these may require extra equipment.",
    options: [
      { label: "Piano", icon: "piano", value: "Piano" },
      { label: "Pool Table", icon: "ball", value: "Pool Table" },
      { label: "Safe / Vault", icon: "lock", value: "Safe" },
      { label: "Fine Art", icon: "image", value: "Fine Art" },
      { label: "None", icon: "ban", value: "None" },
    ],
  },
  {
    id: "packing",
    type: "choice",
    question: "Do you need packing services?",
    hint: "We can pack everything, just fragile items, or nothing — your choice.",
    options: [
      { label: "Yes, pack everything", icon: "package", value: "Full Packing" },
      { label: "Just fragile items", icon: "glass", value: "Fragile Packing" },
      { label: "No, I'll pack myself", icon: "user", value: "No Packing" },
    ],
  },
  {
    id: "name",
    type: "text",
    question: "What's your name?",
    placeholder: "Your full name",
  },
  {
    id: "phone",
    type: "tel",
    question: "Best phone number to reach you?",
    placeholder: "(XXX) XXX-XXXX",
  },
  {
    id: "email",
    type: "email",
    question: "And your email address?",
    hint: "We'll send your quote confirmation here.",
    placeholder: "you@example.com",
  },
];

const ADDRESS_STEPS = ["from", "to"];

type Prediction = { description: string; place_id: string };

export default function QuoteForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = steps[currentStep];
  const progress = ((currentStep) / steps.length) * 100;
  const currentValue = answers[step.id];
  const isAddressStep = ADDRESS_STEPS.includes(step.id);

  // Each new question starts at the top of the screen on phones
  useEffect(() => {
    if (currentStep > 0 && window.scrollY > 0) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const fetchPredictions = useCallback(async (input: string) => {
    if (input.length < 2) { setPredictions([]); return; }
    const res = await fetch(`/api/places?input=${encodeURIComponent(input)}`);
    const data = await res.json();
    setPredictions(data.predictions ?? []);
    setShowDropdown(true);
  }, []);

  const handleChoice = (value: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
    setTimeout(() => goNext(), 280);
  };

  const handleMultiChoice = (value: string) => {
    setAnswers((prev) => {
      const existing = (prev[step.id] as string[]) || [];
      if (value === "None") return { ...prev, [step.id]: ["None"] };
      const withoutNone = existing.filter((v) => v !== "None");
      const updated = withoutNone.includes(value)
        ? withoutNone.filter((v) => v !== value)
        : [...withoutNone, value];
      return { ...prev, [step.id]: updated.length ? updated : [] };
    });
  };

  const handleText = (value: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
    if (isAddressStep) {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => fetchPredictions(value), 300);
    }
  };

  const selectPrediction = (description: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: description }));
    setPredictions([]);
    setShowDropdown(false);
  };

  const goNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1);
    else handleSubmit();
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const canAdvance = () => {
    const val = answers[step.id];
    if (!val) return false;
    if (Array.isArray(val)) return val.length > 0;
    return val.trim().length > 0;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
    } catch (e) {
      console.error(e);
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto mb-6">
            <Icon name="check" className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <h2
            className="text-brand-charcoal text-3xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Quote Request Sent!
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-4">
            Thank you, <strong>{answers.name as string}</strong>! We received your request and will get back to you within the hour during business hours.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            In the meantime, feel free to call us directly at{" "}
            <a href="tel:3127715837" className="text-brand-red font-semibold">
              (312) 771-5837
            </a>
          </p>
          <a
            href="/"
            className="inline-block bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-7 py-3 rounded text-base transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
        {/* Progress bar */}
        <div className="w-full h-1 bg-gray-200">
          <div
            className="h-full bg-brand-red transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step counter */}
        <div className="px-6 pt-3 sm:pt-4 text-center">
          <span className="text-xs text-gray-400 font-medium tracking-wide">
            {currentStep + 1} of {steps.length}
          </span>
        </div>

        {/* Question area */}
        <div className="flex flex-col items-center px-5 sm:px-6 pt-3 sm:pt-6 pb-6 sm:pb-10">
          <div className="w-full max-w-xl">
            {/* Question */}
            <h2
              className="text-brand-charcoal text-2xl sm:text-3xl mb-2 text-center"
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: "1.25" }}
            >
              {step.question}
            </h2>
            {step.hint && (
              <p className="text-gray-400 text-sm text-center mb-4 sm:mb-8">{step.hint}</p>
            )}
            {!step.hint && <div className="mb-4 sm:mb-8" />}

            {/* Choices */}
            {step.type === "choice" && step.options && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {step.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleChoice(opt.value)}
                    className={`flex sm:flex-col items-center justify-center gap-2 px-3 py-4 sm:p-5 rounded-xl border-2 font-medium text-sm text-left sm:text-center transition-all ${
                      currentValue === opt.value
                        ? "border-brand-red bg-brand-red/5 text-brand-red"
                        : "border-gray-200 hover:border-brand-red/40 text-brand-charcoal hover:bg-gray-50"
                    }`}
                  >
                    <Icon name={opt.icon} className="w-5 h-5 sm:w-7 sm:h-7 text-brand-red flex-shrink-0" />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Multi-choices */}
            {step.type === "multichoice" && step.options && (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-6">
                  {step.options.map((opt) => {
                    const selected = ((currentValue as string[]) || []).includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleMultiChoice(opt.value)}
                        className={`flex sm:flex-col items-center justify-center gap-2 px-3 py-4 sm:p-5 rounded-xl border-2 font-medium text-sm text-left sm:text-center transition-all ${
                          selected
                            ? "border-brand-red bg-brand-red/5 text-brand-red"
                            : "border-gray-200 hover:border-brand-red/40 text-brand-charcoal hover:bg-gray-50"
                        }`}
                      >
                        <Icon name={opt.icon} className="w-5 h-5 sm:w-7 sm:h-7 text-brand-red flex-shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={goNext}
                    disabled={!canAdvance()}
                    className="bg-brand-red disabled:opacity-40 hover:bg-brand-red-dark text-white font-semibold px-10 py-3.5 rounded text-base transition-colors"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Text / email / tel / date inputs */}
            {["text", "tel", "email", "date"].includes(step.type) && (
              <div className="flex flex-col gap-5">
                <div className="relative">
                  <input
                    type={step.type}
                    value={(currentValue as string) || ""}
                    onChange={(e) => handleText(e.target.value)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                    placeholder={step.placeholder}
                    onKeyDown={(e) => e.key === "Enter" && canAdvance() && goNext()}
                    className="w-full border-0 border-b-2 border-gray-300 focus:border-brand-red text-brand-charcoal text-xl py-3 bg-transparent outline-none transition-colors placeholder:text-gray-300"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    autoFocus
                    autoComplete="off"
                  />
                  {isAddressStep && showDropdown && predictions.length > 0 && (
                    <ul className="absolute z-50 top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 overflow-hidden">
                      {predictions.map((p) => (
                        <li
                          key={p.place_id}
                          onMouseDown={() => selectPrediction(p.description)}
                          className="px-4 py-3 text-sm text-brand-charcoal hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                        >
                          {p.description}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={goNext}
                    disabled={!canAdvance()}
                    className="bg-brand-red disabled:opacity-40 hover:bg-brand-red-dark text-white font-semibold px-10 py-3.5 rounded text-base transition-colors"
                  >
                    {currentStep === steps.length - 1
                      ? submitting
                        ? "Sending…"
                        : "Submit Request →"
                      : "Continue →"}
                  </button>
                </div>
                <p className="text-center text-gray-400 text-xs">
                  Press <kbd className="border border-gray-300 px-1.5 py-0.5 rounded text-xs">Enter</kbd> to continue
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Back button */}
        {currentStep > 0 && (
          <div className="text-center pb-8">
            <button
              onClick={goBack}
              className="text-gray-400 hover:text-gray-600 text-sm transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
  );
}
