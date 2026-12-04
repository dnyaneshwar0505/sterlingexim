import { NextResponse } from 'next/server';
import { getAllProducts, saveProduct } from '@/lib/productStore';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const search = searchParams.get('search')?.toLowerCase();

    let products = await getAllProducts();

    if (status && status !== 'all') {
      products = products.filter((p) => p.status === status);
    }

    if (category && category !== 'all') {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.shortDescription.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search) ||
          String(p.gsm).includes(search)
      );
    }

    return NextResponse.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error('API /api/admin/products GET error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Required field validation
    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ success: false, error: 'Product name is required.' }, { status: 400 });
    }
    if (!body.gsm || isNaN(Number(body.gsm))) {
      return NextResponse.json({ success: false, error: 'Valid GSM weight is required.' }, { status: 400 });
    }
    if (!body.category) {
      return NextResponse.json({ success: false, error: 'Product category is required.' }, { status: 400 });
    }
    if (!body.mainImage) {
      return NextResponse.json({ success: false, error: 'Main product image is required.' }, { status: 400 });
    }

    const saved = await saveProduct(body);

    return NextResponse.json({
      success: true,
      message: 'Product created successfully',
      product: saved,
    });
  } catch (error) {
    console.error('API /api/admin/products POST error:', error);
    return NextResponse.json({ success: false, error: 'Failed to save product' }, { status: 500 });
  }
}
