import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { AuthContext, type UserType } from "~/contexts/AuthContext"
import { useContext } from "react"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import api from "~/lib/api"

export function ForgotPasswordForm({
  className,
  user,
  ...props
}: { user: UserType } & React.ComponentProps<"div">) {

  const { login } = useContext(AuthContext)

  async function sendResetLink(data: FormData) {
    const email = data.get("email")?.toString()
    let massage = "Password reset link sent to your email"

    if (!email) {
      return
    }

    try {
      const userApi = user === "seller" ? api.seller.resetSellerPassword : api.partner.resetPartnerPassword
      await userApi({ email })
      toast.success(massage)
    } catch (error: AxiosError | any) {

      if (error.response) {
        if (error.response.status === 404) {
          // Lógica específica para errores 404
          const err = error.response.data.message || error.response.data.detail;
          toast.error("Message: " + err);
        } else {

          toast.error("Something went wrong, please try again later");
        }
      } 

    }


    // if(user === "seller") {
    // }

  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" action={sendResetLink}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Reset Password</h1>
                <p className="text-muted-foreground text-balance">
                  Enter your email to reset your password
                </p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@example.com"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Recovery
              </Button>

            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/rider.jpg"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
