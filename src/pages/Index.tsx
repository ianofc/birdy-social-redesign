import { LeftSidebar } from "@/components/bird/LeftSidebar";
import { Stories } from "@/components/bird/Stories";
import { PostComposer } from "@/components/bird/PostComposer";
import { EmptyFeed } from "@/components/bird/EmptyFeed";
import { RightSidebar } from "@/components/bird/RightSidebar";

const Index = () => {
  return (
    <div className="min-h-screen bird-gradient-bg">
      <LeftSidebar />

      <div className="flex justify-center gap-8 px-4 py-8 ml-20">
        {/* Main Feed */}
        <main className="w-full max-w-[600px]">
          <Stories />
          <PostComposer />
          <EmptyFeed />
        </main>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>
    </div>
  );
};

export default Index;
