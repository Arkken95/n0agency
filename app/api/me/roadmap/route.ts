import { NextResponse } from 'next/server';
import { roadmapEngine } from '@/lib/services/roadmapEngine';
export async function GET(){return NextResponse.json({items: roadmapEngine({business_model:'local_physical_business'})});}
