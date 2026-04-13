"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { deleteShipment } from "@/lib/actions/shipments"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface DeleteShipmentButtonProps {
  shipmentId: string
  shipmentTitle: string
  status: string
  onClick?: (e: React.MouseEvent) => void
}

export function DeleteShipmentButton({
  shipmentId,
  shipmentTitle,
  status,
  onClick,
}: DeleteShipmentButtonProps) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const canDelete = ["draft", "cancelled"].includes(status)
  const tooltip = canDelete 
    ? "Delete this shipment"
    : `Can only delete draft or cancelled shipments (current: ${status})`

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      const result = await deleteShipment(shipmentId)

      if (result.success) {
        toast.success("Shipment deleted successfully")
        router.refresh()
      } else {
        toast.error(result.error || "Failed to delete shipment")
      }
    } catch (error) {
      console.error("Error deleting shipment:", error)
      toast.error("An error occurred while deleting the shipment")
    } finally {
      setIsDeleting(false)
      setIsOpen(false)
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            className={`${
              canDelete
                ? "text-destructive hover:text-destructive hover:bg-destructive/10"
                : "text-muted-foreground opacity-50 cursor-not-allowed"
            }`}
            disabled={!canDelete}
            onClick={(e) => {
              if (!canDelete) return
              e.preventDefault()
              e.stopPropagation()
              onClick?.(e)
              setIsOpen(true)
            }}
            title={tooltip}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>

      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Shipment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{shipmentTitle}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  )
}
