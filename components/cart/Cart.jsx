'use client'

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { addToCart, decreaseQuantity, removeFromCart } from '@/hooks/useUpdateCart'
import { toast } from 'sonner'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import imageLoader from '@/lib/image/imageLoader'


export default function Cart({ products, open, setOpen, totalPrice, setCart, setLoading }) {

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentRoute = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`

  const createOrder = async () => {
    setLoading(true)
    try {
      const user = await fetch('/api/getUserData', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const userData = await user.json();

      if (!userData.user) {
        toast.error(userData.message || "Please relogin to continue");
        router.push(`/login?redirect=${encodeURIComponent(currentRoute)}`);
        return;
      }
      if (products.length === 0) {
        toast.error("Please add items to cart");
        return;
      }
      const orderData = {
        products: products,
        userId: userData.user.id,
        phone: userData.user.number,
        totalPrice: totalPrice,
      };
      const order = await fetch('/api/createOrder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      if (!order.ok) {
        const errorResponse = await order.json();
        toast.error(errorResponse.message);
        return;
      }
      const orderResponse = await order.json();

      if (!orderResponse.id) {
        toast.error("Failed to create order");
        return;
      }
      router.push(`/orderAddress/${orderResponse.id}`);
      return
    } catch (error) {
      toast.error("An error occurred while creating the order");
    } finally {
      setLoading(false);
    }
  }


  return (
    <Dialog open={open} onClose={setOpen} className="relative z-30">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-[var(--overlay-dark)] transition-opacity duration-500 ease-in-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <DialogPanel
              transition
              className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
            >
              <div className="flex h-full flex-col overflow-y-scroll bg-[var(--bg-tertiary)] shadow-xl">
                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                  <div className="flex items-start justify-between">
                    <DialogTitle className="text-lg font-medium text-[var(--text-main)]">
                      Shopping cart
                    </DialogTitle>
                    <div className="ml-3 flex h-7 items-center">
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="relative -m-2 p-2 text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      >
                        <span className="absolute -inset-0.5" />
                        <span className="sr-only">Close panel</span>
                        <XMarkIcon aria-hidden="true" className="size-6" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flow-root">
                      <ul role="list" className="-my-6 divide-y divide-[var(--border-light)]">
                        {products?.map((product) => (
                          <li key={product._id} className="flex py-6">
                            <div className="size-24 relative shrink-0 overflow-hidden rounded-md border border-[var(--border-light)]">
                              <Image
                                loader={imageLoader}
                                src={product?.images?.[0] || "/productSample/productSample1.png"}
                                alt={"Product Image"}
                                fill
                                className="object-contain static"
                                quality={30}
                                priority
                              />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-[var(--text-main)]">
                                  <h3>
                                    <a>{product.title}</a>
                                  </h3>
                                  <p className="ml-4">₹{product.price}</p>
                                </div>
                                <p className="mt-1 text-sm text-[var(--text-muted)]">{product.color}</p>
                              </div>

                              <div className="flex flex-1 items-end justify-between text-sm">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => decreaseQuantity(products, product._id, setCart)}
                                    className="px-2 py-1 text-xl text-[var(--text-muted)] hover:text-[var(--text-main)]"
                                  >
                                    −
                                  </button>
                                  <span className="text-[var(--text-secondary)]">Qty {product.quantity}</span>
                                  <button
                                    onClick={() => addToCart(products, product, setCart)}
                                    className="px-2 py-1 text-xl text-[var(--text-muted)] hover:text-[var(--text-main)]"
                                  >
                                    +
                                  </button>
                                </div>

                                <div className="flex">
                                  <button
                                    onClick={() => removeFromCart(products, product._id, setCart)}
                                    type="button"
                                    className="font-medium text-[var(--info)] hover:text-[var(--info)]/80"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[var(--border-light)] px-4 py-6 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-[var(--text-main)]">
                    <p>Subtotal</p>
                    <p>₹{totalPrice.toFixed(2)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <div className="mt-6">
                    <button
                      onClick={createOrder}
                      className="flex items-center justify-center rounded-md border border-transparent bg-[var(--btn-bg)] text-[var(--btn-text)] font-semibold px-6 py-3 text-base shadow-xs hover:bg-[var(--btn-hover-bg)]"
                    >
                      Checkout
                    </button>
                  </div>
                  <div className="mt-6 flex justify-center text-center text-sm text-[var(--text-muted)]">
                    <p>
                      or{' '}
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="font-medium text-[var(--text-main)] hover:text-[var(--text-hover)]"
                      >
                        Continue Shopping
                        <span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
