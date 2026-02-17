"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "antd";
import { Eye, EyeClosed } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { useRouter } from "next/navigation";

export default function Login() {
  const [user, setUser] = React.useState({
    identifier: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };
  const router = useRouter();
  const loginMutation = useMutation({
    mutationFn: () => apiClient.post("/seller/login", user),
    onSuccess: (res) => {
      router.push("/apps/home/new");
      console.log("Login success:", res.data);
    },
    onError: (err: any) => {
      console.log("Login error:", err.response?.data?.message || err.message);
    },
  });
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    loginMutation.mutate();
  };
  return (
    <div className="min-h-screen flex items-center md:items-start justify-center bg-gray-50 px-4 py-10 md:pt-20">
      <div className="w-full max-w-md">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl">
              Login with Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="indentifier mb-4">
                <Input
                  size="large"
                  name="identifier"
                  placeholder="Email or Phone"
                  className="text-lg!"
                  onChange={handleChange}
                />
              </div>
              <div className="password mb-8">
                <Input.Password
                  size="large"
                  name="password"
                  placeholder="Password"
                  className="text-lg!"
                  iconRender={(visible) =>
                    visible ? <Eye size={20} /> : <EyeClosed size={20} />
                  }
                  onChange={handleChange}
                />
              </div>

              <div className="action">
                <Button size="lg" className="w-full text-lg">
                  Login
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-start flex-col gap-5">
            <p className="text-sm font-sans">
              By clicking Login, you agree to these Terms & Conditions and
              Privacy Policy
            </p>

            <div className="flex flex-col justify-center items-center gap-2.5">
              <p className="text-sm font-sans">
                Don't have an account?
                <Link href="/apps/seller/login" className="text-primary ml-1">
                  Sign Up
                </Link>
              </p>
              <p className="text-sm font-sans">Forgot Password?</p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
