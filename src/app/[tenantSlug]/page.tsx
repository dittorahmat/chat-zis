import { ChatWindow } from "@/components/chat/chat-window";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ tenantSlug: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { tenantSlug } = await params;
  const { view } = await searchParams;
  
  return (
    <ChatWindow viewMode={view} />
  );
}
