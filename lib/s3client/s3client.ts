import {
  PutObjectCommand,
  DeleteObjectCommand,
  S3Client,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

const s3Client = new S3Client({
  endpoint: process.env.NEO_STORAGE_ENDPOINT,
  region: process.env.NEO_STORAGE_REGION,
  credentials: {
    accessKeyId: `${process.env.NEO_STORAGE_ACCESS_KEY}`,
    secretAccessKey: `${process.env.NEO_STORAGE_SECRET_KEY}`,
  },
});

const s3ClientWeb = new S3Client({
  endpoint: process.env.FILE_ENDPOINT_WEB,
  region: process.env.FILE_REGION_WEB,
  credentials: {
    accessKeyId: `${process.env.FILE_ACCESS_WEB}`,
    secretAccessKey: `${process.env.FILE_SECRET_WEB}`,
  },
});
const s3ClientUsers = new S3Client({
  endpoint: process.env.FILE_ENDPOINT_USERS,
  region: process.env.FILE_REGION_USERS,
  credentials: {
    accessKeyId: `${process.env.FILE_ACCESS_USERS}`,
    secretAccessKey: `${process.env.FILE_SECRET_USERS}`,
  },
});
const s3ClientEvent = new S3Client({
  endpoint: process.env.FILE_ENDPOINT_EVENT,
  region: process.env.FILE_REGION_EVENT,
  credentials: {
    accessKeyId: `${process.env.FILE_ACCESS_EVENT}`,
    secretAccessKey: `${process.env.FILE_SECRET_EVENT}`,
  },
});
const s3ClientDok = new S3Client({
  endpoint: process.env.FILE_ENDPOINT_DOK,
  region: process.env.FILE_REGION_DOK,
  credentials: {
    accessKeyId: `${process.env.FILE_ACCESS_DOK}`,
    secretAccessKey: `${process.env.FILE_SECRET_DOK}`,
  },
});

//WEB
export const createFileWeb = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3ClientWeb.send(command);
};

export const createFileWebPrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3ClientWeb.send(command);
};

export const deleteFileWeb = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3ClientWeb.send(command);
};

export const getFileWeb = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3ClientWeb.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

//USER
export const createFileUsers = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3ClientUsers.send(command);
};

export const createFileUsersPrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3ClientUsers.send(command);
};

export const deleteFileUsers = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3ClientUsers.send(command);
};

export const getFileUsers = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3ClientUsers.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

//EVENT
export const createFileEvent = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3ClientEvent.send(command);
};

export const createFileEventPrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3ClientEvent.send(command);
};

export const deleteFileEvent = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3ClientEvent.send(command);
};

export const getFileEvent = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3ClientEvent.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

//DOKUMENTASI
export const createFileDok = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3ClientDok.send(command);
};

export const createFileDokPrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3ClientDok.send(command);
};

export const deleteFileDok = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3ClientDok.send(command);
};

export const getFileDok = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3ClientDok.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

//GENERAL
export const createFile = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3Client.send(command);
};

export const createFilePrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3Client.send(command);
};

export const deleteFile = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3Client.send(command);
};

export const getFile = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3Client.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

export const getFilePrivate = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    const response = await s3Client.send(command);
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};
