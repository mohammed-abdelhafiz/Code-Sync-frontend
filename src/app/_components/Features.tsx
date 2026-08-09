import { CodeXml, Users, Video } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

export const Features = () => {
  return (
    <div className="mt-32 mb-24 container mx-auto">
      <h2 className="text-4xl font-bold text-center">
        Everything You Need to <span className="text-primary">Succeed</span>
      </h2>
      <p className="text-center text-muted-foreground mx-auto mt-4">
        Join thousands of developers who use CodeSync to code together in
        realtime.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16 px-4">
        <FeatureCard
          icon={Video}
          title={"HD Video Calls"}
          description={
            "Experience crystal-clear video and audio with our high-quality"
          }
        />
        <FeatureCard
          icon={CodeXml}
          title={"Code Editor"}
          description={
            "Experience crystal-clear video and audio with our high-quality"
          }
        />
        <FeatureCard
          icon={Users}
          title={"Easy Collaboration"}
          description={
            "Share your code editor with your teammates and collaborate on projects in real-time."
          }
        />
      </div>
    </div>
  );
};
