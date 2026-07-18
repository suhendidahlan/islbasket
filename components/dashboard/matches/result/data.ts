import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

// SCORER

export const getDataScorer = async () => {
  try {
    const result = await prisma.scorer.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataScorerById = async (id: string) => {
  try {
    const result = await prisma.scorer.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataScorerByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.scorer.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataScorerByIdTeam = async (id: string) => {
  try {
    const result = await prisma.scorer.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataScorerByIdPemain = async (id: string) => {
  try {
    const result = await prisma.scorer.findMany({
      where: { idPemain: id, jenis: "scored" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// BOBOL

export const getDataBobol = async () => {
  try {
    const result = await prisma.bobol.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBobolById = async (id: string) => {
  try {
    const result = await prisma.bobol.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBobolByIdScorer = async (id: string) => {
  try {
    const result = await prisma.bobol.findUnique({
      where: { idScorer: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBobolByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.bobol.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataBobolByIdTeam = async (id: string) => {
  try {
    const result = await prisma.bobol.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// YELLOW CARD

export const getDataYellowCard = async () => {
  try {
    const result = await prisma.yellowCard.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataYellowCardById = async (id: string) => {
  try {
    const result = await prisma.yellowCard.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataYellowCardByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.yellowCard.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataYellowCardByIdTeam = async (id: string) => {
  try {
    const result = await prisma.yellowCard.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataYellowCardByIdPemain = async (id: string) => {
  try {
    const result = await prisma.yellowCard.findMany({
      where: { idPemain: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// RED CARD

export const getDataRedCard = async () => {
  try {
    const result = await prisma.redCard.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRedCardById = async (id: string) => {
  try {
    const result = await prisma.redCard.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRedCardByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.redCard.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRedCardByIdTeam = async (id: string) => {
  try {
    const result = await prisma.redCard.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataRedCardByIdPemain = async (id: string) => {
  try {
    const result = await prisma.redCard.findMany({
      where: { idPemain: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

// FOULS

export const getDataFouls = async () => {
  try {
    const result = await prisma.fouls.findMany({
      orderBy: { createdAt: "desc" },
    });
    await wait(500);
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataFoulsById = async (id: string) => {
  try {
    const result = await prisma.fouls.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataFoulsByIdPertandingan = async (id: string) => {
  try {
    const result = await prisma.fouls.findMany({
      where: { idPertandingan: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataFoulsByIdTeam = async (id: string) => {
  try {
    const result = await prisma.fouls.findMany({
      where: { idTeam: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataFoulsByIdPemain = async (id: string) => {
  try {
    const result = await prisma.fouls.findMany({
      where: { idPemain: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
