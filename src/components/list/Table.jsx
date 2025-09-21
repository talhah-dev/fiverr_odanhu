import React, { useEffect, useState } from "react";
import backbase from "../../context/BackbaseClient";
import SpinningWheel from "../loading/SpinningWheel";

// Drop‑in replacement for your current `Table` component.
// Renders a responsive 3‑column card grid with elegant hover actions
// (Quick View + Add to Cart) and a lightweight details modal.
export default function Table({ isMobile }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quickViewId, setQuickViewId] = useState(null);

  const placeholderLogo =
    "https://mphtthedyfbjvxqhvakb.supabase.co/storage/v1/object/public/brand-assets/1/founder/mylogo.png";
  const placeholderLook =
    "https://images.unsplash.com/photo-1619042220193-1764e5a87fce?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  useEffect(() => {
    const load = async () => {
      const { data: rows, error: fetchError } = await backbase
        .from("frontend_brands")
        .select("*")
        .order("followers", { ascending: false });
      if (fetchError) {
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      const enriched = await Promise.all(
        rows.map(async (b) => {
          const bucket = "brand-assets";
          const brandFolder = b.id.toString();

          const getFirstUrl = async (subfolder) => {
            const { data, error: listErr } = await backbase.storage
              .from(bucket)
              .list(`${brandFolder}/${subfolder}`, { limit: 1 });
            if (listErr || !data || data.length === 0) return null;
            const path = `${brandFolder}/${subfolder}/${data[0].name}`;
            const { data: publicUrlData, error: urlErr } = backbase.storage
              .from(bucket)
              .getPublicUrl(path);
            return urlErr ? null : publicUrlData.publicUrl;
          };

          const [lookUrl, logoUrl, founderUrl] = await Promise.all([
            getFirstUrl("look"),
            getFirstUrl("logo"),
            getFirstUrl("founder"),
          ]);

          return {
            ...b,
            followers:
              typeof b.followers === "number" && b.followers >= 1_000_000
                ? `${(b.followers / 1_000_000).toFixed(1)}M`
                : String(b.followers ?? "—"),
            founded: String(b.founded ?? "—"),
            image: lookUrl,
            logo: logoUrl,
            founder: { name: b.founder, image: founderUrl },
          };
        })
      );

      setBrands(enriched);
      setLoading(false);
    };

    load();
  }, []);

  const openQuickView = (id) => setQuickViewId(id);
  const closeQuickView = () => setQuickViewId(null);

  if (loading) return <SpinningWheel text="Loading Brands..." />;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <>
      <div id="list" className="bg-white/60 rounded-xl p-4 sm:p-6 md:mt-20 mt-10 lg:p-8 mx-auto">
        {/* Title */}
        <h2 className="text-2xl sm:text-4xl font-medium max-w-3xl mx-auto md:!leading-snug tracking-tight text-gray-900 text-center">
          You Already Know Where the Nike Store Is —
          <span className="text-orange-500"> Let’s Discover Something New</span>
        </h2>

        {/* Grid */}
        <div className="mt-6 md:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-4">
          {brands.map((brand) => (
            <Card
              key={brand.id}
              brand={brand}
              isMobile={!!isMobile}
              placeholderLook={placeholderLook}
              placeholderLogo={placeholderLogo}
              onQuickView={() => openQuickView(brand.id)}
              onAddToCart={() => {
                // replace with your real cart/add logic
                // e.g., dispatch Redux action or call API
                console.log("Add to cart:", brand.id);
              }}
            />
          ))}
        </div>

        {/* Quick View Modal */}
        <QuickView
          brand={brands.find((b) => b.id === quickViewId) || null}
          onClose={closeQuickView}
          placeholderLook={placeholderLook}
          placeholderLogo={placeholderLogo}
        />
      </div>
    </>
  );
}

function Card({
  brand,
  isMobile,
  placeholderLook,
  placeholderLogo,
  onQuickView,
  onAddToCart,
}) {
  return (
    <div className="group relative rounded-b-lg rounded-t-xl bg-white ring-1 ring-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-xl flex flex-col">
      {/* Media */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={brand.image || placeholderLook}
          alt={`${brand.name} look`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Hover overlay actions (desktop) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 sm:block hidden transition-opacity duration-300" />

        <div className="absolute sm:flex hidden inset-x-3 bottom-3 items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={onQuickView}
            className="pointer-events-auto inline-flex items-center justify-center rounded-lg bg-white/95 px-4 py-2 text-sm font-medium text-gray-900 shadow-md backdrop-blur hover:bg-white focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            Quick View
          </button>
          <button
            type="button"
            onClick={onAddToCart}
            className="pointer-events-auto inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        {/* Title row */}
        <div className="flex items-center gap-3">
          <img
            src={brand.logo || placeholderLogo}
            alt={`${brand.name} logo`}
            className="h-9 w-9 rounded-md ring-1 ring-gray-200 object-contain bg-white"
            loading="lazy"
          />
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
              {brand.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 ring-1 ring-gray-200">
                {brand.category || "—"}
              </span>
              <span>•</span>
              <span>{brand.location || "—"}</span>
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
          <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-orange-700 ring-1 ring-orange-200">
            {brand.followers} followers
          </span>
          <span className="inline-flex items-center rounded-full bg-gray-50 px-2.5 py-0.5 text-gray-700 ring-1 ring-gray-200">
            Founded {brand.founded}
          </span>
        </div>

        {/* Description (clamped to 2 lines) */}
        {brand.description && (
          <p
            className="text-sm text-gray-600"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {brand.description}
          </p>
        )}

        {/* Chips from additional_info */}
        {Array.isArray(brand.additional_info) && brand.additional_info.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {brand.additional_info.slice(0, 3).map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700 ring-1 ring-gray-200"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickView({ brand, onClose, placeholderLook, placeholderLogo }) {
  if (!brand) return null;

  const [show, setShow] = React.useState(false);

  // Mount animation (fade + slide/scale in)
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Close with animation, then unmount
  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      onClose?.();
    }, 250); // keep in sync with duration-300 if you change it
  };

  // ESC to close
  React.useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 transition-colors duration-300 ${show ? "bg-black/50" : "bg-black/0"
        }`}
      aria-modal="true"
      role="dialog"
      onClick={handleClose}
    >
      <div
        className={`w-full sm:max-w-2xl bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none ${show
          ? "opacity-100 translate-y-0 sm:scale-100"
          : "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          }`}
        style={{ willChange: "transform, opacity" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={brand.logo || placeholderLogo}
              alt={`${brand.name} logo`}
              className="h-9 w-9 rounded-md ring-1 ring-gray-200 object-contain bg-white"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 truncate">{brand.name}</h3>
              <p className="text-xs text-gray-500 truncate">{brand.category} • {brand.location}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="inline-flex items-center justify-center rounded-full p-2 text-gray-600 hover:bg-gray-100"
            aria-label="Close"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-6">
          <div className="relative aspect-[3/4] sm:aspect-auto sm:h-full">
            <img
              src={brand.image || placeholderLook}
              alt={`${brand.name} primary`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
              <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-orange-700 ring-1 ring-orange-200">
                {brand.followers} followers
              </span>
              <span className="inline-flex items-center rounded-full bg-gray-50 px-2.5 py-0.5 text-gray-700 ring-1 ring-gray-200">
                Founded {brand.founded}
              </span>
            </div>

            {brand.description && (
              <p className="text-sm text-gray-700">{brand.description}</p>
            )}

            {brand.founder?.name && (
              <div className="flex items-center gap-3">
                <img
                  src={brand.founder.image || placeholderLogo}
                  alt={brand.founder.name}
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-gray-200"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{brand.founder.name}</p>
                  <p className="text-xs text-gray-500">Founder</p>
                </div>
              </div>
            )}

            {Array.isArray(brand.additional_info) && brand.additional_info.length > 0 && (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {brand.additional_info.map((info, idx) => (
                  <li key={idx}>{info}</li>
                ))}
              </ul>
            )}

            <div className="mt-auto flex items-center gap-3 pt-2">
              <button
                className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-600"
                onClick={() => console.log("Add to cart:", brand.id)}
              >
                Add to Cart
              </button>
              <button
                className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-medium text-gray-900 ring-1 ring-gray-200 hover:bg-gray-50"
                onClick={handleClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}