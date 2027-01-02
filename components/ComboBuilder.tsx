"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Plus, RotateCcw, ShoppingBag, Sparkles, X } from "lucide-react";
import { ALL_SIZES, KurtiProduct, PRODUCTS, SizeOption } from "@/data/store";
import { asset } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ComboPick {
  product: KurtiProduct;
  size: SizeOption;
}

export function ComboBuilder({
  onOrderComboWhatsApp,
}: {
  onOrderComboWhatsApp: (picks: ComboPick[]) => void;
}) {
  const { addComboSelectionToCart, showToast } = useCart();
  const eligibleKurtis = PRODUCTS.filter((p) => p.eligibleForCombo);

  const [picks, setPicks] = useState<ComboPick[]>([]);
  const [activeSize, setActiveSize] = useState<SizeOption>("M");

  const isReady = picks.length === 3;

  const addPick = (product: KurtiProduct) => {
    if (picks.length >= 3) {
      showToast("3 sets selected! Tap × on a slot above to swap.");
      return;
    }
    setPicks((prev) => [...prev, { product, size: activeSize }]);
  };

  const removePick = (idx: number) => {
    setPicks((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <section className="combo-section" id="combo-builder">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              background: "var(--green-soft)",
              color: "var(--green)",
              fontSize: 11,
              fontWeight: 800,
              padding: "3px 8px",
              borderRadius: 999,
              marginBottom: 4,
            }}
          >
            <Sparkles size={12} /> MEGA SAVER OFFER
          </span>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>
            Pick Any 3 Dress Sets for ₹1,000/-
          </h2>
          <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
            Worth ₹1,800 (3 × ₹600) —{" "}
            <strong style={{ color: "var(--green)" }}>Save ₹800 instantly!</strong>
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, fontWeight: 700 }}>Choose Size:</span>
          {ALL_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              className={`size-pill ${activeSize === sz ? "active" : ""}`}
              onClick={() => setActiveSize(sz)}
            >
              {sz}
            </button>
          ))}
          {picks.length > 0 && (
            <button
              type="button"
              onClick={() => setPicks([])}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 11.5,
                fontWeight: 700,
                color: "var(--muted)",
                padding: "4px 6px",
              }}
            >
              <RotateCcw size={12} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* 3 Combo Slots */}
      <div className="combo-slots">
        {[0, 1, 2].map((slotIdx) => {
          const item = picks[slotIdx];
          return (
            <div
              key={slotIdx}
              className={`combo-slot ${item ? "filled" : ""}`}
            >
              {item ? (
                <>
                  <button
                    type="button"
                    aria-label="Remove from combo"
                    onClick={() => removePick(slotIdx)}
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 20,
                      height: 20,
                      borderRadius: 999,
                      background: "#fff",
                      border: "1px solid var(--border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <X size={12} />
                  </button>
                  <img
                    src={asset(item.product.images[0])}
                    alt={item.product.name}
                    style={{
                      width: 44,
                      height: 54,
                      borderRadius: 6,
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      width: "100%",
                      fontSize: 10.5,
                      fontWeight: 700,
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.product.name}
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: "var(--green)",
                    }}
                  >
                    Size {item.size}
                  </span>
                </>
              ) : (
                <>
                  <Plus size={18} color="var(--muted)" />
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>
                    Set {slotIdx + 1}
                  </span>
                  <span style={{ fontSize: 10, color: "var(--muted)" }}>
                    Tap below
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Tap to Add Thumbnails */}
      <div
        className="combo-strip"
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          maxWidth: "100%",
          minWidth: 0,
          paddingBottom: 8,
          marginBottom: 10,
        }}
      >
        {eligibleKurtis.map((prod) => (
          <button
            key={prod.id}
            type="button"
            onClick={() => addPick(prod)}
            style={{
              flexShrink: 0,
              width: 82,
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 5,
              background: "#fff",
              opacity: isReady ? 0.6 : 1,
              textAlign: "left",
            }}
          >
            <img
              src={asset(prod.images[0])}
              alt={prod.name}
              loading="lazy"
              style={{
                width: "100%",
                height: 78,
                borderRadius: 5,
                objectFit: "cover",
                marginBottom: 4,
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 10.5,
                fontWeight: 700,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: prod.colorHex,
                  border: "1px solid rgba(0, 0, 0, 0.2)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {prod.color}
              </span>
            </div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--primary)" }}>
              + Add ({activeSize})
            </div>
          </button>
        ))}
      </div>

      {/* Combo Action Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          background: isReady ? "var(--green-soft)" : "var(--bg)",
          border: isReady ? "1px solid var(--green)" : "1px solid var(--border)",
          borderRadius: 8,
          padding: "10px 12px",
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700 }}>
          {isReady ? (
            <span
              style={{
                color: "var(--green)",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <CheckCircle2 size={16} />
              Combo Applied! 3 Sets for ₹1,000 (You saved ₹800)
            </span>
          ) : (
            <span>
              Selected {picks.length}/3 sets · Pick {3 - picks.length} more for{" "}
              <strong style={{ color: "var(--primary)" }}>₹1,000</strong>
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button
            type="button"
            disabled={!isReady}
            className="btn btn-primary"
            style={{ opacity: isReady ? 1 : 0.5 }}
            onClick={() => {
              addComboSelectionToCart(
                picks.map((p) => ({ productId: p.product.id, size: p.size }))
              );
              setPicks([]);
            }}
          >
            <ShoppingBag size={14} />
            Add Combo to Cart (₹1,000)
          </button>
          <button
            type="button"
            disabled={!isReady}
            className="btn btn-whatsapp"
            style={{ opacity: isReady ? 1 : 0.5 }}
            onClick={() => onOrderComboWhatsApp(picks)}
          >
            <MessageCircle size={14} />
            Order Combo on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
