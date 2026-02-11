import { redirect } from "next/navigation";

export default function Home() {
  // Redirect root to default tenant from environment variables
  const defaultSlug = process.env.DEFAULT_INSTITUTION_SLUG || "baznas";
  redirect(`/${defaultSlug}`);
}
