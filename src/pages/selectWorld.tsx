import dynamic from "next/dynamic";

const SelectWorld = dynamic(import("worlds/SelectWorld"), { ssr: false });

export default function SelectWorldPage() {
  return <SelectWorld />;
};