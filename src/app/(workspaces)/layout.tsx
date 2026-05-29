import { currentUser } from "@/modules/authentication/actions";
import Hearder from "@/modules/layout/components/header";

const Rootlayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await currentUser();
  return (
    <>
      {/* @ts-ignore */}
      <Hearder user={user} />
      <main className="max-h[calc(100vh-4rem)] h[calc[100vh-4rem)] flex flex-1 overflow-hidden bg-zinc-800">
        <div className="flex h-full w-full">
          <div className="w-12 border-zinc-400 bg-zinc-900">
            tabbedlef pannel
          </div>
          <div className="flex-1 bg-zinc-900">{children}</div>
        </div>
      </main>
    </>
  );
};
export default Rootlayout;
