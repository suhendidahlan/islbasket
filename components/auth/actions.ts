"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hashSync } from "bcrypt-ts";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import nodemailer from "nodemailer";
import { getDataUserByEmail, getDataUserById } from "../user/data";
import { sendMail } from "../nodemailer/nodemailer";

//SCHEMA

const RegisterSchema = z
  .object({
    name: z.string().min(3, "Name must be more than 3 characters"),
    email: z.string().email("Invalid Email !"),
    password: z
      .string()
      .min(8, "Password harus lebih dari 8 huruf / angka")
      .max(32, "Password tidak boleh lebih dari 32 huruf / angka"),
    confirmpassword: z
      .string()
      .min(8, "Password harus lebih dari 8 huruf / angka")
      .max(32, "Password tidak boleh lebih dari 32 huruf / angka"),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Password tidak cocok",
    path: ["confirmpassword"],
  });

const SignInSchema = z.object({
  email: z.string().email("Invalid Email !"),
  password: z
    .string()
    .min(8, "Password harus lebih dari 8 huruf / angka")
    .max(32, "Password tidak boleh lebih dari 32 huruf / angka"),
});

const ForgetPassSchema = z.object({
  email: z.string().email("Invalid Email !"),
});

const EditPassSchema = z.object({
  password: z
    .string()
    .min(8, "Password harus lebih dari 8 huruf / angka")
    .max(32, "Password tidak boleh lebih dari 32 huruf / angka"),
  confirmpassword: z
    .string()
    .min(8, "Password harus lebih dari 8 huruf / angka")
    .max(32, "Password tidak boleh lebih dari 32 huruf / angka"),
});

//REGISTER

export const signUpCredentials = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = RegisterSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;
  const hashedPassword = hashSync(password, 10);
  const userTrue = await prisma.user.findUnique({
    where: { email, isActive: true },
  });
  const userFalse = await prisma.user.findUnique({
    where: { email, isActive: false },
  });
  if (userTrue)
    return { message: "Email Tersebut Sudah Terdaftar. Silahkan Login!" };
  if (userFalse) {
    await prisma.user.delete({
      where: { email },
    });
  }

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
  } catch (error) {
    return { message: "Failed to register data" };
  }

  const dataUser = await getDataUserByEmail(email);
  const pesan: string =
    "Silahkan klik link berikut ini, untuk melanjutkan proses verifikasi akun anda:  " +
    process.env.SUHE_APPAREL_URL +
    "/user/verification/" +
    dataUser?.id;

  const subject = "SBC FUTSAL ID Verification Account";
  const text = "SBC FUTSAL 2025 WITH SUPPORTIVE 4.0";
  const fileSendMail = {
    pesan: pesan,
    email: email,
    subject: subject,
    text: text,
  };
  await sendMail(fileSendMail);

  redirect("/user/emailing");
};

//FORGET PASSWORD

export const forgetPass1 = async (prevState: unknown, formData: FormData) => {
  const validatedFields = ForgetPassSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email } = validatedFields.data;

  const dataUser = await getDataUserByEmail(email);
  const pesan: string =
    "Silahkan klik link berikut ini, untuk melanjutkan proses ganti password akun anda:" +
    process.env.SUHE_APPAREL_URL +
    "/user/lupa-password/" +
    dataUser?.id;

  var transporter = nodemailer.createTransport({
    service: process.env.NODEMAILER_SERVICE,
    auth: {
      user: process.env.NODEMAILER_USER,
      pass: process.env.NODEMAILER_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.NODEMAILER_USER,
      to: email,
      // envelope: {
      //   from: "Daemon <apparel@suheapp.com>", // used as MAIL FROM: address for SMTP
      //   to: email, // used as RCPT TO: address for SMTP
      // },
      subject: "SUHE Futsal League Verification Account",
      text: "SUHE Futsal League",
      html: pesan,
    });
  } catch (error) {
    return { message: "Failed to register data" };
  }

  redirect("/user/lupa-password/emailing");
};

//EDIT PASSWORD

export const updateDataPass = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditPassSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataUserById(id);
  if (!data) return { message: "No Data Found" };

  const { password } = validatedFields.data;
  const hashedPassword = hashSync(password, 10);

  try {
    await prisma.user.update({
      data: {
        password: hashedPassword,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }

  revalidatePath("/user/lupa-password/login");
  redirect("/user/lupa-password/login");
};

//SIGN IN

export const signInCredentials = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = SignInSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;
  const user = await prisma.user.findUnique({
    where: { email },
  });
  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: `/user/${user?.id}`,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { message: "Email dan Password Anda Tidak Sesuai." };
        default:
          return { message: "Akun Tidak Ditemukan. Silahkan Register!" };
      }
    }
    throw error;
  }
};

//SIGN UP NO VERIF

export const signUpCredentialsNoVerif = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = RegisterSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;
  const hashedPassword = hashSync(password, 10);
  const userTrue = await prisma.user.findUnique({
    where: { email, isActive: true },
  });
  const userFalse = await prisma.user.findUnique({
    where: { email, isActive: false },
  });
  if (userTrue)
    return { message: "Email Tersebut Sudah Terdaftar. Silahkan Login!" };
  if (userFalse) {
    await prisma.user.delete({
      where: { email },
    });
  }

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        isActive: true,
      },
    });
  } catch (error) {
    return { message: "Failed to register data" };
  }
  revalidatePath("/");
  redirect("/login/first");
};
