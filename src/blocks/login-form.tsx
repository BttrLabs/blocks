"use client"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { LoaderButton } from "@/components/loader-button"

import { FaGoogle, FaGithub } from "react-icons/fa";
import { useState } from "react";
import { toast } from "sonner"

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  
  const handleSignIn = async (provider: "google" | "github" | "email") => {
    if (provider === "google") {
      setIsGoogleLoading(true);
    } else if (provider == "email") {
      setIsEmailLoading(true);
    } else {
      setIsGithubLoading(true);
    }
  
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      toast(`Welcome to BTTR Blocks!`);
    } catch (_error) {
      toast("Sign in failed. Please try again.");
    } finally {
      if (provider === "google") {
        setIsGoogleLoading(false);
      } else if (provider == "email") {
        setIsEmailLoading(false);
      } else {
        setIsGithubLoading(false);
      }
    }
  };

  
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href=""
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </Field>
              <Field>
                <LoaderButton
                  type="submit"
                  isLoading={isEmailLoading}
                  loadingText="Signing in..."
                  onClick={async () => handleSignIn("email")}
                  disabled={isEmailLoading || isGoogleLoading || isGithubLoading} 
                >
                  Login
                </LoaderButton>
                
                <LoaderButton
                  type="button"
                  variant="outline"
                  isLoading={isGoogleLoading}
                  loadingText="Signing in with Google..."
                  onClick={async () => handleSignIn("google")}
                  disabled={isEmailLoading || isGoogleLoading || isGithubLoading} 
                >
                  <FaGoogle />
                  <span>Login with Google</span>
                </LoaderButton>
                
                <LoaderButton
                  type="button"
                  variant="outline"
                  isLoading={isGithubLoading}
                  loadingText="Signing in with Github..."
                  onClick={async () => handleSignIn("github")}
                  disabled={isEmailLoading || isGoogleLoading || isGithubLoading} 
                >
                  <FaGithub />
                  <span>Login with Github</span>
                </LoaderButton>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
