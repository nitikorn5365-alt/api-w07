import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';


export async function GET() {
  try {
    const products = await executeQuery<{ distributor: string; total_gross_sum: number }>(
      'SELECT distributor,SUM(total_gross) AS total_gross_sum FROM topopening WHERE distributor IS NOT NULL AND distributor <> "" GROUP BY distributor ORDER BY total_gross_sum DESC LIMIT 10;'
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}
