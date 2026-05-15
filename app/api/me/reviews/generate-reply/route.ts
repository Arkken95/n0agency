import { NextRequest, NextResponse } from 'next/server';
import { reviewResponseService } from '@/lib/services/reviewResponseService';
export async function POST(req:NextRequest){const body=await req.json(); return NextResponse.json({reply: reviewResponseService({tone:'professional', maxChars:500}, body.review ?? '')});}
