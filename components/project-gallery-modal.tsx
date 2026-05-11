"use client"
import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface ProjectGalleryModalProps {
  isOpen: boolean
  onClose: () => void
  images: string[]
  projectName: string
}

export default function ProjectGalleryModal({ isOpen, onClose, images, projectName }: ProjectGalleryModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  if (!isOpen) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-none shadow-none">
        <div className="relative bg-slate-900 rounded-lg overflow-hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </Button>

          <div className="relative w-full h-[calc(100vh-8rem)] max-h-[600px] flex items-center justify-center">
            {images.length > 0 && (
              <Image
                src={images[currentImageIndex] || "/placeholder.svg"}
                alt={`${projectName} - Screenshot ${currentImageIndex + 1}`}
                fill
                className="object-contain"
              />
            )}

            {images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </>
            )}
          </div>

          <div className="p-4 text-center text-gray-300">
            <p>
              {projectName} - Image {currentImageIndex + 1} of {images.length}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
