import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPropertyById, ALL_BROKERS } from '@/lib/mockData';
import { PropertyDetailClient } from './PropertyDetailClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) return { title: 'Property Not Found — AAVAS' };
  return {
    title: `${property.title} | ${property.city} — AAVAS`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Fetch listing data on server to generate initial state
  const property = getPropertyById(id);
  if (!property) notFound();

  // Find linked broker details
  const broker = ALL_BROKERS.find((b) => b.id === property.brokerId);

  return <PropertyDetailClient property={property} broker={broker} />;
}
