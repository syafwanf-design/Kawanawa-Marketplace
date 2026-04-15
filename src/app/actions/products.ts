"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { supabase } from "@/lib/supabase"
import crypto from "crypto"

export async function createProduct(formData: FormData) {
  const segment = formData.get('segment') as string
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const minPrice = parseFloat(formData.get('minPrice') as string) || 0
  const imageFiles = formData.getAll('image') as File[]

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price,
      minPrice,
      segment,
      isSold: false
    }
  })

  // Handle multiple image uploads to Supabase Storage
  if (imageFiles && imageFiles.length > 0) {
    const validFiles = imageFiles.slice(0, 10).filter(file => file.size > 0)
    
    for (const file of validFiles) {
      const ext = file.name.split('.').pop() || 'jpg'
      const filename = `${crypto.randomUUID()}.${ext}`
      const path = `products/${product.id}/${filename}`
      
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(path, file)

      if (uploadError) {
        console.error('Error uploading image:', uploadError)
        continue
      }

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(path)

      await prisma.productImage.create({
        data: {
          url: publicUrl,
          productId: product.id
        }
      })
    }
  }

  revalidatePath('/admin')
  revalidatePath(`/${segment}`)
  redirect('/admin')
}

export async function getProducts(segment?: string) {
  if (segment) {
    return prisma.product.findMany({
      where: { segment },
      include: { 
        images: true,
        _count: {
          select: { offers: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }
  return prisma.product.findMany({
    include: { 
      images: true,
      _count: {
        select: { offers: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { 
      images: true,
      offers: true 
    }
  })
}

export async function deleteProduct(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true }
  })

  if (product) {
    // Delete files from Supabase Storage
    const pathsToDelete = product.images.map(img => {
      // Extract path from public URL
      // https://.../product-images/products/ID/filename.jpg -> products/ID/filename.jpg
      const urlParts = img.url.split('/product-images/')
      return urlParts.length > 1 ? urlParts[1] : null
    }).filter(Boolean) as string[]

    if (pathsToDelete.length > 0) {
      await supabase.storage
        .from('product-images')
        .remove(pathsToDelete)
    }

    await prisma.product.delete({
      where: { id }
    })
  }

  revalidatePath('/admin')
  revalidatePath('/motorcycles')
  revalidatePath('/sports')
  revalidatePath('/watches')
}

export async function toggleSoldStatus(id: string) {
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product) return

  await prisma.product.update({
    where: { id },
    data: { isSold: !product.isSold }
  })

  revalidatePath('/admin')
  revalidatePath('/motorcycles')
  revalidatePath('/sports')
  revalidatePath('/watches')
}

export async function submitOffer(formData: FormData) {
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string
  const price = parseFloat(formData.get('price') as string)
  const productId = formData.get('productId') as string

  try {
    if (!name || !phone || isNaN(price) || !productId) {
      return { error: 'Missing required fields' }
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { minPrice: true }
    })

    if (product && price < product.minPrice) {
      return { error: `Price cannot be lower than ${product.minPrice}` }
    }

    await prisma.offer.create({
      data: {
        name,
        phone,
        price,
        productId
      }
    })
    return { success: true }
  } catch {
    return { error: 'Failed to submit proposal. Please try again.' }
  }
}

export async function getAllOffers() {
  return prisma.offer.findMany({
    include: {
      product: {
        select: {
          id: true,
          name: true,
          segment: true,
          price: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

export async function acceptOffer(offerId: string, productId: string) {
  try {
    // 1. Mark product as sold
    await prisma.product.update({
      where: { id: productId },
      data: { isSold: true }
    });

    // 2. Clear all offers for this product (Cleanup repo)
    await prisma.offer.deleteMany({
      where: { productId }
    });

    revalidatePath('/admin/offers');
    revalidatePath('/admin');
    revalidatePath('/motorcycles');
    revalidatePath('/sports');
    revalidatePath('/watches');
    revalidatePath(`/products/${productId}`);
  } catch (error) {
    console.error('Failed to accept offer:', error);
  }
}

export async function deleteOffer(offerId: string) {
  try {
    await prisma.offer.delete({
      where: { id: offerId }
    });
    
    revalidatePath('/admin/offers');
  } catch (error) {
    console.error('Failed to delete offer:', error);
  }
}

export async function incrementProductView(id: string) {
  try {
    await prisma.product.update({
      where: { id },
      data: { views: { increment: 1 } }
    })
  } catch (error) {
    console.error('Failed to increment view count:', error)
  }
}

export async function updateProduct(id: string, formData: FormData) {
  const segment = formData.get('segment') as string
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const minPrice = parseFloat(formData.get('minPrice') as string) || 0
  const imageFiles = formData.getAll('image') as File[]

  // Update central product data
  await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price,
      minPrice,
      segment
    }
  })

  // Only handle image replacement if new images were provided
  const validNewImages = imageFiles.filter(file => file.size > 0)
  if (validNewImages.length > 0) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { images: true }
    })

    if (product) {
       // 1. Delete old storage files
       const pathsToDelete = product.images.map(img => {
        const urlParts = img.url.split('/product-images/')
        return urlParts.length > 1 ? urlParts[1] : null
      }).filter(Boolean) as string[]

      if (pathsToDelete.length > 0) {
        await supabase.storage
          .from('product-images')
          .remove(pathsToDelete)
      }

      // 2. Delete old DB entries
      await prisma.productImage.deleteMany({
        where: { productId: id }
      })

      // 3. Upload new ones
      for (const file of validNewImages) {
        const ext = file.name.split('.').pop() || 'jpg'
        const filename = `${crypto.randomUUID()}.${ext}`
        const path = `products/${id}/${filename}`
        
        await supabase.storage
          .from('product-images')
          .upload(path, file)

        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(path)

        await prisma.productImage.create({
          data: {
            url: publicUrl,
            productId: id
          }
        })
      }
    }
  }

  revalidatePath('/admin')
  revalidatePath('/motorcycles')
  revalidatePath('/sports')
  revalidatePath('/watches')
  revalidatePath(`/products/${id}`)
  redirect('/admin')
}
