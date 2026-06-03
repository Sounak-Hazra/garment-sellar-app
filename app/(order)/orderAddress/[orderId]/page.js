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
import Link from "next/link"

const formSchema = addressSchema

export default function AddressForm() {
  const { orderId } = useParams()
  const router = useRouter()
  const { userData } = useCart()


  const [savedAddresses, setSavedAddresses] = useState(userData?.address || [])
  const [selectedId, setSelectedId] = useState(null)
  // const [userId, setUserId] = useState("")

  const { setLoading } = useCart()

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
    },
  })

  // const fetchUserData = async () => {
  //   try {
  //     setLoading(true)
  //     const res = await fetch("/api/getUserData")
  //     if (!res.ok) throw new Error("Network error")

  //     const data = await res.json()
  //     if (!data.success) throw new Error(data.message)
  //     setSavedAddresses(data.address || [])
  //     setUserId(data.user.id)
  //   } catch (error) {
  //     toast.error(error.message || "Error fetching user data")
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  // useEffect(() => {
  //   fetchUserData()
  // }, [])

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      const res = await fetch("/api/addAddressToOrder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          address: data,
        }),
      })

      if (!res.ok) throw new Error("Network error")

      const response = await res.json()
      if (!response.success) throw new Error(response.message)

      if (response.id) {
        router.replace(`/payment/${response.id}`)
      }
    } catch (error) {
      toast.error(error.message || "Error adding address")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setSavedAddresses(userData?.address || [])
  }, [userData])

  return (
    <>
  <NavBar2 />
  <FullScreenLoader />
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="flex justify-center items-center min-h-screen px-4"
  >
    <div
      className="w-full max-w-2xl rounded-2xl shadow-lg p-8 md:p-10"
      style={{ backgroundColor: "var(--bg-tertiary)" }}
    >
      <h2
        className="text-2xl font-bold text-center mb-8"
        style={{ color: "var(--text-main)" }}
      >
        Address for delivery
      </h2>

      {savedAddresses.length > 0 && (
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold" style={{ color: "var(--text-main)" }}>
              Select Saved Address
            </h3>
            <Link
              href={`/addNewUserAddress/${userData._id}`}
              className="flex items-center gap-1 text-sm font-medium hover:underline"
              style={{ color: "var(--link-color)" }}
            >
              <span className="text-lg">＋</span> Add New Address
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {savedAddresses.map((address) => (
              <div
                key={address._id}
                onClick={() => {
                  form.reset(address)
                  setSelectedId(address._id)
                }}
                className={`text-center rounded-xl p-4 cursor-pointer transition text-sm font-medium ${
                  selectedId === address._id
                    ? "bg-[var(--bg-secondary)] border-[var(--border-heavy)]"
                    : "border-[var(--border-light)] hover:border-[var(--border-heavy)]"
                }`}
                style={{
                  borderWidth: "1px",
                  color: "var(--text-main)",
                }}
              >
                {address.alias}
              </div>
            ))}
          </div>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {[
            { name: "name", label: "Full Name" },
            { name: "phone", label: "Phone Number" },
            { name: "street", label: "Street Address", isTextarea: true },
            { name: "city", label: "City" },
            { name: "state", label: "State" },
            { name: "zip", label: "ZIP Code" },
            { name: "country", label: "Country" },
          ].map((fieldConfig) => (
            <FormField
              key={fieldConfig.name}
              control={form.control}
              name={fieldConfig.name}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative !overflow-visible z-0 w-full group">
                      {fieldConfig.isTextarea ? (
                        <textarea
                          {...field}
                          className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer"
                          style={{
                            color: "var(--text-main)",
                            borderBottomColor: "var(--input-border)",
                          }}
                          placeholder=" "
                        />
                      ) : (
                        <input
                          {...field}
                          type="text"
                          className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer"
                          style={{
                            color: "var(--text-main)",
                            borderBottomColor: "var(--input-border)",
                          }}
                          placeholder=" "
                        />
                      )}
                      <label
                        className="absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                        style={{ color: "var(--text-main)" }}
                      >
                        {fieldConfig.label}
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}

          <div className="flex justify-center mt-8">
            <Button
              className="w-44 font-bold cursor-pointer transition"
              style={{
                backgroundColor: "var(--btn-bg)",
                color: "var(--btn-text)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "var(--btn-hover-bg)";
                e.currentTarget.style.color = "var(--btn-hover-text)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "var(--btn-bg)";
                e.currentTarget.style.color = "var(--btn-text)";
              }}
            >
              Add Address
            </Button>
          </div>
        </form>
      </Form>
    </div>
  </motion.div>
</>

  )
}
