import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';


export async function GET() {
  try {
    const products = await executeQuery<{ release_year: number; movie_count: number }>(
      'SELECT YEAR(release_date) AS release_year,COUNT(*) AS movie_count FROM topopening GROUP BY YEAR(release_date) ORDER BY YEAR(release_date);'
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}
