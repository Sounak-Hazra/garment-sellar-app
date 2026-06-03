import React from 'react'
import { HiOutlineInformationCircle } from "react-icons/hi"
import { CalendarIcon } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

const InformationButton = ({ details }) => {
  if (!details) return null;

  const {
    title,
    description,
    images,
    price,
    stock,
    createdAt,
  } = details;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" className="w-fit h-fit">
        <HiOutlineInformationCircle className="!text-3xl !w-6 !h-6" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 p-4 rounded-xl shadow-xl border border-gray-200">
        <div className="flex space-x-4">
          <Avatar className="w-14 h-14">
            <AvatarImage src={images?.[0] || "/placeholder.png"} />
                      <AvatarFallback>
                          PR
                      </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-gray-800">{title}</h4>
            <p className="text-sm text-gray-600">
              {description && description !== "No description"
                ? description
                : "No description provided."}
            </p>
            <div className="text-xs text-gray-500 mt-1">Price: ₹{price}</div>
            <div className="text-xs text-gray-500">Stock: {stock}</div>
            <div className="flex items-center pt-2 text-xs text-muted-foreground">
              <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />
              Created on {formattedDate}
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

export default InformationButton
