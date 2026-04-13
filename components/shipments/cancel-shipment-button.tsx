"use client"

import { useState } from "react"
import { XCircle } from "lucide-react"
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
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cancelShipment } from "@/lib/actions/shipments"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface CancelShipmentButtonProps {
  shipmentId: string
  shipmentTitle: string
  status: string
}

export function CancelShipmentButton({
  shipmentId,
  shipmentTitle,
  status,
}: CancelShipmentButtonProps) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [reason, setReason] = useState("")

  const canCancel = ["draft", "open"].includes(status)
  const tooltip = canCancel
    ? "Cancel this shipment"
    : `Can only cancel draft or open shipments (current: ${status})`

  const handleCancel = async () => {
    try {
      setIsCancelling(true)
      const result = await cancelShipment(shipmentId, reason || undefined)

      if (result.success) {
        toast.success("Shipment cancelled successfully")
        router.push("/dashboard/shipments")
      } else {
        toast.error(result.error || "Failed to cancel shipment")
      }
    } catch (error) {
      console.error("Error cancelling shipment:", error)
      toast.error("An error occurred while cancelling the shipment")
    } finally {
      setIsCancelling(false)
      setIsOpen(false)
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={canCancel ? "outline" : "ghost"}
            className={`${
              canCancel
                ? "border-destructive text-destructive hover:bg-destructive/10"
                : "text-muted-foreground opacity-50 cursor-not-allowed"
            }`}
            disabled={!canCancel}
            onClick={() => {
              if (!canCancel) return
              setIsOpen(true)
            }}
            size="sm"
          >
            <XCircle className="h-4 w-4 mr-2" />
            Cancel Shipment
          </Button>
        </TooltipTrigger>
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>

      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Shipment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel "{shipmentTitle}"? This shipment will no longer be available for carrier bids.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="cancel-reason" className="text-sm">
                Reason for cancellation (optional)
              </Label>
              <Textarea
                id="cancel-reason"
                placeholder="e.g., Found another carrier, No longer needed, etc."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={isCancelling}
                className="resize-none"
                rows={3}
              />
            </div>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isCancelling}>Keep Shipment</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancel}
              disabled={isCancelling}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isCancelling ? "Cancelling..." : "Cancel Shipment"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  )
}
