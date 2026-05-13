import { Body, Get, Controller, Param, Post } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Post()
  addProduct(
    @Body() completeBody: { title: string; description: string; price: number },
  ): object {
    const prod = this.productService.insertProduct(
      completeBody.title,
      completeBody.description,
      completeBody.price,
    );

    return { id: prod.id };
  }

  @Get()
  getAllProducts() {
    return this.productService.getProducts();
  }

  @Get(':id')
  getProductById(@Param('id') prodId: string) {
    return this.productService.getSingleProduct(prodId);
  }
}
