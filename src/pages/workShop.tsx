import dynamic from "next/dynamic";


const WorkShop = dynamic(import("worlds/Workshop"), { ssr: false });

export default function WorkShopPage() {
  return <WorkShop />;
};