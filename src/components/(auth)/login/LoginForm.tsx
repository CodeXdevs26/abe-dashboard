"use client";
import type { FormProps } from "antd";
import { Form, Input, Flex, ConfigProvider } from "antd";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./styles.module.css";
import { useSignInMutation } from "@/redux/api/authApi";
import getUserByToken from "@/utils/getUserByToken";
import { TJwtPayload, TResponse } from "@/types/type";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { setUser } from "@/redux/features/authSlice";
import { toast } from "sonner";

type FieldType = {
  email?: string;
  password?: string;
};

const LoginForm = () => {
  const params = useSearchParams();
  const redirectUrl = params.get("redirect");

  const router = useRouter();
  const [login, { isLoading }] = useSignInMutation();
  const dispatch = useAppDispatch();
  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    const loadingToast = toast.loading("Logging in...");
    try {
      const res: TResponse<{ accessToken: string; refreshToken: string }> =
        await login(values).unwrap();
      const accessToken = res.data?.accessToken;
      const user = accessToken
        ? (getUserByToken(accessToken) as TJwtPayload | null)
        : null;

      if (!user || user.role !== "admin") {
        toast.warning("Only admin can login to the dashboard!", {
          id: loadingToast,
        });
        return;
      }

      dispatch(
        setUser({
          token: accessToken,
          user,
          refreshToken: res.data?.refreshToken,
        }),
      );
      toast.success(res.message || "Logged in successfully!", {
        id: loadingToast,
      });
      // Only allow same-origin relative paths to prevent open redirects
      const isSafeRedirect =
        !!redirectUrl &&
        redirectUrl.startsWith("/") &&
        !redirectUrl.startsWith("//") &&
        !redirectUrl.startsWith("/\\");
      router.push(isSafeRedirect ? redirectUrl! : "/dashboard");
    } catch (error) {
      toast.error((error as { data?: { message?: string } })?.data?.message || "Something went wrong!", {
        id: loadingToast,
      });
    }
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Form: {
            labelColor: "rgb(248,250,252)",
          },
        },
      }}
    >
      <Form
        name="basic"
        onFinish={onFinish}
        autoComplete="off"
        layout="vertical"
        className="md:w-[481px]"
      >
        <Form.Item<FieldType>
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please input your email!" },
            {
              type: "email",
              message: "Please enter a valid email address!",
            },
          ]}
        >
          <Input size="large" type="email" placeholder="Example@gmail.com" />
        </Form.Item>

        <Form.Item<FieldType>
          name="password"
          label="Password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password size="large" placeholder="*******" />
        </Form.Item>

        <Form.Item style={{ color: "#F8FAFC" }}>
          <Flex justify="flex-end" align="center">
            <Link href={"/forgetPassword"} style={{ textDecoration: "" }}>
              <p className="text-[#8ABA51]">Forgot Password?</p>
            </Link>
          </Flex>
        </Form.Item>

        <Form.Item style={{ display: "flex", justifyContent: "center" }}>
          <button
            disabled={isLoading}
            type="submit"
            className={`${styles.btn} pl-8 rounded-md ${
              isLoading && "cursor-not-allowed opacity-50"
            }`}
          >
            {isLoading ? "Logging..." : "Login"}
          </button>
        </Form.Item>
      </Form>
    </ConfigProvider>
  );
};

export default LoginForm;
