"use client"

import React, { useEffect } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import { useRouter } from "next/navigation"
import { useUIStore } from "@/store/useUIStore"
import { useCartStore } from "@/store/useCartStore"
import { useProductStore } from "@/store/useProductStore"

const premiumEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: premiumEase } },
  exit: { opacity: 0, transition: { duration: 0.5, ease: premiumEase } },
}

const drawerVariants: Variants = {
  hidden: { x: "100%" },
  visible: { x: "0%", transition: { duration: 0.8, ease: premiumEase } },
  exit: { x: "100%", transition: { duration: 0.6, ease: premiumEase } },
}

export default function CartDrawer() {
  const router = useRouter()
  const { isCartOpen, closeCart } = useUIStore()
  const { items, removeFromCart, updateQuantity, getCartTotal, isHydrated, isLoading } = useCartStore()
  const products = useProductStore((state) => state.products)
  const fetchProducts = useProductStore((state) => state.fetchProducts)

  useEffect(() => {
    if (isCartOpen && products.length === 0) {
      fetchProducts()
    }
  }, [isCartOpen, products.length, fetchProducts])

  const rawSubtotal = getCartTotal()

  if (!isHydrated) return null

  const getMaxStockForVariant = (variantId: string): number | null => {
    for (const product of products) {
      const matchedFormat = product.formats?.find((f) => f.id === variantId)
      if (matchedFormat && typeof matchedFormat.stock === "number") {
        return matchedFormat.stock
      }
    }
    return null
  }

  const handleProceedToCheckout = () => {
    closeCart()
    router.push("/checkout")
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            className="fixed inset-0 bg-dark/60 backdrop-blur-md z-50 cursor-pointer"
          />

          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-screen w-full md:w-[450px] bg-dark border-l border-light-grey/10 z-50 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center p-8 border-b border-light-grey/10">
              <span className="font-mono text-[10px] tracking-[0.5em] text-light-grey/40 uppercase">
                Votre Sélection
              </span>
              <button
                onClick={closeCart}
                className="font-mono text-xs text-light-grey hover:text-white transition-colors cursor-pointer"
              >
                X
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-8">
              <AnimatePresence mode="popLayout">
                {items.length === 0 && !isLoading ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center gap-4"
                  >
                    <span className="font-title text-5xl text-light-grey/10 italic font-light">Vide</span>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-light-grey/30">
                      L&apos;archive est en attente de sélection.
                    </p>
                  </motion.div>
                ) : items.length === 0 && isLoading ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center gap-4"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-light-grey/40 animate-pulse">
                      Acquisition en cours...
                    </span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col gap-10">
                    {items.map((item) => {
                      const maxStock = getMaxStockForVariant(item.variantId)
                      const isMaxReached = maxStock !== null && item.quantity >= maxStock

                      return (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 50 }}
                          className="flex gap-6 group"
                        >
                          <div className="w-24 aspect-[3/4] bg-[#1a1a1a] border border-light-grey/5 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                            />
                          </div>

                          <div className="flex flex-col justify-between flex-1 py-1 border-b border-light-grey/5 pb-6">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-title text-2xl text-white italic mb-1">{item.title}</h4>
                                <p className="font-mono text-[9px] tracking-widest text-light-grey/40 uppercase">
                                  Taille {item.variantTitle}
                                </p>
                              </div>
                              <span className="font-mono text-xs text-white">
                                {item.unitPrice * item.quantity + " €"}
                              </span>
                            </div>

                            <div className="flex justify-between items-end mt-4">
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="font-mono text-[9px] uppercase tracking-widest text-light-grey/30 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 cursor-pointer"
                              >
                                Retirer
                              </button>

                              <div className="flex items-center gap-4 font-mono text-[10px] text-light-grey">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className={`transition-colors ${
                                    item.quantity <= 1 ? "opacity-10 cursor-not-allowed" : "hover:text-white cursor-pointer"
                                  }`}
                                >
                                  —
                                </button>

                                <div className="overflow-hidden h-4 w-4 relative flex justify-center">
                                  <AnimatePresence mode="popLayout">
                                    <motion.span
                                      key={item.quantity}
                                      initial={{ y: 10, opacity: 0 }}
                                      animate={{ y: 0, opacity: 1 }}
                                      exit={{ y: -10, opacity: 0 }}
                                      className="absolute text-white"
                                    >
                                      {item.quantity}
                                    </motion.span>
                                  </AnimatePresence>
                                </div>

                                <button
                                  onClick={() => {
                                    if (!isMaxReached) {
                                      updateQuantity(item.id, item.quantity + 1)
                                    }
                                  }}
                                  disabled={isMaxReached}
                                  className={`transition-colors ${
                                    isMaxReached ? "opacity-20 cursor-not-allowed" : "hover:text-white cursor-pointer"
                                  }`}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-8 space-y-8 bg-dark border-t border-light-grey/10">
              <div className="flex justify-between items-end font-mono">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-light-grey/40">
                    Total de la sélection
                  </span>
                </div>
                <div className="overflow-hidden h-8">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={rawSubtotal}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="block text-2xl text-white font-mono"
                    >
                      {rawSubtotal + " €"}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full bg-white text-dark py-6 font-mono text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-light-grey transition-colors duration-500 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
                disabled={items.length === 0}
              >
                Procéder à l&apos;achat
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}