import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'

const StoreContext = createContext(null)

const readLocal = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readLocal('afro-cart', []))
  const [wishlist, setWishlist] = useState(() => readLocal('afro-wishlist', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem('afro-cart', JSON.stringify(cart))
  }, [cart])
  useEffect(() => {
    localStorage.setItem('afro-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  const notify = (message) => setToast({ id: Date.now(), message })

  const addToCart = (product, size = product.sizes?.[1]?.label || '50 ml', qty = 1) => {
    const sizeInfo = product.sizes?.find((item) => item.label === size)
    const unitPrice = sizeInfo?.price ?? product.price
    setCart((current) => {
      const index = current.findIndex((item) => item.id === product.id && item.size === size)
      if (index >= 0) {
        return current.map((item, i) => i === index ? { ...item, qty: item.qty + qty } : item)
      }
      return [...current, { id: product.id, size, qty, unitPrice }]
    })
    notify(`${product.name} added to your bag`)
    setCartOpen(true)
  }

  const updateQty = (id, size, qty) => {
    if (qty <= 0) {
      setCart((current) => current.filter((item) => !(item.id === id && item.size === size)))
      return
    }
    setCart((current) => current.map((item) => item.id === id && item.size === size ? { ...item, qty } : item))
  }

  const removeFromCart = (id, size) => {
    setCart((current) => current.filter((item) => !(item.id === id && item.size === size)))
  }

  const toggleWishlist = (id) => {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const clearCart = () => setCart([])

  const detailedCart = useMemo(() => cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.id),
  })).filter((item) => item.product), [cart])

  const subtotal = useMemo(() => detailedCart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0), [detailedCart])
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])

  const value = {
    cart,
    detailedCart,
    cartCount,
    subtotal,
    wishlist,
    cartOpen,
    toast,
    setCartOpen,
    addToCart,
    updateQty,
    removeFromCart,
    toggleWishlist,
    clearCart,
    notify,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}
