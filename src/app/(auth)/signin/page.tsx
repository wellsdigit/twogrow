"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormField } from "@/components/forms/FormField";

const heroImage = "/images/onboard/register.png";

export default function AuthPage() {
  return (
    <div className="relative isolate flex justify-center items-center min-h-screen bg-neutral-100 px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.12)] lg:flex-row rounded-md overflow-hidden">
        <div className="relative overflow-hidden bg-neutral-900 text-white hidden lg:block">
          <Image
            src={heroImage}
            alt="Couple holding hands"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/35 to-black/55" />
          <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
            <span className="inline-flex w-fit items-center gap-2 bg-[#F9F9FF]/80 rounded-md p-3 text-xs font-semibold text-emerald-800 shadow">
              <svg
                width={20}
                height={20}
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 20V15.7C2.05 14.8333 1.3125 13.8208 0.7875 12.6625C0.2625 11.5042 0 10.2833 0 9C0 6.5 0.875 4.375 2.625 2.625C4.375 0.875 6.5 0 9 0C11.0833 0 12.9292 0.6125 14.5375 1.8375C16.1458 3.0625 17.1917 4.65833 17.675 6.625L18.975 11.75C19.0583 12.0667 19 12.3542 18.8 12.6125C18.6 12.8708 18.3333 13 18 13H16V16C16 16.55 15.8042 17.0208 15.4125 17.4125C15.0208 17.8042 14.55 18 14 18H12V20H10V16H14V16V16V11H16.7L15.75 7.125C15.3667 5.60833 14.55 4.375 13.3 3.425C12.05 2.475 10.6167 2 9 2C7.06667 2 5.41667 2.675 4.05 4.025C2.68333 5.375 2 7.01667 2 8.95C2 9.95 2.20417 10.9 2.6125 11.8C3.02083 12.7 3.6 13.5 4.35 14.2L5 14.8V20H3V20M9.35 11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11M8 13H10L10.15 11.75C10.2833 11.7 10.4042 11.6417 10.5125 11.575C10.6208 11.5083 10.7167 11.4333 10.8 11.35L11.95 11.85L12.95 10.15L11.95 9.4C11.9833 9.26667 12 9.13333 12 9C12 8.86667 11.9833 8.73333 11.95 8.6L12.95 7.85L11.95 6.15L10.8 6.65C10.7167 6.56667 10.6208 6.49167 10.5125 6.425C10.4042 6.35833 10.2833 6.3 10.15 6.25L10 5H8L7.85 6.25C7.71667 6.3 7.59583 6.35833 7.4875 6.425C7.37917 6.49167 7.28333 6.56667 7.2 6.65L6.05 6.15L5.05 7.85L6.05 8.6C6.01667 8.73333 6 8.86667 6 9C6 9.13333 6.01667 9.26667 6.05 9.4L5.05 10.15L6.05 11.85L7.2 11.35C7.28333 11.4333 7.37917 11.5083 7.4875 11.575C7.59583 11.6417 7.71667 11.7 7.85 11.75L8 13V13M9 10.5C8.58333 10.5 8.22917 10.3542 7.9375 10.0625C7.64583 9.77083 7.5 9.41667 7.5 9C7.5 8.58333 7.64583 8.22917 7.9375 7.9375C8.22917 7.64583 8.58333 7.5 9 7.5C9.41667 7.5 9.77083 7.64583 10.0625 7.9375C10.3542 8.22917 10.5 8.58333 10.5 9C10.5 9.41667 10.3542 9.77083 10.0625 10.0625C9.77083 10.3542 9.41667 10.5 9 10.5V10.5"
                  fill="#37602C"
                />
              </svg>
              Our Sanctuary
            </span>

            <div className="space-y-3 pb-4">
              <h1 className="text-3xl font-semibold sm:text-4xl">TwoGrow</h1>
              <p className="max-w-md text-base text-white/85">
                Cultivating connection through intentional daily rhythms and
                shared reflections.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white px-6 py-10 lg:py-20 shadow-sm sm:px-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Welcome Back
            </h2>
            <p className="text-sm text-neutral-600">
              Sign in to continue your journey together.
            </p>
          </div>

          <form className="mt-6 space-y-5">
            <FormField
              name="email"
              label="Email address"
              type="email"
              placeholder="hello@yoursanctuary.com"
              required
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold uppercase tracking-[0.08em] text-neutral-600"
                >
                  Password
                </Label>
                <Link
                  href="#"
                  className="text-xs font-semibold text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline"
                >
                  Forgot?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="h-11 rounded-lg border border-[#cbd5e1] bg-[#e8eef8] text-neutral-900 placeholder:text-neutral-500 shadow-none focus-visible:ring-0 focus-visible:border-[#94a9c9]"
              />
            </div>

            <div className="flex flex-col gap-6">
              <Button
                className="w-full rounded-lg"
                size="md"
                variant="primary"
                type="submit"
              >
                Enter Sanctuary
              </Button>

              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-neutral-400">
                <span className="h-px flex-1 bg-neutral-200" />
                OR
                <span className="h-px flex-1 bg-neutral-200" />
              </div>

              <Button
                className="w-full flex gap-2 rounded-lg"
                size="md"
                variant="secondary"
                type="button"
              >
                <svg
                  width={22}
                  height={22}
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 8L16.75 5.25L14 4L16.75 2.75L18 0L19.25 2.75L22 4L19.25 5.25L18 8V8M18 22L16.75 19.25L14 18L16.75 16.75L18 14L19.25 16.75L22 18L19.25 19.25L18 22V22M8 19L5.5 13.5L0 11L5.5 8.5L8 3L10.5 8.5L16 11L10.5 13.5L8 19V19M8 14.15L9 12L11.15 11L9 10L8 7.85L7 10L4.85 11L7 12L8 14.15V14.15M8 11V11V11V11V11V11V11V11V11V11"
                    fill="#2F1500"
                  />
                </svg>
                Send Magic Link
              </Button>
            </div>

            <p className="text-center text-sm text-neutral-600">
              New here?{" "}
              <Link
                href="#"
                className="font-semibold text-neutral-800 underline-offset-4 hover:underline"
              >
                Create your shared space
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
