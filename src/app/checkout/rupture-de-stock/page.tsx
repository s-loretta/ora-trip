"use client"

import { useEffect } from "react"
import Link from "next/link"
import { motion, Variants, Transition } from "framer-motion"
import { useCartStore } from "@/store/useCartStore"

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const luxurySpring: Transition = { type: "spring", stiffness: 100, damping: 30, mass: 1.2 }

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const textReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  show: { opacity: 1, y: "0%", transition: luxurySpring },
}

export default function RuptureDeStockPage() {
  const initCart = useCartStore((state) => state.initCart)

  useEffect(() => {
    initCart()
  }, [initCart])

  return (
    <main className="relative min-h-screen w-full bg-dark text-light-grey selection:bg-white selection:text-dark flex items-center justify-center px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="w-full max-w-lg flex flex-col items-center text-center"
      >
        <div className="overflow-hidden mb-8 w-full">
          <motion.p
            variants={textReveal}
            className="font-mono text-[10px] tracking-widest uppercase border-b border-light-grey/10 pb-4 text-light-grey/60"
          >
            ORA TRIP / Disponibilité
          </motion.p>
        </div>

        <div className="overflow-hidden mb-8">
          <motion.h1
            variants={textReveal}
            className="font-title text-4xl md:text-6xl italic text-white leading-[1.1]"
          >
            Piece epuisee
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-14">
          <motion.p
            variants={textReveal}
            className="text-sm leading-relaxed text-light-grey/80 max-w-md"
          >
            L&apos;un des articles de votre sélection vient d&apos;être acquis et n&apos;est plus disponible en stock. Aucune commande n&apos;a été validée.
          </motion.p>
        </div>

        <div className="overflow-hidden w-full max-w-xs">
          <motion.div variants={textReveal}>
            <Link href="/shop" className="block w-full">
              <motion.div
                whileHover="hover"
                className="w-full relative py-5 px-4 flex items-center justify-between group overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-light-grey/10" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-light-grey/10" />
                <motion.div
                  className="absolute inset-0 bg-white z-0 origin-left"
                  initial={{ scaleX: 0 }}
                  variants={{ hover: { scaleX: 1, transition: luxurySpring } }}
                />
                <span className="font-mono text-[10px] tracking-widest uppercase relative z-10 transition-colors duration-500 group-hover:text-dark text-white">
                  Retourner au shop
                </span>
                <motion.div
                  className="relative z-10 flex items-center text-white group-hover:text-dark transition-colors duration-500"
                  variants={{ hover: { x: 8, transition: luxurySpring } }}
                >
                  <span className="w-6 h-px bg-current mr-2" />
                  <span className="border-t border-r border-current p-1 rotate-45 transform" />
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </main>
  )
}