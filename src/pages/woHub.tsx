import dynamic from "next/dynamic";


const WHub = dynamic(import("worlds/WoHub"), { ssr: false });

export default function WoHub() {
  return <WHub />;
};