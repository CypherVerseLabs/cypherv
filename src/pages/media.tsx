import dynamic from "next/dynamic";

const Media = dynamic(import("worlds/Media"), { ssr: false });

export default function MediaPage() {
  return <Media />;
};