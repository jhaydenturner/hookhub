import { Hook } from "@/types";
import HookCard from "./HookCard";

interface HookGridProps {
  hooks: Hook[];
}

const HookGrid = ({ hooks }: HookGridProps) => {
  return (
    <section className="bg-zinc-950 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hooks.map((hook) => (
            <HookCard key={hook.id} hook={hook} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HookGrid;
