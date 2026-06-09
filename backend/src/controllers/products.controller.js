import { prisma } from '../config/db.js';

const productInclude = {
  images: true,
  categoryRef: true
};

export async function listProducts(req, res) {
  const products = await prisma.product.findMany({
    include: productInclude,
    orderBy: { createdAt: 'desc' }
  });
  res.json({
    products: products.map(normalizeProduct)
  });
}

export async function getProduct(req, res) {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: productInclude
  });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ product: normalizeProduct(product) });
}

export async function adminListProducts(req, res) {
  const products = await prisma.product.findMany({ include: productInclude, orderBy: { createdAt: 'desc' } });
  res.json({ products: products.map(normalizeProduct) });
}

export async function createProduct(req, res) {
  const payload = req.body;
  const category = await ensureCategory(payload.category);

  const product = await prisma.product.create({
    data: {
      name: payload.name,
      slug: payload.slug,
      categoryId: category.id,
      price: Number(payload.price),
      shortDescription: payload.shortDescription || '',
      description: payload.description || '',
      featured: Boolean(payload.featured),
      newArrival: Boolean(payload.newArrival),
      bestSeller: Boolean(payload.bestSeller),
      preorder: Boolean(payload.preorder),
      sizes: payload.sizes || ['One Size'],
      color: payload.color || '',
      images: {
        create: (payload.images || []).filter(Boolean).map((url, index) => ({ url, sortOrder: index }))
      }
    },
    include: productInclude
  });

  res.status(201).json({ product: normalizeProduct(product) });
}

export async function updateProduct(req, res) {
  const payload = req.body;
  const current = await prisma.product.findUnique({ where: { id: req.params.id } });
  if (!current) return res.status(404).json({ message: 'Product not found' });

  const category = payload.category ? await ensureCategory(payload.category) : null;

  await prisma.product.update({
    where: { id: req.params.id },
    data: {
      name: payload.name,
      slug: payload.slug,
      categoryId: category?.id || undefined,
      price: payload.price !== undefined ? Number(payload.price) : undefined,
      shortDescription: payload.shortDescription,
      description: payload.description,
      featured: payload.featured,
      newArrival: payload.newArrival,
      bestSeller: payload.bestSeller,
      preorder: payload.preorder,
      sizes: payload.sizes,
      color: payload.color
    }
  });

  if (Array.isArray(payload.images)) {
    await prisma.productImage.deleteMany({ where: { productId: req.params.id } });
    await prisma.productImage.createMany({
      data: payload.images.filter(Boolean).map((url, index) => ({
        productId: req.params.id,
        url,
        sortOrder: index
      }))
    });
  }

  const updated = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: productInclude
  });

  res.json({ product: normalizeProduct(updated) });
}

export async function deleteProduct(req, res) {
  await prisma.productImage.deleteMany({ where: { productId: req.params.id } });
  await prisma.product.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
}

async function ensureCategory(slug) {
  const nameMap = {
    women: 'Women',
    men: 'Men',
    accessories: 'Accessories',
    footwear: 'Footwear',
    styling: 'Styling / Closet Glow-ups',
    'pre-orders': 'Pre-orders'
  };
  return prisma.category.upsert({
    where: { slug },
    update: { name: nameMap[slug] || slug },
    create: { slug, name: nameMap[slug] || slug }
  });
}

function normalizeProduct(product) {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    category: product.categoryRef?.slug || '',
    price: product.price,
    shortDescription: product.shortDescription,
    description: product.description,
    featured: product.featured,
    newArrival: product.newArrival,
    bestSeller: product.bestSeller,
    preorder: product.preorder,
    color: product.color,
    sizes: product.sizes,
    images: product.images?.sort((a, b) => a.sortOrder - b.sortOrder).map((i) => i.url) || [],
    createdAt: product.createdAt
  };
}
