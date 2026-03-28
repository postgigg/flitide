import CheckInFlow from "@/components/check-in/CheckInFlow";

export default async function CheckInPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return <CheckInFlow token={token} />;
}
