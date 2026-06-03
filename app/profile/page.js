'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { motion, useAnimate } from 'framer-motion'
import { CheckCircle, ShieldCheck } from 'lucide-react'
import { format } from 'date-fns'
import { useCart } from '../context/CartContext'
import { FaUserCircle } from 'react-icons/fa'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const UserProfile = () => {
    const { userData } = useCart()
    const [scope] = useAnimate()
    const router = useRouter()

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

    if (!userData) {
        return (
            <div className="max-w-4xl mx-auto p-4 space-y-6">
                <Card className="rounded-2xl shadow-lg bg-gray-50">
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-8 w-32 rounded-full" />
                        <Skeleton className="h-6 w-48 rounded-full" />
                        <Skeleton className="h-6 w-40 rounded-full" />
                        <Skeleton className="h-4 w-56 rounded-full" />
                        <Skeleton className="h-4 w-56 rounded-full" />
                    </CardContent>
                </Card>

                <Card className="rounded-2xl shadow-lg bg-gray-50">
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-6 w-40 rounded-full" />
                        <div className="space-y-3">
                            <Skeleton className="h-20 w-full rounded-xl" />
                            <Skeleton className="h-20 w-full rounded-xl" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <motion.div
            ref={scope}
            className="max-w-4xl mx-auto p-4 space-y-6"
            initial="hidden"
            animate="show"
            variants={containerVariants}
        >
            <button
                onClick={() => router.back()}
                className="text-sm text-[var(--info)] hover:underline flex items-center gap-1"
            >
                ← Back
            </button>

            {/* User Info Card */}
            <motion.div variants={itemVariants}>
                <Card className="rounded-2xl shadow-[var(--shadow-medium)] bg-[var(--bg-tertiary)] border-[var(--border-light)] hover:shadow-[var(--shadow-hard)] transition-shadow">
                    <CardContent className="p-6 space-y-5">
                        <motion.div className="flex items-center gap-4" whileHover={{ x: 5 }}>
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring' }}
                            >
                                <FaUserCircle size={48} className="text-[var(--text-muted)]" />
                            </motion.div>
                            <div>
                                <h2 className="text-2xl font-bold text-[var(--text-main)]">Profile Info</h2>
                                <div className="text-sm text-[var(--text-muted)] font-medium">
                                    Your basic account details
                                </div>
                            </div>
                        </motion.div>

                        <Separator className="bg-[var(--border-light)]" />

                        <motion.div className="space-y-2" variants={containerVariants}>
                            <motion.div
                                className="text-2xl font-bold text-[var(--text-main)]"
                                variants={itemVariants}
                            >
                                {userData.name}
                            </motion.div>
                            <motion.div
                                className="text-[var(--text-secondary)] font-medium"
                                variants={itemVariants}
                            >
                                📱 {userData.phone}
                            </motion.div>

                            <motion.div className="flex flex-wrap gap-2 mt-2" variants={itemVariants}>
                                {userData.isverified && (
                                    <Badge className="bg-[var(--bg-secondary)] text-[var(--success)] border-[var(--border-light)] gap-1 shadow-inner">
                                        <CheckCircle size={16} className="text-[var(--success)]" />
                                        Verified
                                    </Badge>
                                )}
                                {userData.isadmin && (
                                    <Badge className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-light)] gap-1 shadow-inner">
                                        <ShieldCheck size={16} className="text-[var(--text-muted)]" />
                                        Admin
                                    </Badge>
                                )}
                            </motion.div>

                            <motion.div
                                className="flex flex-wrap gap-4 text-sm text-[var(--text-muted)] mt-3"
                                variants={itemVariants}
                            >
                                <div className="flex items-center gap-2 bg-[var(--bg-secondary)] px-3 py-1 rounded-full">
                                    🗓️ Joined: {format(new Date(userData.createdAt), 'dd MMM yyyy')}
                                </div>
                                <div className="flex items-center gap-2 bg-[var(--bg-secondary)] px-3 py-1 rounded-full">
                                    🔄 Updated: {format(new Date(userData.updatedAt), 'dd MMM yyyy')}
                                </div>
                            </motion.div>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Address Book */}
            <motion.div variants={itemVariants}>
                <Card className="rounded-2xl shadow-[var(--shadow-medium)] bg-[var(--bg-tertiary)] border-[var(--border-light)] hover:shadow-[var(--shadow-hard)] transition-shadow">
                    <CardContent className="p-6 space-y-4">
                        <h2 className="text-2xl font-bold text-[var(--text-main)]">Address Book</h2>
                        <Separator className="bg-[var(--border-light)]" />
                        <div className="space-y-4">
                            {userData.address?.map((addr, index) => (
                                <motion.div
                                    key={addr._id}
                                    className="bg-[var(--bg-secondary)] p-4 rounded-xl border-[var(--border-light)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all cursor-pointer relative group"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    variants={itemVariants}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="absolute inset-0 opacity-75 hover:opacity-100 transition-opacity rounded-xl" />
                                    <div className="flex items-center justify-between relative">
                                        <span className="font-semibold text-[var(--text-main)]">{addr.alias}</span>
                                        <Badge className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)] shadow-inner">
                                            {addr.phone}
                                        </Badge>
                                    </div>
                                    <div className="text-[var(--text-main)] font-medium">{addr.name}</div>
                                    <div className="whitespace-pre-line text-sm text-[var(--text-secondary)]">
                                        {addr.street}, {addr.city}, {addr.state} - {addr.zip}
                                    </div>
                                    <div className="text-sm text-[var(--text-muted)] font-medium">{addr.country}</div>
                                </motion.div>
                            ))}

                            <motion.div>
                                <Link
                                    href={`/addNewUserAddress/${userData._id}`}
                                    prefetch
                                    className="flex items-center gap-1 text-sm font-medium text-[var(--info)] hover:underline"
                                >
                                    <span className="text-lg">＋</span> Add New Address
                                </Link>
                            </motion.div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    )
}

export default UserProfile
