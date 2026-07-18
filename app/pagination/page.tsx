import Posts from "@/components/pagination/post";

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}
export default async function Home({ searchParams }: HomeProps) {
  return (
    <div>
      <Posts searchParams={searchParams} />
    </div>
  );
}
