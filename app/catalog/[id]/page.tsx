export default async function CampersPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const c = (await params).id;
  return <>Camper Page for id {c}</>;
}
