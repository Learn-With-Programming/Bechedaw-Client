import { redirect } from 'next/navigation';
export default async function CategoryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect('/browse?category=' + id);
}

