"use client"

import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useRouter, useParams } from "next/navigation"
import { toast } from "sonner"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import NavBar2 from "@/components/navBars/NavBar2"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { addressSchema } from "@/schemas/address.schema"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { ArrowLeft } from "lucide-react"

const formSchema = addressSchema

export default function AddressForm() {
  const { userId } = useParams()

  const { setLoading } = useCart()
  const router = useRouter()

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
      alias: "",
    },
  })


  const onSubmit = async (data) => {
    try {
      setLoading(true)
      const res = await fetch("/api/user/addUserAddres", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: userId,
          address: data,
        }),
      })

      if (!res.ok) throw new Error("Network error")

      const response = await res.json()
      if (!response.success) throw new Error(response.message)
      toast.success("Address added successfully")
    } catch (error) {
      toast.error(error.message || "Error adding address")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <NavBar2 />
      <FullScreenLoader />
      <div className="min-h-screen bg-gradient-to-br from-[var(--bg-main)] to-[var(--bg-secondary)] py-8 px-4 sm:px-6 lg:px-8">
    {/* Back Button - Enhanced styling */}
    <div className="max-w-3xl mx-auto mb-6 sm:mb-8"> {/* Container to align with form card */}
      <Button
        onClick={router.back}
        variant="ghost"
        className="flex items-center gap-2.5 text-sm sm:text-base text-[var(--text-secondary)] hover:text-[var(--primary)] px-3 py-2 rounded-lg hover:bg-[var(--primary)]/10 transition-all duration-200 ease-in-out group" // Added primary color on hover for text and light bg
      >
        <ArrowLeft size={20} className="transition-transform duration-200 group-hover:-translate-x-1" /> {/* Subtle animation */}
        Back
      </Button>
    </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex justify-center items-center px-4"
      >

        <div className="w-full max-w-2xl bg-[var(--bg-tertiary)] rounded-2xl shadow-[var(--shadow-medium)] p-8 md:p-10">
          <h2 className="text-2xl font-bold text-center text-[var(--text-main)] mb-8">
            Add new Address
          </h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative z-0 w-full !overflow-visible group">
                        <input
                          {...field}
                          type="text"
                          className="block py-2.5 px-0 w-full  text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                          placeholder=" "
                        />
                        <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          Full Name
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage className="text-[var(--error)]" />
                  </FormItem>
                )}
              />

              {/* Repeat same pattern for other fields */}

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative z-0 !overflow-visible w-full group">
                        <input
                          {...field}
                          type="text"
                          className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                          placeholder=" "
                        />
                        <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          Phone Number
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage className="text-[var(--error)]" />
                  </FormItem>
                )}
              />

              {/* Street Address */}
              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative z-0 !overflow-visible w-full group">
                        <textarea
                          {...field}
                          className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                          placeholder=" "
                        />
                        <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          Street Address
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage className="text-[var(--error)]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* City */}
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative !overflow-visible z-0 w-full group">
                          <input
                            {...field}
                            type="text"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            City
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[var(--error)]" />
                    </FormItem>
                  )}
                />

                {/* State */}
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 !overflow-visible w-full group">
                          <input
                            {...field}
                            type="text"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            State
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[var(--error)]" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ZIP Code */}
                <FormField
                  control={form.control}
                  name="zip"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 !overflow-visible w-full group">
                          <input
                            {...field}
                            type="text"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            ZIP Code
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[var(--error)]" />
                    </FormItem>
                  )}
                />

                {/* Country */}
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 !overflow-visible w-full group">
                          <input
                            {...field}
                            type="text"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            Country
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[var(--error)]" />
                    </FormItem>
                  )}
                />

                {/* Alias */}
                <FormField
                  control={form.control}
                  name="alias"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative z-0 !overflow-visible w-full group">
                          <input
                            {...field}
                            type="text"
                            list="alias-list"
                            className="block py-2.5 px-0 w-full text-sm text-[var(--text-main)] bg-transparent border-0 border-b-2 border-[var(--border-light)] appearance-none focus:outline-none focus:ring-0 focus:border-[var(--border-mid)] peer"
                            placeholder=" "
                          />
                          <label className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            Save this address as
                          </label>
                          <datalist id="alias-list" className="text-[var(--text-main)]">
                            <option value="Home" />
                            <option value="Work" />
                            <option value="Other" />
                          </datalist>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[var(--error)]" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-center mt-8">
                <Button className="w-44 bg-[var(--btn-bg)] text-[var(--btn-text)] font-bold cursor-pointer hover:bg-[var(--btn-hover-bg)] transition">
                  Add Address
                </Button>
              </div>
            </form>
          </Form>
        </div>
        </motion.div>
      </div>
    </>
  )
}
