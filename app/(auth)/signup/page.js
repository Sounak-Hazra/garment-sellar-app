
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { userSignupSchema } from "@/schemas/singup.schema"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useEffect } from "react"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion } from "framer-motion"

function SignUpForm() {
  const form = useForm({
    resolver: zodResolver(userSignupSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: {
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        alias: "",
      },
    },
  })

  const router = useRouter()
  const searchParams = useSearchParams()
  const { setLoading } = useCart()
  const redirect = searchParams.get("redirect") || "/buy"

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const result = userSignupSchema.safeParse(data)
      if (!result.success) {
        toast.error("Validation failed please provide valid data")
      }

      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const responseData = await res.json()

      if (!res.ok || !responseData.success) {
        throw new Error(responseData.message || "Signup failed, please try again.")
      }

      toast.success("Signup successful! OTP sent successfully.")
      router.replace(`/verifyOtp/${data.phone}?redirect=${encodeURIComponent(redirect)}`)
    } catch (error) {
      console.error("Signup error:", error)
      toast.error(error.message || "An error occurred during signup.")
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] px-4">
      <FullScreenLoader />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full max-w-2xl bg-[var(--bg-main)] p-10 rounded-2xl shadow-[var(--shadow-medium)] space-y-8"
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <h2 className="text-3xl font-bold text-center text-[var(--text-main)]">Sign Up</h2>

            {/* Full Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative z-0 w-full group">
                      <input
                        {...field}
                        type="text"
                        className="block py-2.5 px-0 w-full text-sm text-[var(--input-text)] bg-transparent border-0 border-b-2 border-[var(--input-border)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--input-focus-border)] peer"
                        placeholder=" "
                      />
                      <label className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
                        Full Name
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone Number */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative z-0 w-full group">
                      <input
                        {...field}
                        type="text"
                        className="block py-2.5 px-0 w-full text-sm text-[var(--input-text)] bg-transparent border-0 border-b-2 border-[var(--input-border)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--input-focus-border)] peer"
                        placeholder=" "
                      />
                      <label className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
                        Phone Number
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Street Address */}
            <FormField
              control={form.control}
              name="address.street"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative z-0 w-full group">
                      <textarea
                        {...field}
                        className="block py-2.5 px-0 w-full text-sm text-[var(--input-text)] bg-transparent border-0 border-b-2 border-[var(--input-border)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--input-focus-border)] peer"
                        placeholder=" "
                      />
                      <label className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                        Street Address
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* City & State */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {["city", "state"].map((fieldKey) => (
                <FormField
                  key={fieldKey}
                  control={form.control}
                  name={`address.${fieldKey}`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 w-full group">
                          <input
                            {...field}
                            type="text"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--input-text)] bg-transparent border-0 border-b-2 border-[var(--input-border)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--input-focus-border)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
                            {fieldKey === "city" ? "City" : "State"}
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            {/* ZIP, Country, Alias */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {["zip", "country", "alias"].map((fieldKey) => (
                <FormField
                  key={fieldKey}
                  control={form.control}
                  name={`address.${fieldKey}`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 w-full group">
                          <input
                            {...field}
                            type="text"
                            list={fieldKey === "alias" ? "alias-list" : undefined}
                            className="block py-2.5 px-0 w-full text-sm text-[var(--input-text)] bg-transparent border-0 border-b-2 border-[var(--input-border)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--input-focus-border)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm !text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6">
                            {fieldKey === "zip"
                              ? "ZIP Code"
                              : fieldKey === "country"
                                ? "Country"
                                : "Save this address as"}
                          </label>
                          {fieldKey === "alias" && (
                            <datalist id="alias-list">
                              <option value="Home" />
                              <option value="Work" />
                              <option value="Other" />
                            </datalist>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <Button
              type="submit"
              className="w-full bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] transition font-medium rounded-lg px-5 py-3 text-base"
            >
              Submit
            </Button>

            <p className="text-center text-sm text-[var(--text-muted)]">
              Have an account?{" "}
              <Link href={`/login?redirect=${encodeURIComponent(redirect)}`} className="text-[var(--link-color)] font-medium hover:underline hover:text-[var(--link-hover)]">
                Login
              </Link>
            </p>
          </form>
        </Form>
      </motion.div>
    </div>

  )
}

export default SignUpForm
