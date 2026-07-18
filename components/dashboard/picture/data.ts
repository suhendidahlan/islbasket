import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataImageById = async (id: string) => {
  try {
    const result = await prisma.gambar.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
// SPONSORS LIST LOGO

export const getDataLogoSponsor = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "sponsor", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// FOLLOW US

export const getDataFollowUs = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "followUs", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// CAROUSEL

export const getDataCarousel = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "carousel", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// PAYMENT GATE

export const getDataPayment = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "payment", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// LOGO

export const getDataLogo = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "logo", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// GALLERY

export const getDataGalleryAll = async () => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "gallery" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataGallery = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "gallery", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRegisPoster = async (id: string) => {
  try {
    const result = await prisma.gambar.findMany({
      where: { kategori: "register", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
