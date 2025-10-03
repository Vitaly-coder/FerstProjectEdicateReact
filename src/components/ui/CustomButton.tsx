import { Button } from "@/components/ui/button"

export default function CustomButton({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-md">
      {children}
    </Button>
  )
}
