import { prisma } from "@/lib/prisma";

export const getDataYoutubeById = async (id: string) => {
  try {
    const result = await prisma.youtube.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
// HOME PAGE

export const getDataYoutubeHome = async (id: string) => {
  try {
    const result = await prisma.youtube.findMany({
      where: { kategori: "home", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// TUTORIAL REGISTRASI

export const getDataYoutubeRegistrasi = async (id: string) => {
  try {
    const result = await prisma.youtube.findMany({
      where: { kategori: "registrasi", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// TUTORIAL TIKETING

export const getDataYoutubeTicket = async (id: string) => {
  try {
    const result = await prisma.youtube.findMany({
      where: { kategori: "ticket", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataYoutubeStreaming = async (id: string) => {
  try {
    const result = await prisma.youtube.findMany({
      where: { kategori: "streaming", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
