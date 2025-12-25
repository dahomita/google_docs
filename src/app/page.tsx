import Link from "next/link";
const Home = () => {
  return (
    <div className="flex items-center min-h-screen justify-center">
      Click{" "}
      <Link href="/documents/123">
        <span className="text-blue-500 underline"> here </span>{" "}
      </Link>{" "}
      to go to document id
    </div>
  );
};

export default Home;
