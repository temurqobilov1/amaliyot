import { Skeleton } from "antd";

const SkeltonComponent = () => {
  return Array.from({ length: 10 }).map((_, idx) => (
    <div key={idx}>
      <Skeleton.Image active className="!w-full !h-[280px]" />
      <Skeleton.Input />
    </div>
  ));
};

export default SkeltonComponent;
