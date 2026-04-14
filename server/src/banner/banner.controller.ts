import { Controller, Post, Get, Delete, Param, Body } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('admin/banners')
export class BannerAdminController {
  constructor(private prisma: PrismaService) {}

 @Post()
async create(@Body() data) {
  try {
    console.log("DATA RECEIVED:", data);
    return await this.prisma.banner.create({ data });
  } catch (e) {
    console.error("BANNER ERROR FULL:", e);
    throw e;
  }
}
  @Get()
  getAll() {
    return this.prisma.banner.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  @Get('/public') // ✅ NEW
  getPublic() {
    return this.prisma.banner.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.prisma.banner.delete({
      where: { id }
    });
  }
}